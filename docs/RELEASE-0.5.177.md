# 0.5.177: ten verified bilingual image guides

Adds Arabic and English instructions, worked examples, limitations and FAQs for three image
filters, EXIF viewing/removal, two image/Base64 conversions, dominant color, one-pixel color picking,
and the brightness-difference score. The 577-tool catalog is unchanged. 231 tool routes per language
are eligible for indexing; 346 deliberately remain noindex. Sitemap: 532 URLs, not an indexing guarantee.
No shared assets, specialist pages, tool logic, or mobile UX were changed.

## Reproduce the examples

Run `node scripts/tool-smoke/image-guide-smoke.mjs` in the repository with Playwright, compatible
Chromium and Python Pillow. Set `CHROME_PATH` when needed. The harness creates synthetic images in a
temporary directory, verifies downloads and pixel values, and blocks third-party browser requests
other than the pinned EXIF library GET. No fixture uploads are made.

## Separate UI wording backlog item

The existing `noise-detector` runtime calls its output “noise,” but it averages brightness differences
of neighboring horizontal pixels. The guide explicitly explains that a synthetic black-and-white stripe
pattern reaches 255.0 without any camera noise. The old runtime wording was not changed in this
guide-only release. A local wording-only probe changed the shared generated runtime hash across 1,182
tracked files, including unrelated pages. Follow up separately through the supported scoped asset workflow.
