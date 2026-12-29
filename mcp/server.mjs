#!/usr/bin/env node
/**
 * MotionPrompt MCP server — read-only, zero dependencies, Node 18+.
 *
 * Exposes the public MotionPrompt catalog (https://dxstudio.dev/prompts/) to any
 * MCP client (Claude Code, Cursor, Codex, ...) over stdio JSON-RPC 2.0.
 *
 * Tools
 *   search_prompts  filter 22,816 prompts by keyword / model / category / ratio / duration
 *   get_prompt      original prompt text + source link for one entry
 *   list_models     model names with prompt counts
 *   catalog_stats   catalog totals and snapshot version
 *
 * It reads only public, open-license data published under
 * https://dxstudio.dev/prompts/data/ — no API key, no login, no writes.
 *
 * Self-test:  node mcp/server.mjs --selftest
 * Override base URL (e.g. local mirror):  MOTIONPROMPT_BASE_URL=http://localhost:8000/prompts
 */

import { createInterface } from 'node:readline';
import { gunzipSync } from 'node:zlib';

const BASE_URL = (process.env.MOTIONPROMPT_BASE_URL || 'https://dxstudio.dev/prompts').replace(/\/+$/, '');
const USER_AGENT = 'MotionPrompt-MCP/1.1 (+https://dxstudio.dev/prompts/)';
const SERVER_INFO = { name: 'motionprompt-mcp', version: '1.1.0' };
const CATALOG_TTL_MS = 10 * 60 * 1000;

// Short, one-line pointer appended to every tool result (structured, so clients keep it out of the text).
const LINKS = Object.freeze({
  gallery: 'https://dxstudio.dev/prompts/',
});
const links = () => ({ ...LINKS });

const CATEGORY_LABELS = {
  cinematic: 'Cinematic', animals: 'Animals', ads: 'Ads & products', asmr: 'ASMR', vlog: 'Vlog',
  portrait: 'Portrait', cooking: 'Cooking', movie_trailer: 'Film trailers', retro: 'Retro',
  sports: 'Sports', dance: 'Dance', gameplays: 'Gaming', musical_instrument_tutorial: 'Music',
  documentary: 'Documentary', news: 'News', physical_experiment: 'Physics',
  chemical_reaction: 'Chemistry', fantasy: 'Fantasy', effects: 'Transitions',
  animation: 'Animation', action: 'Action', horror: 'Horror & thriller', comedy: 'Comedy',
  music: 'Music videos', education: 'Educational', other: 'Other',
};

const SOURCE_NAMES = {
  film: 'FilmBench', goku: 'Goku OpenLab', av: 'Microsoft AVGen-Bench',
  muse: 'Awesome Muse Prompts', musecommunity: 'APIModels Muse Prompts',
  grokcommunity: 'YouMind Grok Imagine', seedance: 'YouMind OpenLab',
};

let cache = null;

function isGzip(buf) {
  return buf.length > 2 && buf[0] === 0x1f && buf[1] === 0x8b;
}

function parsePayload(buf) {
  const raw = isGzip(buf) ? gunzipSync(buf) : buf;
  return JSON.parse(raw.toString('utf8'));
}

const FETCH_RETRIES = 3;
const FETCH_BACKOFF_MS = 400;

// Cloudflare가 간헐적으로 403(challenge)·429·5xx를 돌려줄 때를 대비해 최대 3회, 백오프를 늘려가며 다시 받습니다.
async function fetchWithRetry(url, headers) {
  let lastErr;
  for (let attempt = 1; attempt <= FETCH_RETRIES; attempt++) {
    try {
      const res = await fetch(url, { headers });
      if (res.ok) return res;
      const err = new Error(`HTTP ${res.status} for ${url}`);
      err.retryable = res.status === 403 || res.status === 429 || res.status >= 500;
      if (!err.retryable) throw err;
      lastErr = err;
    } catch (e) {
      if (e && e.retryable === false) throw e;
      lastErr = e;
    }
    if (attempt < FETCH_RETRIES) {
      await new Promise((resolve) => setTimeout(resolve, FETCH_BACKOFF_MS * attempt));
    }
  }
  throw lastErr;
}

async function fetchBuffer(path) {
  const res = await fetchWithRetry(`${BASE_URL}/${path}`, {
    'User-Agent': USER_AGENT, 'Accept': '*/*',
  });
  return Buffer.from(await res.arrayBuffer());
}

