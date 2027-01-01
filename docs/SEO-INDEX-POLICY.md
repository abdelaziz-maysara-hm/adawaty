# Index policy and the December 2026 indexing audit

Written 6 Dec 2026 (0.5.164), updated through 0.5.185. Read this before adding tools or changing what
goes into `sitemap.xml`. The tools still without copy are in [`COPY-BACKLOG.md`](COPY-BACKLOG.md).

## Catalogue coverage in 0.5.185

The generator now includes 612 public pages per language, or 1,224 canonical URLs. All 577 active tools have either editorial guidance (570) or a dedicated interactive page (7). Retired routes still redirect and the error page remains excluded.

The last 279 tools use the explicit bilingual entries in `scripts/lib/practical-notes.mjs`. The build combines each note with its actual fields and, where available, a tested export format or a reproducible example. The example button only accepts the listed inputs of deterministic tools. It restores the previous form values on request. Keep the per-tool eligibility check when adding tools.

For the next review, compare the same Search Console property across two complete 28-day windows. Track the newly eligible URLs separately from existing pages. Compare indexed coverage, impressions, clicks, CTR and position by language. Avoid adding together overlapping domain and URL-prefix exports.

## The rule

A tool page is **indexable** when at least one of these is true:

1. It has hand-written copy in `scripts/seo-overrides*.mjs` (title, description, H1, intro, FAQ).
2. It is a hand-authored interactive page (`interactive: true`).
3. It is in `scripts/lib/index-policy.mjs` (`KEEP_INDEXED_WITHOUT_COPY`): tools that already earned
   real clicks from Google. They are first in line for an override; once a tool has one, take it off
   that list. The list has been empty since 0.5.165.

Every other tool page stays online, keeps its internal links, and still works the same, but it has
`<meta name="robots" content="noindex, follow">` and is **not** in `sitemap.xml`. Home, all-tools,
category pages, the `best/` roundups and the about/privacy/terms/contact pages are always indexable.

