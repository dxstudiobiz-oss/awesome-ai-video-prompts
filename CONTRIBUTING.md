# Contributing to Awesome AI Video Prompts

Thanks for helping keep this list sharp. Contributions are welcome — please read the rules below
before opening an issue or a pull request.

## Ways to contribute

1. **Submit a prompt** — open a [Submit a prompt](https://github.com/dxstudiobiz-oss/awesome-ai-video-prompts/issues/new?template=submit-prompt.yml) issue. The form asks for the prompt, the model, the category, the source and the license.
2. **Fix or add a link** — official docs, prompting guides, open collections, model facts in the comparison matrix.
3. **Improve the cheat sheet or recipes** — clearer wording, better examples, a category that is missing.
4. **Improve the MCP server** — `mcp/server.mjs` stays zero-dependency and read-only.

## Copyright rules (non-negotiable)

This repository is a **curated list, not a prompt dump**. In practice that means:

- **Share only what you have the right to share.** Your own prompt, the public domain, or an
  open-license source (**MIT, CC0, CC BY 4.0, Apache-2.0** and similar).
- **Always credit.** Include the author / project name, the license and a link to the source.
- **Never paste third-party text or images you do not have rights to.** Do not copy prompts
  wholesale from social posts, paid courses, prompt marketplaces or unlicensed collections — link to them instead.
- **No images or videos in pull requests.** Link to official pages instead.
- **No affiliate, referral or spam links.** Official documentation links only.
- **Respect the original creators.** If an author asks for a link to be removed, we remove it.

By submitting content you confirm you have the right to publish it under the license you state.

## Style guide

- **Language:** English is preferred for tables and guides; Japanese and Korean translations of the
  README are welcome. Keep all three READMEs in sync when you change the matrix or counts.
- **Model names:** follow the MotionPrompt catalog naming (e.g. `Seedance 2.0`, `Kling 3.0 Omni`,
  `Veo 3.1 Fast`, `Muse Video`). Put variants in the existing row rather than adding duplicates.
- **Prompt counts:** taken from `https://dxstudio.dev/prompts/data/manifest.json` (`count`,
  `modelCounts`). If you update counts, say the date and manifest version in the table note.
- **Links:** link to official pages (model lab, docs, GitHub, Hugging Face, the gallery). Check that
  the URL resolves before submitting.
- **Facts:** one short, verifiable claim per cell. Mark discontinued models clearly (see Sora 2).
- **Formatting:** Markdown tables, no trailing spaces, maximum one blank line between blocks.

## Pull request checklist

- [ ] The change is within one of the four contribution types above.
- [ ] Every external link resolves and is official or open-license.
- [ ] No third-party text or image was copied without permission and attribution.
- [ ] Counts / facts include their date and source.
- [ ] All three README files (`README.md`, `README.ja.md`, `README.ko.md`) are consistent.
- [ ] For code changes: `node mcp/server.mjs --selftest` passes.

## Commit and PR titles

Use a short prefix: `docs:`, `data:`, `mcp:`, `fix:`.
Example: `docs: add Veo 3.1 reference-image tip`.

## Code of conduct

Be kind and specific. Critique the list, not the person. No harassment, spam or self-promotion.