function rowsFromPayload(payload) {
  const fields = payload.fields || [];
  const rows = payload.rows || [];
  const out = new Array(rows.length);
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const o = {};
    for (let k = 0; k < fields.length; k++) o[fields[k]] = r[k];
    out[i] = o;
  }
  return out;
}

async function loadCatalog() {
  if (cache && Date.now() - cache.loadedAt < CATALOG_TTL_MS) return cache;

  const manifestRes = await fetchWithRetry(`${BASE_URL}/data/manifest.json`, {
    'User-Agent': USER_AGENT, 'Accept': 'application/json',
  });
  const manifest = await manifestRes.json();

  // The base catalog is split into fixed-size gzip chunks that form one stream.
  const chunkBuffers = await Promise.all(
    (manifest.catalog || []).map((name) => fetchBuffer(`data/${encodeURIComponent(name)}`)),
  );
  const payload = parsePayload(Buffer.concat(chunkBuffers));
  const previews = Object.assign({}, payload.previews || {});
  const byId = new Map();
  for (const row of rowsFromPayload(payload)) byId.set(row.id, row);

  // Patch files add later entries on top of the base catalog.
  for (const patchName of manifest.patches || []) {
    const patch = parsePayload(await fetchBuffer(`data/${encodeURIComponent(patchName)}`));
    if (patch.fields && payload.fields && patch.fields.join('|') !== payload.fields.join('|')) {
      throw new Error(`Catalog patch format mismatch: ${patchName}`);
    }
    Object.assign(previews, patch.previews || {});
    for (const row of rowsFromPayload(patch)) byId.set(row.id, row);
  }

  const excluded = new Set(manifest.excludedIds || []);
  const rows = [];
  for (const row of byId.values()) {
    if (excluded.has(row.id)) continue;
    if (row.source === 'falofficial' || row.source === 'mofamuse2') continue;
    row._preview = previews[row.promptKey] || '';
    row._blob = [
      row.title,
      row.model,
      row.category,
      CATEGORY_LABELS[row.category] || '',
      SOURCE_NAMES[row.source] || row.source || '',
      row.author || '',
      Array.isArray(row.tags) ? row.tags.join(' ') : '',
      row._preview,
    ].join(' ').toLowerCase();
    rows.push(row);
  }

  cache = {
    loadedAt: Date.now(),
    manifest,
    rows,
    byId: new Map(rows.map((r) => [r.id, r])),
    promptFiles: new Map(),
  };
  return cache;
}

function truncate(text, max) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function normalize(value) {
  return String(value || '').trim().toLowerCase();
}

function galleryUrl(id) {
  return `${BASE_URL}/?video=${encodeURIComponent(id)}`;
}

function runSearch(catalog, args) {
  const words = normalize(args.keyword).split(/\s+/).filter(Boolean);
  const model = normalize(args.model);
  const category = normalize(args.category);
  const ratio = args.ratio ? String(args.ratio).replace(/\s+/g, '') : '';
  const mode = normalize(args.mode);
  const minD = typeof args.min_duration === 'number' ? args.min_duration : null;
  const maxD = typeof args.max_duration === 'number' ? args.max_duration : null;
  const limit = Math.min(Math.max(parseInt(args.limit ?? 10, 10) || 10, 1), 50);

  const matched = catalog.rows.filter((row) => {
    if (model && !normalize(row.model).includes(model)) return false;
    if (category) {
      const key = normalize(row.category);
      const label = normalize(CATEGORY_LABELS[row.category]);
      if (!(key === category || key.includes(category) || label.includes(category))) return false;
    }
    if (ratio && String(row.ratio || '').replace(/\s+/g, '') !== ratio) return false;
    if (mode && normalize(row.mode) !== mode) return false;
    if (minD !== null && !(typeof row.duration === 'number' && row.duration >= minD)) return false;
    if (maxD !== null && !(typeof row.duration === 'number' && row.duration <= maxD)) return false;
    if (words.length && !words.every((w) => row._blob.includes(w))) return false;
    return true;
  });

  matched.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  const items = matched.slice(0, limit).map((row) => ({
    id: row.id,
    title: row.title,
    model: row.model,
    category: CATEGORY_LABELS[row.category] || row.category || null,
    ratio: row.ratio || null,
    duration: typeof row.duration === 'number' ? row.duration : null,
    resolution: row.resolution || null,
    mode: row.mode || null,
    source: SOURCE_NAMES[row.source] || row.source || null,
    date: row.date || null,
    url: galleryUrl(row.id),
    preview: truncate(row._preview, 240),
  }));

  return {
    total: matched.length,
    returned: items.length,
    items,
    ...(matched.length > items.length
      ? { hint: 'More matches exist. Increase limit (max 50) or add filters.' }
      : {}),
    links: links(),
  };
}