To make a tool indexable, write its override (Arabic and English written separately, describing only
what the tool's code does) and run `npm run generate:product`. The generator, the sitemap and the
`seo-i18n` test all follow `isIndexableTool()` in `scripts/generate-product-pages.mjs`.

Numbers at 0.5.164: 636 tools; 48 tool pages indexable (36 overrides, 7 interactive, 5 kept for clicks);
`sitemap.xml` has 166 URLs (83 per language), down from 1,334.

Numbers at 0.5.165: 623 tools (13 image converters merged into one); 67 tool pages indexable (60
overrides, 7 interactive, 0 kept); `sitemap.xml` has 204 URLs (102 per language).

Numbers at 0.5.166: 577 tools (47 more pages merged into 7 tools); 91 tool pages indexable (84 overrides,
7 interactive, 0 kept); `sitemap.xml` has 252 URLs (126 per language). The 493 tools without an override included 7 already-indexable interactive tools.

Numbers at 0.5.167: 577 tools; 96 tool pages eligible per language (89 overrides, 7 interactive, 0 kept); `sitemap.xml` has 262 URLs (131 per language); 481 tools are intentionally noindex and awaiting copy.

Numbers at 0.5.168: five practical bilingual guides added for existing tools with Search Console
impressions. The 577 tool count is unchanged. 101 tool pages are eligible per language (94 overrides
and 7 interactive), with 272 URLs in the sitemap. The other 476 tools remain noindex without copy.
See [December 9 release notes](RELEASE-0.5.168.md).

Numbers at 0.5.169: 12 more practical bilingual guides, including elapsed time, CSS clamp, and
triangle circumradius. The 577 tools are unchanged: 113 tool pages are eligible per language
(106 overrides and 7 interactive), with 296 URLs in the sitemap. The other 464 tools stay noindex.
See [release notes](RELEASE-0.5.169.md).

Numbers at 0.5.170: ten practical bilingual text, color and CSS guides added.
The inventory remains 577. 123 tool pages per language are eligible (116 overrides and 7
interactive), 454 intentionally remain noindex, and the sitemap has 316 URLs.
See [release notes](RELEASE-0.5.170.md).

Numbers at 0.5.171: 20 more individual bilingual guides for calendar, formats, color and list
tools. 143 tool pages are eligible per language (136 overrides and 7 interactive); the sitemap
has 356 URLs. The 577 tool catalog is unchanged, and the 434 tools without copy remain noindex.
See [release notes](RELEASE-0.5.171.md).

Numbers at 0.5.172: eight more file tools have reviewed bilingual guides, verified with
source files and browser downloads. The 577 tools include 151 eligible pages per language
(144 overrides and 7 interactive); 426 remain intentionally noindex, and the sitemap has 372 URLs.
See [release notes](RELEASE-0.5.172.md).

Numbers at 0.5.173: 20 individual bilingual guides for HTML metadata, CSS, contrast and math.
171 tool pages are eligible per language (164 overrides and 7 interactive), and there are 412
sitemap URLs. The total remains 577 tools, and 406 without copy stay noindex.
See [release notes](RELEASE-0.5.173.md).

Numbers at 0.5.174: ten more copy guides for common data and text tasks. The inventory remains
577; 181 tool pages per language are eligible (174 overrides and 7 interactive), 396 deliberately
remain noindex and the sitemap has 432 URLs. See [release notes](RELEASE-0.5.174.md).

Numbers at 0.5.175: 20 individual bilingual guides for study, date, math and text tools.
201 tool pages are eligible per language (194 overrides and 7 interactive), and the sitemap has
472 URLs. The 577-tool catalog is unchanged; 376 without copy stay noindex. See
[release notes](RELEASE-0.5.175.md).

Numbers at 0.5.176: 20 individual bilingual guides for local data-format, pattern and schedule
text tools. 221 tool pages per language are eligible (214 overrides and 7 interactive), and the
sitemap lists 512 URLs. The 577 tool catalog is unchanged; 356 without copy stay noindex. See
[release notes](RELEASE-0.5.176.md).

Numbers at 0.5.177: ten new localized image guides. 231 tool pages per language are eligible
(224 overrides and 7 interactive), and the sitemap lists 532 URLs. The 577-tool catalog is
unchanged; 346 tool routes per language intentionally remain noindex. See
[release notes](RELEASE-0.5.177.md).

Numbers at 0.5.178: 20 new localized guides for practical date, data, text and web-source tools.
251 tools per locale are eligible for indexing (244 overrides and 7 interactive), with 572
sitemap URLs. The full catalog remains 577; 326 without copy deliberately stay noindex. See
[release notes](RELEASE-0.5.178.md).

Numbers at 0.5.179: three audio guides for trim, split and fades, verified with a 20-second WAV in both locales. 254 tools per locale are eligible (247 guides and 7 interactive), 323 intentionally remain noindex. The sitemap lists 578 URLs.

## Why

- `docs/SEO-DIAGNOSIS-2026-08.md`: impressions fell to about zero on 22 Aug 2026, on the last day of
  Google's August 2026 spam update. The site matches the "scaled content" pattern: about 600 tool pages
  added in a few days, each with a one-line description and the same three FAQ answers.
- Only 36 of 636 tools had their own copy. The other 600 pages, in two languages, were about 1,200
  near-identical URLs that Google was asked to index.
- AdSense rejected the account with the generic "Google AdSense Program Policies" message. Low-value
  or templated content and missing site information pages are the usual reasons for that message.
- Google's helpful-content guidance says that removing unhelpful pages can help the rest of a site
  rank. Site-wide demotions are reassessed over months, not days.

## Audit, 6 Dec 2026

### Sitemap crawl (curl, Googlebot UA, every URL)

1,334 URLs: all HTTP 200, canonical equals the URL, no `noindex`, no `X-Robots-Tag`, no duplicate
titles or descriptions, median response 0.11 s (max 0.5 s). Median visible word count 270; the
lowest 10% under 160. No technical block.

### URL Inspection API, 32 URLs (home, top pages by impressions, random tools, categories and
roundups, both languages)

| Coverage state | Count |
|---|---|
| Submitted and indexed | 19 |
| Discovered - currently not indexed | 9 |
| URL is unknown to Google | 4 |

- All 19 indexed pages: robots ALLOWED, fetch SUCCESSFUL, Google's canonical equals ours. Rich results
  PASS (breadcrumbs, FAQ).
- **0 of 9 sampled `/en/` URLs has ever been crawled** (`/en/`, `/en/all-tools/`, `/en/categories/seo/`,
  `/en/tools/favicon-generator/`, `/en/tools/pdf-merge/`, `/en/tools/image-size/` and others). They were
  added on 1 Dec, but Google also did not crawl new Arabic tools: `recipe-scaler`,
  `race-time-predictor` are unknown, `binary-text-converter` and `speech-to-text` discovered only.
- Last crawl dates of indexed pages run Aug to Dec, most in Sep-Oct. Google is crawling the site
  slowly, which is what a low site-quality score looks like.
- `data-transfer-time-calculator` was last crawled on 3 Aug, when the page had no canonical.

Indexed pages still rank at positions 70-90, so being indexed is not the problem; the site-level
quality signal is.

## What changed in 0.5.164

- Index policy above (`noindex, follow` + sitemap removal for template-only tools).
- Each language page carries only its own language. Before, the Arabic page also held the full English
  copy in hidden `data-copy="en"` spans, which duplicated the English page. The language button already
  navigated to the other URL, so nothing visible changes.
