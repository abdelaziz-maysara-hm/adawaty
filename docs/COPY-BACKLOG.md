# Tools still without hand-written copy

Updated in 0.5.185. Regenerate the lists below any time with `node scripts/copy-backlog.mjs`
(it reads `scripts/seo-overrides*.mjs`, the tool definitions and a Search Console snapshot).

## Why this list exists

Tools with their own copy and hand-authored interactive pages are indexable (see [`SEO-INDEX-POLICY.md`](SEO-INDEX-POLICY.md)). The list below only covers working pages that are intentionally `noindex, follow`, not the interactive tools already included in the sitemap. Writing tool-specific copy makes an eligible tool discoverable for indexing; it does not guarantee Google will index it.

## How to write the next batch

1. Take the next 20-25 tools from the top of section A (then B). Skip the ones marked as needing review.
2. Run the tool for real. Dump its definition (inputs, limits, messages) and run 2-3 worked examples
   with `getToolDefinition(id).calculate(...)` in Node; for file tools run them in a browser smoke
   (`scripts/tool-smoke/copy-claims-smoke.mjs` shows how: generate a fixture, run the tool, read the
   output back with ffprobe, Pillow or pdfinfo). Every number in the copy must come from one of those runs.
3. Write a new file `scripts/seo-overrides-batchN-*.mjs` shaped like `seo-overrides-batch5-dev.mjs`:
   Arabic and English written separately (not translated), an intro of two paragraphs, three sections
   (steps, worked examples, limits), 4-5 FAQs, and the same number of FAQs and sections in both languages.
   Title up to 70 characters and description up to 165, no Arabic characters in any English field, and
   a title, description and H1 that no other page uses. `tests/pages/seo-i18n.integration.mjs` enforces all
   of it.
4. Import the file in `scripts/seo-overrides.mjs` and add it to `batches` (a tool may be in only one).
5. If writing the copy shows a real bug or a misleading label, fix the tool first and say so in the
   CHANGELOG (0.5.166 found several this way). Do not write copy that hides a limit.
6. `npm run generate:product`, `npm run validate`, then follow the release steps in
   [`SEO-INDEX-POLICY.md`](SEO-INDEX-POLICY.md#release-checklist).

## Notes on the data

- Search Console, property `https://adawaty.tools/`, whole history, 6 Dec 2026: 124 tool ids with at
  least one impression, 13 clicks and 1,922 impressions in total, almost all at positions 40-95. The
  `sc-domain:adawaty.tools` property returned no rows. The long tail is thin, so picking by impressions
  alone has little signal; section B adds everyday searches by judgement.
- The snapshot is `docs/data/gsc-by-tool-2026-12-06.json` (id -> [clicks, impressions, average position]).
- Tools needing a human check before any copy: the Islamic tools (zakat amounts and rulings, fasting,
  qibla) and the health calculators (formulas, medical wording).

## The list

Tools intentionally noindex and awaiting copy: 0 of 577.

570 have overrides; 7 are already indexable without an override. Only noindex tools are listed below.