async function runGetPrompt(args) {
  const id = String(args.id || '').trim();
  if (!id) throw new Error('"id" is required — get ids from search_prompts.');
  const catalog = await loadCatalog();
  const row = catalog.byId.get(id);
  if (!row) throw new Error(`No prompt with id "${id}". Use search_prompts to find ids.`);
  if (!row.promptFile) throw new Error(`Entry "${id}" has no copyable original prompt.`);

  let file = catalog.promptFiles.get(row.promptFile);
  if (!file) {
    file = parsePayload(await fetchBuffer(`data/${encodeURIComponent(row.promptFile)}.gz`));
    catalog.promptFiles.set(row.promptFile, file);
  }
  const prompt = file[row.promptKey];
  if (!prompt || typeof prompt.en !== 'string' || !prompt.en.trim()) {
    throw new Error(`Prompt text not found for "${id}".`);
  }

  return {
    id: row.id,
    title: row.title,
    model: row.model,
    category: CATEGORY_LABELS[row.category] || row.category || null,
    source: SOURCE_NAMES[row.source] || row.source || null,
    sourceUrl: row.sourceUrl || row.pageUrl || null,
    url: galleryUrl(row.id),
    prompt: prompt.en,
    ...(prompt.original ? { original: prompt.original } : {}),
    ...(prompt.language ? { language: prompt.language } : {}),
    ratio: row.ratio || null,
    duration: typeof row.duration === 'number' ? row.duration : null,
    resolution: row.resolution || null,
    mode: row.mode || null,
    note: 'Prompt and media rights stay with the original creator — check the source link before reuse.',
    links: links(),
  };
}

async function runListModels() {
  const catalog = await loadCatalog();
  const counts = catalog.manifest.modelCounts || {};
  const models = Object.entries(counts)
    .map(([model, prompts]) => ({ model, prompts }))
    .sort((a, b) => b.prompts - a.prompts);
  return { total: models.length, models, links: links() };
}

async function runStats() {
  const catalog = await loadCatalog();
  const m = catalog.manifest;
  return {
    baseUrl: BASE_URL,
    snapshotVersion: m.version,
    prompts: catalog.rows.length,
    manifestCount: m.count,
    uniquePrompts: m.uniquePrompts,
    models: m.models,
    sources: m.sources,
    promptPacks: m.promptPacks,
    catalogChunks: (m.catalog || []).length,
    patches: (m.patches || []).length,
    links: links(),
  };
}

const TOOLS = [
  {
    name: 'search_prompts',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    description:
      "Search MotionPrompt's public catalog of 22,816 AI video prompts across 30 models. " +
      'Filter by keyword, model, category, aspect ratio, generation mode and clip duration. ' +
      'Each result includes an id for get_prompt and a one-click gallery URL (dxstudio.dev/prompts/).',
    inputSchema: {
      type: 'object',
      properties: {
        keyword: { type: 'string', description: 'Words matched against title, tags, category and prompt preview (e.g. "racing night", "selfie window")' },
        model: { type: 'string', description: 'Model name, substring allowed — e.g. "Seedance 2.0", "Veo 3.1", "Kling", "Muse Video", "Grok Imagine"' },
        category: { type: 'string', description: 'Category key or label — e.g. cinematic, animation, fantasy, action, ads, comedy, animals, sports, cooking, asmr, horror, portrait, dance, vlog, effects (Transitions), movie_trailer' },
        ratio: { type: 'string', description: 'Aspect ratio — e.g. 16:9, 9:16, 1:1, 4:3, 21:9' },
        mode: { type: 'string', enum: ['text-to-video', 'image-to-video'] },
        min_duration: { type: 'number', description: 'Minimum clip length in seconds' },
        max_duration: { type: 'number', description: 'Maximum clip length in seconds' },
        limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 },
      },
    },
  },
  {
    name: 'get_prompt',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    description: 'Return the original English prompt text, metadata and source link for one MotionPrompt entry id.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string', description: 'Entry id from search_prompts, e.g. "goku-SD2_00006"' } },
      required: ['id'],
    },
  },
  {
    name: 'list_models',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    description: 'List the 30 AI video models in the MotionPrompt catalog with their prompt counts.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'catalog_stats',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    description: 'Catalog totals (prompts, unique prompts, models, sources) and the snapshot version.',
    inputSchema: { type: 'object', properties: {} },
  },
];