- About, privacy, terms and contact pages in both languages (`/about/`, `/privacy/`, `/terms/`,
  `/contact/` and the `/en/` versions), linked from every page footer, including the home page, the
  interactive tools and the 404 page. The privacy page covers Google AdSense and third-party cookies,
  Google Analytics, local storage, the optional Workers AI mode and Cloudflare hosting.

## What changed in 0.5.165

- Hand-written copy for 24 tools (`scripts/seo-overrides-batch4-media.mjs`, `-dev.mjs`, `-calc.mjs`),
  each with an intro, numbered steps, use cases, real limits, 5-6 FAQs, a unique title and description.
  Arabic and English were written separately, and every number, format and limit was checked against
  the tool's code. Tools: pdf-scanned-look, html-list-to-text-converter, fuel-cost-calculator,
  css-clip-path-generator, code-to-image, speed-converter, image-compressor, pdf-compressor,
  video-compressor, audio-compressor-dynamics, video-merge-with-audio, audio-reverser, audio-cutter,
  gif-compressor, image-color-adjuster, css-linear-gradient-generator, hash-generator,
  aes-key-generator, pin-generator, vowel-consonant-counter, road-trip-cost-calculator,
  compound-interest-calculator, quran-memorization-plan-calculator, image-format-converter.
  The overrides have an optional `sections` field (`{ heading, ordered?, items[] }`) rendered as `<h3>`
  plus a list; `seo-i18n` checks it is rendered and that English fields have no Arabic.
  Audio file-size compression is available on the existing `audio-format-converter` page via lower bitrate and actual before/after file sizes; `audio-compressor-dynamics` changes loudness instead.
- 13 near-duplicate image converters merged into `/tools/image-format-converter/`. Redirects (301, at the
  Worker, query string kept, both `/tools/<id>/` and `/en/tools/<id>/`), all to the merged converter in
  the same language: png-to-jpg-converter, jpg-to-png-converter, webp-to-jpg-converter,
  webp-to-png-converter, png-to-webp-converter, jpg-to-webp-converter, avif-to-jpg-converter,
  avif-to-png-converter, jfif-to-jpg-converter, bmp-to-jpg-converter, bmp-to-png-converter,
  tiff-to-jpg-converter, tiff-to-png-converter. The list lives in `worker/tool-redirects.js`, the ids
  are in `src/product/retired-tool-ids.js` (their folders are not generated), and the old paths are in
  `run_worker_first` in `wrangler.jsonc` (static assets would otherwise answer first). To merge more
  tools the same way, follow "How to merge more pages" below.

## What changed in 0.5.166

- **Known limits fixed** (found while writing the 0.5.165 copy): nested lists in `html-list-to-text-converter`,
  the merge-with-audio error message, and an optional weak-pattern filter in `pin-generator`. Their copy
  was updated to match.
- **Hand-written copy for 25 tools** in `scripts/seo-overrides-batch5-merged.mjs`, `-dev.mjs` and `-media.mjs`:
  the seven tools that absorbed pages (below), then audio-speed-changer, bass-booster, gif-reverser,
  gif-speed-changer, image-batch-processor, video-contact-sheet-generator, grid-maker, image-blur-tool,
  markdown-to-html-converter, html-minifier, url-encoder-decoder, csv-file-to-json-converter,
  shipping-dimensional-weight-calculator, utm-link-builder, find-and-replace-tool, aes-encryption-tool,
  electricity-cost-calculator and business-days-calculator. Same method as 0.5.165: English and Arabic
  written separately, and every number, format and limit taken from the code or from a real run. The
  runs are kept: `scripts/tool-smoke/copy-claims-smoke.mjs` (media, GIF, PDF and image claims, in a real
  browser) and `tests/product/copy-claims-calculators.integration.mjs`. Zakat tools were left out on
  purpose: accuracy and rulings need a human review before anything is published.
- **Writing the copy found real defects, and they were fixed instead of described**: the CSV parser added
  an empty last row to every file ending in a line break (also a `{}` at the end of the JSON); the HTML
  minifier removed the visible space between inline tags; find-and-replace could not delete text and
  treated `$&` in the replacement as a pattern; the UTM builder required a field it treats as optional;
  the video converter labelled VP8 as VP9; the electricity calculator printed English on the Arabic page;
  "1 replacements" and "1 business days".
