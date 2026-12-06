# Index policy and the December 2026 indexing audit

Written 6 Dec 2026 (0.5.164), updated for 0.5.165. Read this before adding tools or changing what goes into
`sitemap.xml`.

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
  There is no audio *file-size* compressor on the site: "audio compressor" is `audio-compressor-dynamics`
  (dynamic range), and its copy says so.
- 13 near-duplicate image converters merged into `/tools/image-format-converter/`. Redirects (301, at the
  Worker, query string kept, both `/tools/<id>/` and `/en/tools/<id>/`), all to the merged converter in
  the same language: png-to-jpg-converter, jpg-to-png-converter, webp-to-jpg-converter,
  webp-to-png-converter, png-to-webp-converter, jpg-to-webp-converter, avif-to-jpg-converter,
  avif-to-png-converter, jfif-to-jpg-converter, bmp-to-jpg-converter, bmp-to-png-converter,
  tiff-to-jpg-converter, tiff-to-png-converter. The list lives in `worker/tool-redirects.js`, the ids
  are in `src/product/retired-tool-ids.js` (their folders are not generated), and the old paths are in
  `run_worker_first` in `wrangler.jsonc` (static assets would otherwise answer first). To merge more
  tools the same way, add the ids to those three places and to the `TOOL_REDIRECTS` map.

## Next

- Re-inspect the same 32 URLs, plus the 24 tools above, in 4-6 weeks and compare with the table above.
- Write overrides for the next tools by impressions as Search Console data comes in.
- Look for other near-duplicate families to merge with redirects.
- After a release, resubmit `https://adawaty.tools/sitemap.xml` on both properties. Then re-apply
  to AdSense from the AdSense UI once the site has been live like this for a couple of weeks.