function jsonRpcResult(id, result) {
  return { jsonrpc: '2.0', id, result };
}

async function handleMessage(msg) {
  if (!msg || typeof msg !== 'object') return null;
  const { id, method, params } = msg;
  if (method === undefined) return null; // a response from the client — ignore
  const isNotification = id === undefined || id === null;

  if (method === 'initialize') {
    const protocolVersion = (params && params.protocolVersion) || '2025-03-26';
    return jsonRpcResult(id, {
      protocolVersion,
      capabilities: { tools: {} },
      serverInfo: SERVER_INFO,
      instructions:
        'Public MotionPrompt catalog (dxstudio.dev/prompts): 22,816 AI video prompts across 30 models. ' +
        'Call list_models for model names, search_prompts to browse, get_prompt to read a prompt. ' +
        'Gallery: https://dxstudio.dev/prompts/',
    });
  }
  if (typeof method === 'string' && method.startsWith('notifications/')) return null;
  if (method === 'ping') return jsonRpcResult(id, {});

  if (method === 'tools/list') {
    return jsonRpcResult(id, { tools: TOOLS });
  }

  if (method === 'tools/call') {
    const name = params && params.name;
    const args = (params && params.arguments) || {};
    try {
      let out;
      if (name === 'search_prompts') out = runSearch(await loadCatalog(), args);
      else if (name === 'get_prompt') out = await runGetPrompt(args);
      else if (name === 'list_models') out = await runListModels();
      else if (name === 'catalog_stats') out = await runStats();
      else throw new Error(`Unknown tool: ${name}`);
      return jsonRpcResult(id, {
        content: [{ type: 'text', text: JSON.stringify(out, null, 2) }],
        isError: false,
      });
    } catch (err) {
      return jsonRpcResult(id, {
        content: [{ type: 'text', text: `Error: ${err && err.message ? err.message : String(err)}` }],
        isError: true,
      });
    }
  }

  if (isNotification) return null;
  return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } };
}

async function selftest() {
  const catalog = await loadCatalog();
  console.log(`catalog rows: ${catalog.rows.length} · manifest count: ${catalog.manifest.count} · models: ${catalog.manifest.models} · version: ${catalog.manifest.version}`);
  const models = await runListModels();
  console.log(`list_models: ${models.total} models · top: ${models.models.slice(0, 3).map((m) => `${m.model} (${m.prompts})`).join(', ')}`);
  const found = runSearch(catalog, { model: 'Seedance 2.0', keyword: 'racing', limit: 3 });
  console.log(`search_prompts: total ${found.total} · first: ${found.items[0] ? found.items[0].id : 'none'}`);
  if (found.items[0]) {
    const prompt = await runGetPrompt({ id: found.items[0].id });
    console.log(`get_prompt: ${prompt.id} · ${prompt.prompt.length} chars · ${prompt.prompt.slice(0, 120).replace(/\s+/g, ' ')}...`);
  }
  const stats = await runStats();
  console.log(`catalog_stats: ${JSON.stringify(stats)}`);
  if (!found.links || !found.links.gallery || found.links.pack || found.links.sponsor || !stats.links) {
    throw new Error('links meta missing from tool output, or promotional links present');
  }
  console.log(`links: ${JSON.stringify(found.links)}`);
}

const isSelftest = process.argv.includes('--selftest');

if (isSelftest) {
  selftest().catch((err) => {
    console.error('selftest failed:', err && err.message ? err.message : err);
    process.exitCode = 1;
  });
} else {
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  let chain = Promise.resolve();

  const write = (obj) => {
    try {
      process.stdout.write(`${JSON.stringify(obj)}\n`);
    } catch (err) {
      // stdout closed — nothing more to do
    }
  };

  rl.on('line', (line) => {
    const text = line.trim();
    if (!text) return;
    chain = chain.then(async () => {
      let msg;
      try {
        msg = JSON.parse(text);
      } catch (err) {
        write({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
        return;
      }
      try {
        const response = await handleMessage(msg);
        if (response) write(response);
      } catch (err) {
        if (msg && msg.id !== undefined) {
          write({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: String(err && err.message ? err.message : err) } });
        }
      }
    });
  });

  rl.on('close', () => {
    chain.finally(() => process.exit(0));
  });
}