- **47 more pages merged, 60 redirects in all.** One page now does what several did, and the old URL
  opens it with the old settings filled in (a query preset such as `?target=jpg` or `?from=length:kilometre&to=length:mile`).

  | Merged into | Old pages (301) |
  |---|---|
  | `unit-converter` (new) | length, weight, temperature, area, volume, speed, data-storage, time-unit, angle, pressure, energy, acceleration, force-unit, power-unit, torque, frequency, density-unit, flow-rate, cooking-volume, data-transfer-rate, illuminance `-converter` (21) |
  | `word-counter` | character-counter, line-counter, sentence-counter, paragraph-counter |
  | `audio-format-converter` | wav, flac, m4a, ogg, opus, mp4 `-to-mp3-converter`; mp3-to-wav-converter |
  | `video-format-converter` | mov, mkv, avi, webm `-to-mp4-converter`; mp4-to-webm-converter; mp4-to-mov-converter |
  | `compress-image-to-target-size` | compress-image-to-20kb, -50kb, -100kb, -200kb, -500kb |
  | `images-to-pdf-converter` | jpg-to-pdf-converter, png-to-pdf-converter |
  | `pdf-to-images-converter` | pdf-to-jpg-converter, pdf-to-png-converter |

  Each of the seven targets can do everything its old pages did (checked in `merged-families-smoke.mjs`:
  177 checks, every redirect and preset in both languages and every old conversion read back). The unit
  converter keeps every old unit and factor; the audio converter gained the bitrate choice and accepts video.
- **Merged on purpose later or never**: `slug-generator` and `url-slug-generator` behave differently; the
  text and file variants of the same operation (csv-to-json-converter vs csv-file-to-json-converter,
  duplicate-line-remover vs text-file-duplicate-line-remover) need an optional file input first; the
  `html-*-remover` and `csv-*` families are candidates but each member has its own options.

## How to merge more pages (checklist)

1. Make sure one page can do everything the separate ones did (same inputs, outputs and limits), and that
   the old settings can be expressed as query presets: a select value must match an option, a number must
   be inside min and max. If the target lacks something, add it to the target first.
2. `worker/tool-redirects.js`: add `old-id: 'target-id'` to `MERGES`, and `old-id: { field: 'value' }` to
   the presets if the old page had settings. The Location is `/tools/<target>/?<visitor's query>&<presets
   the query did not set>`, in the same language.
3. `src/product/retired-tool-ids.js`: add the id (its folder is no longer generated).
4. Delete the old definition, and remove the id from `src/product/subcategories.js` and from the catalogue
   and roundup content if mentioned there (the tests tell you).
5. `wrangler.jsonc` `run_worker_first` must list the old path, or static assets answer first. Wrangler allows
   at most 100 rules, each under 100 characters, starting with `/` or `!/`; a rule ending in `*` makes any
   other rule that starts with the same text redundant, which is an error; a `*` in the middle works
   (`/tools/*-to-jpg-converter*`). The file uses 71 rules (35 families per language plus `/api/*`). Add the
   id to an existing glob or add a glob, then `npm run sync:worker-patterns`, which regenerates the array
   and fails on the limits (`--check` only verifies). `worker-entry.integration.mjs` checks the same, and that every
   redirect is covered in both languages.
6. Tests: update `worker-entry.integration.mjs` (count of redirects), the old tool's own tests, and add
   the old cases to a smoke (`scripts/tool-smoke/merged-families-smoke.mjs`). Add a tool-smoke entry in
   `scripts/tool-smoke/overrides.json` if the old one had one.
7. Write copy for the target if it has none, then release (below).

## Release checklist

1. `npm run generate:product`, commit, run it again so `<lastmod>` reads the commit dates, commit.
2. `npm run validate` (all suites) and, for media or PDF changes, the relevant smoke
   (`test:smoke`, `test:smoke:merged`, `test:smoke:claims`, `test:smoke:converter`, `test:smoke:fixes`).
   The pull-request preview build always fails, so the local `validate` is the gate.
3. Bump the version in `package.json` and `package-lock.json` (lines 3 and 9), add a CHANGELOG entry.
4. Open a PR, squash-merge after `validate` passes, then check the `main` commit's check runs
   (`validate` and the Workers build): `gh api repos/abdelaziz-maysara-hm/adawaty/commits/<sha>/check-runs`.
5. Verify live: new redirects (both languages, with and without a query) with
   `npm run test:smoke:merged -- --base=https://adawaty.tools`; the new pages return 200 and are indexable;
   look-alike paths (for example `/tools/heic-to-jpg-converter/`) still return 200 and are not caught by a glob;
   the sitemap count; the old ids are absent from it.
6. Resubmit `https://adawaty.tools/sitemap.xml` for `https://adawaty.tools/` and `sc-domain:adawaty.tools`.

## Next

- Re-inspect the same 32 URLs, plus the 49 tools that got copy in 0.5.165 and 0.5.166, in 4-6 weeks and compare
  with the table above.
- Write overrides for the next tools in the order of [`COPY-BACKLOG.md`](COPY-BACKLOG.md).
- Look for other near-duplicate families to merge with redirects (see the list of candidates above).
- After a release, resubmit `https://adawaty.tools/sitemap.xml` on both properties. Then re-apply
  to AdSense from the AdSense UI once the site has been live like this for a couple of weeks.
