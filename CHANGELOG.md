# Changelog

## Unreleased

- Catalogue search in Arabic and English requires the whole task to match, ranks the exact name or task first, and reads common Arabic spellings such as «بي دي إف». The current search stays in the URL when switching language, refreshing, or sharing the page. No change to tool count or indexing.

## 0.5.185

- Complete bilingual guidance for the remaining 279 tools and add 558 canonical URLs to the sitemap. All 577 tools are eligible for indexing. The sitemap now lists 1,224 public pages.
- Add reproducible examples with input restoration to 137 tools. Show tested output types for file exports, and clarify assumptions in health, finance and zakat calculations.
- Correct Arabic copy in two video tools, disclose network use for exchange rates, breach lookups and SEO checks, and retain 404 and retired-route behavior.

## 0.5.184

- Select visible Excel sheets for CSV, HTML and JSON, choose raw or displayed JSON values, and export named arrays to XLSX tabs. Preserve nested JSON as cell text. Offer UTF-8 CSV with or without a BOM.
- Catch duplicate or missing JSONL headers and inconsistent row widths. Add CSV key matching, copyable text previews, sorting and duplicate options, and better handling of punctuation around links.
- Publish tested Arabic and English guides for 11 existing tools. The sitemap contains 666 URLs, including 298 tools per language. The catalogue still has 577 tools and 279 await guides.

## 0.5.183

- Register for the first video frame before assigning the source and wait for presentation even at time zero. Snapshot decoded frames when WebCodecs is available.

## 0.5.182

- Fit or crop social images, collages, contact sheets and photo strips. Reorder pictures and keep labels inside their cells.
- Preview and copy extracted DOCX, PPTX and PDF text. Respect slide order, retain Word breaks and tabs, and flag scans that need OCR.
- Pick video timestamps in a local player, capture time zero after decoding and include a timing CSV with sampled frames.
- Fit result panels and related cards on small screens. Add guides and contextual links for 11 existing tools. The sitemap now has 644 URLs, with 290 tools awaiting guides.

## 0.5.181

- Show PDF page counts and selection shortcuts for extracting, deleting, rotating, reordering and reversing. Normalize Arabic page numbers and support descending ranges with duplicates in custom orders.
- Compare complete Office package sizes and keep the original when repacking would inflate a file. Check the main presentation entry.
- Preview HEIC conversions and choose JPG quality. Fit or crop logos and include a multi-size ICO in the six-PNG favicon ZIP.
- Add bilingual guides and related links for 11 existing tools. The sitemap now includes 622 URLs. 301 tools still await guides.

## 0.5.180

- Support 1–12 weighted courses or terms, 4/5 scales and grade cutoff feedback. Include worked Arabic and English examples.
- Reorder audio before joining, validate integer play counts and bound output allocations. Preview generated WAVs before downloading.
- Show comparison figures for CTR, CPC, CPM, store conversion, ROAS and break-even ROAS. Preserve small conversion percentages.
- Add guides and related links for these eleven tools. The sitemap grows from 578 to 600 URLs with 312 tools awaiting guides.

## 0.5.179

- Fit the home grid to small screens and generate catalogue navigation and filters before the client loads.
- Wrap handwriting by paragraph direction, preview the actual PNG and use the bundled OFL Aref Ruqaa font with three ink colors.
- Link related workflows and topics. Add verified Arabic and English guides for audio trimming, splitting and fades. Only those six URLs join the sitemap.

# 0.5.167

- Added original Arabic and English guides with worked examples and limits for Split PDF, Image Resizer, QR Code Generator, JSON Formatter, and Study Plan Calculator. No new tools; the index policy is unchanged.
- The homepage reads its tool count from the published catalogue at generation time; the displayed and indexed metadata now reflects 577, not “600+”.
- The sitemap goes from 252 to 262 URLs (96 eligible tool pages in each language). Corrected the backlog to exclude the hand-authored interactive tools already eligible without an override: 481 tools remain intentionally noindex. Health and Islamic tools still need specialist review.

# 0.5.166

Known limits fixed, 25 more tools with real copy, 47 more near-duplicate pages merged into 7 tools with
301s, and the handoff docs brought up to date. Details: [`docs/SEO-INDEX-POLICY.md`](docs/SEO-INDEX-POLICY.md),
what is still to do: [`docs/COPY-BACKLOG.md`](docs/COPY-BACKLOG.md).

- **Fixes to limits found in 0.5.165.**
  - `html-list-to-text-converter` no longer repeats the text of nested lists: each item gives only its own
    text and a nested list follows its item, indented two spaces per level.
  - `video-merge-with-audio`: before merging, each clip is probed and the error now says what is wrong
    (a clip with no picture, a clip with no sound, or two different sizes). Only when both clips pass
    does it say the cause is probably an incompatible codec, instead of blaming the audio track every time.
  - `pin-generator`: new optional "Weak patterns" select. "Avoid 1111, 1212, 1234 and 4321" redraws a
    PIN that is one block repeated (1111, 1212, 123123) or one straight run up or down (1234, 4321, 7890).
    Redrawing keeps every other PIN equally likely. Nothing else is filtered (no birthdays or years).
  - Copy of those three tools updated. Smoke: `npm run test:smoke:fixes`.
- **Hand-written Arabic and English copy for 25 tools**, written separately in each language and
  checked against the code and against real runs: `unit-converter`, `word-counter`,
  `audio-format-converter`, `video-format-converter`, `compress-image-to-target-size`,
  `images-to-pdf-converter`, `pdf-to-images-converter` (the seven tools that absorbed pages, see below),
  `audio-speed-changer`, `bass-booster`, `gif-reverser`, `gif-speed-changer`, `image-batch-processor`,
  `video-contact-sheet-generator`, `grid-maker`, `image-blur-tool`, `markdown-to-html-converter`,
  `html-minifier`, `url-encoder-decoder`, `csv-file-to-json-converter`,
  `shipping-dimensional-weight-calculator`, `utm-link-builder`, `find-and-replace-tool`,
  `aes-encryption-tool`, `electricity-cost-calculator`, `business-days-calculator`.
  Files: `scripts/seo-overrides-batch5-{merged,dev,media}.mjs`. Tools were picked by Search Console
  impressions over the whole history, plus the merge targets. The long tail has almost no clicks, so
  the rest were chosen among tools whose behaviour can be checked end to end. Zakat tools were left
  out on purpose (accuracy and rulings need a human review first).
  Indexable tool pages 67 -> 91; `sitemap.xml` 204 -> 252 URLs (126 per language).
- **47 more pages merged into 7 tools** (60 redirects in all, with the 13 image converters of 0.5.165).
  The old URL answers 301 to the merged tool in the same language, keeps the query string and adds the
  old settings as query presets, so the page opens already set to what the old page did.
  - `unit-converter` (new): the 21 unit converters (length, weight, temperature, area, volume, speed,
    data storage, time, angle, pressure, energy, acceleration, force, power, torque, frequency, density,
    flow rate, cooking volume, data transfer rate, illuminance), 78 units. Every old unit and factor
    is kept; the speed factors are now exact (1/3.6 and 1852/3600). Choosing a "From" unit limits "To"
    to the same category; there is a swap button. `currency-converter` is a separate tool.
  - `word-counter` takes over `character-counter`, `line-counter`, `sentence-counter` and
    `paragraph-counter`; its details line gives characters (with and without spaces), lines (and
    non-empty), sentences and paragraphs.
  - `audio-format-converter` takes over `wav|flac|m4a|ogg|opus|mp4-to-mp3-converter` and
    `mp3-to-wav-converter`. It gained a bitrate select (128k, 192k default, 320k for MP3, M4A and AAC)
    and accepts video files (the sound is extracted).
  - `video-format-converter` takes over `mov|mkv|avi|webm-to-mp4-converter`, `mp4-to-webm-converter`
    and `mp4-to-mov-converter`.
  - `compress-image-to-target-size` takes over `compress-image-to-20|50|100|200|500kb`.
  - `images-to-pdf-converter` takes over `jpg-to-pdf-converter` and `png-to-pdf-converter`.
  - `pdf-to-images-converter` takes over `pdf-to-jpg-converter` and `pdf-to-png-converter`.
  - Redirect list and presets: `worker/tool-redirects.js`. The old ids are in
    `src/product/retired-tool-ids.js` and no longer in the sitemap or the catalogue.
  - `wrangler.jsonc` `run_worker_first` now uses 35 family globs per language plus `/api/*` (71 of the
    100 rules Wrangler allows). `npm run sync:worker-patterns` regenerates it from the redirect list,
    and `worker-entry.integration.mjs` fails if a redirect is not covered, a rule is redundant or the
    list passes 100.
- **New in the page script** (`src/product/tool-page.js`): options can be grouped (`option.group`,
  rendered as `<optgroup>`), and `?name=value` in the URL presets a field once, on the first render.
  Select values must match an option and numbers must be inside min/max, otherwise they are ignored.
- **More fixes found while writing the copy.**
  - Video converter: the label said "WebM (VP9)" but the encoder is VP8 (`libvpx`); fixed. MP4, MOV,
    MKV and AVI output now use `-pix_fmt yuv420p`, so the files play in more players.
  - The shared CSV parser added an empty last row to every file that ended with a line break; that also
    produced `{}` at the end of `csv-file-to-json-converter` output. Fixed, with
    `tests/product/csv-trailing-row.integration.mjs` (about 12 CSV tools use the parser).
  - `find-and-replace-tool` could not delete text because "Replace with" was required; it is optional
    now. `$&`, `$1` and `$$` in the replacement are kept as typed (they were treated as patterns).
  - `utm-link-builder`: "Campaign content" is optional, as the tool already treated it.
  - `html-minifier` removed the visible space between inline tags (`<b>a</b> <i>b</i>` became
    `<b>a</b><i>b</i>`). It now removes whitespace only next to block-level tags and collapses the rest
    to one space (`tests/product/html-minifier.integration.mjs`).
  - Plural and language of result lines: "1 replacement", "1 business day", and the electricity
    calculator's consumption line is now Arabic on the Arabic page.
- Tests and smoke: `unit-converter`, `word-counter-merge`, `html-minifier`, `csv-trailing-row` and
  `copy-claims-calculators` integration tests; `npm run test:smoke:merged` (177 checks: every redirect and
  preset in both languages, compress at 5 sizes, images to PDF, PDF to images, 8 audio and 6 video
  conversions read back with ffprobe, 21 unit pairs, swap, word counter); `npm run test:smoke:claims`
  (20 checks on what the new copy says: MKV/AVI/GIF output, refusals, speed and bass-boost
  measurements, GIF frame order and timing, contact-sheet, grid and batch sizes).
  `espeak-ng` is now needed for the full `npm run test:smoke` (text-to-speech tools).
- Known limits, written in the copy and not fixed: the HTML minifier recognises tags with a simple
  pattern (a `>` inside an attribute value can confuse it); GIF speed-up may drop frames to keep a
  steady frame rate; the bass booster has a fixed 110 Hz corner.

# 0.5.165

Real copy for the tools people actually search for, and one image converter instead of thirteen.
Details: [`docs/SEO-INDEX-POLICY.md`](docs/SEO-INDEX-POLICY.md).

- **Hand-written Arabic and English copy for 24 tools** (written separately in each language, checked
  against the code): `pdf-scanned-look`, `html-list-to-text-converter`, `fuel-cost-calculator`,
  `css-clip-path-generator`, `code-to-image`, `speed-converter`, `image-compressor`, `pdf-compressor`,
  `video-compressor`, `audio-compressor-dynamics`, `video-merge-with-audio`, `audio-reverser`,
  `audio-cutter`, `gif-compressor`, `image-color-adjuster`, `css-linear-gradient-generator`,
  `hash-generator`, `aes-key-generator`, `pin-generator`, `vowel-consonant-counter`,
  `road-trip-cost-calculator`, `compound-interest-calculator`, `quran-memorization-plan-calculator`
  and `image-format-converter`. Each has an intro, numbered steps, use cases, real limits, 5 to 6 FAQs
  and a unique title and description. Files: `scripts/seo-overrides-batch4-{media,dev,calc}.mjs`.
  New optional `sections` field in an override renders `<h3>` + list blocks (steps, uses, limits).
- **Index policy.** These tools are now indexable and in `sitemap.xml` (166 -> 204 URLs, 67 indexable
  tool pages). `KEEP_INDEXED_WITHOUT_COPY` is empty: its five tools got copy.
- **One image converter.** The 13 near-duplicate converters (png-to-jpg, jpg-to-png, webp-to-jpg,
  webp-to-png, png-to-webp, jpg-to-webp, avif-to-jpg, avif-to-png, jfif-to-jpg, bmp-to-jpg, bmp-to-png,
  tiff-to-jpg, tiff-to-png) are merged into `/tools/image-format-converter/`: any of JPG, PNG, WebP,
  GIF, BMP, AVIF, JFIF, TIFF in, any of JPG, PNG, WebP, BMP, GIF out. Every earlier pair still works.
- **301 redirects at the Worker** (`worker/tool-redirects.js`, `worker-entry.js`) from the old
  `/tools/<id>/` and `/en/tools/<id>/` URLs, keeping the query string. The old paths are listed in
  `run_worker_first` in `wrangler.jsonc` so the Worker sees them before static assets. Internal links,
  the catalogue and the sitemap no longer mention the old ids (`src/product/retired-tool-ids.js`).
- **Fix: BMP and GIF output.** The old converters saved a PNG under a .bmp or .gif name. The merged
  converter writes a real BMP (own encoder) and a real GIF (ffmpeg palettegen).
- **Fix: PIN generator.** `byte % 10` made digits 0 to 5 very slightly more likely; bytes 250 and above
  are now discarded (rejection sampling) so every digit has the same chance.
- Tests: `tests/product/image-converter.integration.mjs` (all 13 former pairs, accept list, BMP bytes),
  the 301 test in `worker-entry.integration.mjs`, `seo-i18n` now checks `sections` are rendered and
  English-only. Smoke: `npm run test:smoke:converter` (real Chromium, 8 inputs x 5 outputs,
  transparency, quality; 50 checks).

# 0.5.164

Index only pages with real content, one language per page, and the site information pages AdSense
expects. Details and the audit behind it: [`docs/SEO-INDEX-POLICY.md`](docs/SEO-INDEX-POLICY.md).

- **Index policy.** Tool pages without hand-written copy (588 of 636) now carry
  `noindex, follow` and are left out of `sitemap.xml`. They stay online and linked. Indexable: the 36
  tools with SEO overrides, the 7 interactive tools, and 5 tools that already earned clicks
  (`scripts/lib/index-policy.mjs`). `sitemap.xml` goes from 1,334 to 166 URLs.
- **One language per page.** Generated Arabic pages no longer carry the hidden English copy
  (`data-copy="en"`), which duplicated the `/en/` page. The language button already went to the
  other URL.
- **About, privacy, terms and contact pages** in Arabic and English (`/about/`, `/privacy/`, `/terms/`,
  `/contact/`, plus `/en/...`), written separately in each language, linked from every footer,
  including the home page, the interactive tools and the 404 page. The privacy policy covers AdSense
  and third-party cookies, Google Analytics, local storage, the optional Workers AI mode and Cloudflare
  hosting.
- Footer CSS for the new links; the home footer grid fits a third column.
- Tests: `seo-i18n` checks that the sitemap lists exactly the indexable pages, that both languages
  agree on robots, and that every override tool is indexable; the GitHub Pages and back-link tests
  check one language per page.


# 0.5.163

The site is served only on adawaty.tools, and a domain property was added in Search Console.

- **`workers_dev: false`** in `wrangler.jsonc`. The copy at
  `adawaty.abdelazizmaysara4.workers.dev` is off. The custom domain `adawaty.tools` is unchanged.
- **GitHub Pages retired.** `.github/workflows/deploy.yml` is replaced by `validate.yml`, which
  still runs `npm run validate` on every push to `main`. Production deploy stays on Workers Builds.
  The Pages site itself is disabled via the GitHub API so
  `abdelaziz-maysara-hm.github.io/adawaty/` no longer serves the tools.
- README and ROADMAP describe the current hosting. The broken "live site" markdown link in the
  README is fixed, and the Pages mirror line is gone.
- Search Console: `sc-domain:adawaty.tools` was added next to the existing URL-prefix property
  (`https://adawaty.tools/`), which was left in place. The new property is not verified yet: the
  Search Console API can add the property but cannot issue the DNS TXT token or complete
  verification. The sitemap will be submitted once the property is verified.


# 0.5.162

Accurate page and FAQ copy for the optional Workers AI cloud modes, and a real HTTP 404 page.

- **Grammar checker and text summarizer** (Arabic and English pages): the intro, mode labels, privacy badge
  and FAQs now say the cloud mode is optional and runs only after the visitor confirms, that it uses a free
  daily allowance and falls back to the in-browser mode when that runs out (the quick check for English
  grammar; the quick summary for the summarizer), and that we don't store the content or IP addresses.
  Arabic grammar without a GPU is described as the cloud mode, not as an on-device checker. Informal Arabic
  in those FAQs was rewritten in formal Arabic. English was written separately, not translated line by line.
- **OCR (all three), PDF translate and speech to text:** the generator's default FAQ still said the file never
  leaves the device, even on tools with a cloud engine. That default is now accurate for those tools, and it
  is omitted when the page already has its own privacy FAQ. `scanned-pdf-ocr` got its own intro and FAQs.
  Consent and "we don't store IP addresses" were added where they were missing.
- **Unknown URLs return HTTP 404 with a page.** `wrangler.jsonc` now sets `assets.not_found_handling` to
  `404-page`. The site already returned an empty 404 body; it now serves `404.html` (noindex): formal Arabic
  and English, a search box that opens the tools directory, and links to popular tools. CSS and links are
  root-relative so the page works from any path. Tool URLs, `sitemap.xml`, `robots.txt` and the www redirect
  are unchanged.


# 0.5.161

- **Cloud AI visitor budgets count an IPv6 line as one visitor.** The per-visitor daily budget and the burst
  limit now key on the full IPv4 address or the **/64 prefix** of an IPv6 address (still hashed with the date;
  nothing stored). Found in the live check of 0.5.160: requests from one machine arrived from a different IPv6
  address each time, so each got a fresh per-visitor budget. The site-wide daily ceiling was never affected.

# 0.5.160

Optional cloud AI on Cloudflare Workers AI (free allocation only) for the tools that were weak without a GPU,
and one new tool. The in-browser modes stay the default; a cloud mode is used only when the visitor picks it.

- **New Worker routes `/api/ai/*`** (`worker/ai-routes.js`, in the existing production Worker, binding `AI`):
  `grammar`, `summarize`, `translate`, `ocr` and `transcribe`, plus `GET /api/ai/status`. Text and images use
  `@cf/google/gemma-4-26b-a4b-it` (reasoning off); speech uses `@cf/openai/whisper-large-v3-turbo`.
  `/api/summarize` stays as the older path of the summarizer and now goes through the same handler.
- **Staying at $0.** The account is on the Workers Free plan, where Workers AI includes 10,000 Neurons a day and
  fails instead of billing past that. On top of that, a Durable Object ledger (`AiQuota`, SQLite backend, the
  only kind on Free) keeps the site to 9,000 Neurons a day in total and 1,500 per visitor: each request reserves
  its worst-case cost first and settles with the cost Workers AI reports. If Workers AI still answers that the
  daily allocation is used up, the ledger closes for the rest of the UTC day.
- **Protections:** same-origin requests only (like `/api/fetch-page`); a rate limit binding (`AI_BURST`,
  20 requests a minute per visitor); request body caps (64 KB to 3 MB per route) and content caps (6,000
  characters for grammar, 20,000 for summaries, 80 segments / 8,000 characters per translation call,
  40 seconds of audio per call). Visitors are counted under a daily SHA-256 hash of their IP; no IP address and
  no text, image or audio is stored. No Turnstile: the same-origin check, the per-visitor budgets and the
  global ceiling already bound what any one client can use.
- **Fallback, never a dead end:** every cloud error that means "not now" (allowance used up, rate limit,
  busy, network) carries `fallback: true`, and each tool carries on in the browser with a plain message
  that says why and, for the daily limit, when it renews (in the visitor's own time).
- **Tools improved:**
  - `grammar-checker`: new **Cloud** mode, the first way to correct **Arabic** without a GPU. English falls
    back to the quick Harper check; Arabic gets a clear message.
  - `text-summarizer`: the cloud mode moved to the new route and model, and falls back to the quick
    in-browser summary.
  - `image-to-text-ocr`, `scanned-pdf-ocr`, `scanned-pdf-to-word-ocr`: an **engine** choice. Tesseract on the
    device stays the default; cloud AI reads the image (PDFs: the first 10 pages), with Tesseract finishing
    the rest or taking over on fallback.
  - `pdf-translate`: an **engine** choice. OPUS-MT on the device stays the default; cloud AI translates the
    first 10 pages page by page, and the on-device model finishes anything left.
- **New tool: speech to text (`speech-to-text`).** Audio or video to TXT or SRT. Default: Whisper base
  (`onnx-community/whisper-base`, 8-bit, about 77 MB once) in the browser with Transformers.js. Optional cloud:
  Whisper large-v3-turbo in 30-second chunks cut at quiet moments, up to 15 minutes, with the on-device model
  finishing the rest on fallback.
- **Copy corrected:** the summarizer, grammar checker and OCR pages said nothing leaves the device; they now
  say exactly what the cloud option sends, that we don't store it, and what Cloudflare says about retention.
- **Tests:** `tests/product/ai-routes.integration.mjs` runs the real Worker with mocked `AI`, `AI_BURST` and an
  in-memory `AiQuota` (same-origin, caps, burst and daily limits, quota exhaustion, bad model output, no stored
  content). The smoke server (`scripts/tool-smoke/ai-mock.mjs`) mocks Workers AI too, so every cloud mode and
  its fallback (`?ai=exhausted`) is driven in the browser. The speech fixture is spoken English made with
  espeak-ng at runtime.

# 0.5.159

Six PDF tools from iLovePDF that Adawaty lacked. All of them run in the browser; files are not uploaded.

- **Unlock PDF (`pdf-unlock`)** removes the open password when you know it, and removes owner
  restrictions (printing, copying, editing) from files that open without one. It uses qpdf 12.2 compiled
  to WebAssembly (`@neslinesli93/qpdf-wasm` 0.3.1, loaded once from jsDelivr). A wrong password, an
  unprotected file or an unreadable file each get their own message.
- **Repair PDF (`pdf-repair`)** rebuilds the cross-reference table of damaged files: qpdf first, then a
  tolerant pdf-lib load and re-save if qpdf can't. The result is opened with pdf.js before it is offered;
  if that fails the tool says the file could not be repaired. **No PDF/A tool:** real PDF/A needs every font
  embedded, an ICC output intent, no transparency, and validation with something like veraPDF, which can't
  be done reliably in the browser. The repair page explains this.
- **Redact PDF (`pdf-redact`)** removes text instead of covering it. You can give words or phrases
  (Arabic too), detect emails and phone numbers, and draw areas on a page preview (or type them as
  percentages). Each page with a redaction is rendered to an image with the black boxes burned in. The
  words that remain on that page go into an invisible text layer so they can still be searched and copied.
  Pages without redactions are copied unchanged. Metadata and bookmarks are dropped. Annotations
  (comments, form fields) on redacted pages are removed, and a match found only inside an annotation also
  makes that page be rebuilt without them. Limit: redacted pages become images, so they are larger and lose vector
  sharpness.
- **Compare PDF (`pdf-compare`)** shows a word-by-word diff of two PDFs across the whole document, plus a
  report PDF: a summary of the changes, then each page pair side by side with the changed regions boxed
  in red (pixel comparison). Identical files are reported as identical.
- **Fill PDF forms (`pdf-forms`)** lists the file's fields as editable `name = value` lines when you pick
  the file. It fills text fields, checkboxes, radio buttons, dropdowns and list boxes, can add simple text
  fields and checkboxes, and can flatten. Values the standard font can't draw (Arabic, for example) get an
  image appearance so they display and flatten correctly. Unknown fields, invalid options and values that
  are too long stop the save with the line number. This works with AcroForm only, not XFA, and signature
  fields are not filled. pdf-lib's flatten left dangling annotation references (poppler reported "Invalid
  XRef entry"); those are now removed.
- **Translate PDF (`pdf-translate`)** translates Arabic ↔ English in the browser with Transformers.js
  4.3.2 and the Opus-MT models (`Xenova/opus-mt-en-ar`, `Xenova/opus-mt-ar-en`, 8-bit). The model
  downloads once from Hugging Face, about 110 MB per direction. It runs on the CPU (WebAssembly), not
  WebGPU. Output is a PDF with the original pages and the translated text written over each text block
  (with selectable text), or a plain-text file. It covers the first 30 pages, and very short fragments
  (headings, labels) translate worse. When a translation comes back empty or repetitive, the original
  text is kept.
- `tool-page.js`: definitions can add an optional `enhanceForm({ form, language })` hook (used by the
  redact preview and the form-field list).
- **Smoke harness (`scripts/tool-smoke`)**:
  - New generated fixtures: a locked PDF, a restricted PDF, a damaged PDF, a form, two compare versions,
    a redaction sample, and English/Arabic translation samples. Nothing binary is committed.
  - Overrides can run several `variants` per tool, `drag` on a canvas, and `waitAfterFile`.
  - New PDF content checks (`pdf-checks.mjs`):
    - `expectPdfText` / `forbidPdfText`;
    - `forbidRawText` (on the decompressed bytes);
    - `expectNotEncrypted`;
    - `expectFormValues` / `expectNoFormFields`;
    - a poppler structure-error check.
  - `pdf-lib` and `@neslinesli93/qpdf-wasm` are dev dependencies for these checks.
- New unit test `tests/product/pdf-advanced-tools.integration.mjs` (text geometry and Arabic search, area
  and term parsing, the diff, the form spec, translation helpers).

# Unreleased (docs only, no site change)

- **`www.adawaty.tools` now 301-redirects to `adawaty.tools`** (Cloudflare redirect rule, path and query
  kept; before it, `www` returned 522). Cloudflare security settings were read and don't block Google
  (Bot Fight Mode off, no custom WAF rules); security events aren't available on the free plan.
  Details in `docs/SEO-DIAGNOSIS-2026-08.md` and ROADMAP.

- **`docs/SEO-DIAGNOSIS-2026-08.md`**: why Google impressions fell from 160-330 a day to about 0 on
  2026-08-22, with the evidence behind each point:
  - URL Inspection of 41 URLs (32 indexed).
  - Live fetches as Googlebot.
  - The git and Cloudflare hosting timeline.
  - Read-only Cloudflare settings.
  - Search Console property and sitemap checks.
- The most likely cause is Google's August 2026 spam update (18-21 Aug) together with the site's
  scaled-content pattern. It is not a crawl or indexing block, and the sitemap's "0 indexed" is a
  deprecated API field.
- README: the deploy section now describes Cloudflare Workers as production and GitHub Pages as a
  copy. The Vercel line was dropped: that deployment no longer exists.
- ROADMAP:
  - Corrected the `www` status (it returns 522 now, not NXDOMAIN).
  - Listed the duplicate hosts and the empty Workers 404.

# 0.5.158

The two AI tools now also work without a GPU, plus a status report for every tool.

- **Text summarizer: new "Quick (no download)" mode.** It picks the most central sentences (TextRank over
  word overlap, Arabic and English) entirely in the browser, with no model and no network
  (`src/product/text-summarizer/extractive-engine.js`). Every sentence is copied from the input as-is.
  Without WebGPU the page now opens in this mode instead of only offering the cloud version. Local AI
  stays the default where a GPU works, and cloud stays an explicit, confirmed choice.
- **Grammar checker: new "Quick (English only)" mode** using Harper (harper.js 3.2.0, Apache-2.0), a
  rule-based checker compiled to WebAssembly. It needs no GPU, and the one-time download is about
  7.5 MB from jsDelivr. It applies the first suggestion for each problem and lists every change
  (original → replacement · reason). Arabic text is not sent to it, because Harper is English-only.
  Before this, the page was a dead end without WebGPU.
- Both pages check for a real GPU adapter (`navigator.gpu.requestAdapter()`), not just `navigator.gpu`,
  and switch to the no-GPU mode when there is none or when the AI model fails with a WebGPU error.
- Output text uses `dir="auto"` so English results read correctly on the Arabic pages.
- **`docs/TOOL-STATUS.md`**: results of the browser test for all 629 tools (all PASS now; the first run
  was 596/30/1/2), the defects fixed, where each tool runs and what leaves the device, what could not
  move to the browser and why, test limits, and gaps against iLovePDF and 10015.io (checked on their
  home pages). The per-tool table is generated by `scripts/tool-smoke/write-status.mjs`. A summary is
  in the README.

# 0.5.157

Fixes for the real defects the browser smoke test found (each one re-tested in the browser and, where it
can run in Node, covered by a new test).

- **TIFF → JPG crashed the browser tab.** Encoding JPEG inside the WebAssembly media engine crashed the
  renderer; TIFF → PNG worked. TIFF is now decoded to PNG by the media engine and encoded to JPEG by the
  browser canvas (white background, chosen quality).
- **Video crop failed when the region was larger than the video** (the default 640×480 on a 640×360 clip
  gave "Media processing failed"). The crop is now trimmed to the frame and kept to even sizes for H.264;
  the tool note says so.
- **Video splitter returned "Choose a shorter segment duration" for valid requests** on short clips or
  videos with few keyframes, because a stream copy can only cut at keyframes. When the fast copy gives
  too few parts (MP4, M4V, MOV, MKV), it now re-encodes with keyframes at the cut points; this applies to
  "by duration", "by number of parts" and custom cut points.
- **Screen and sound recordings had no duration** (players showed 0:00 and could not seek), a known gap
  in Chrome's MediaRecorder WebM output. The recorders now write the Duration into the file
  (`src/product/webm-duration.js`).
- **Six HTML extractors reported "Processing complete" with an empty download** when nothing matched
  (`html-id-extractor`, `html-form-field-extractor`, `html-list-to-text-converter`,
  `html-data-attribute-extractor`, `html-meta-tag-extractor`, `html-image-source-extractor`). They now
  say that nothing matching was found.
- **Arabic text extracted from PDFs came out reversed and spaced** (". ﺔ ﺑ ﺮ ﺠ ﺘ ﻠ ﻟ" instead of
  "للتجربة.") in PDF → Text, PDF → Markdown, PDF → CSV, PDF → Excel and PDF → EPUB, for PDFs that store
  Arabic one glyph at a time. Items are now grouped into lines by position, right-to-left lines are put
  back into reading order, and Arabic presentation forms are mapped to normal letters
  (`src/product/pdf-text-lines.js`).
- **SEO checker could not read most sites.** Both public CORS relays it used stopped working (checked
  2 Dec 2026: `api.allorigins.win` answered 522, `corsproxy.io` answered 401 without a key). The site's
  own Worker now has `/api/fetch-page`: same-site requests only, public http/https on default ports, no IP
  or local hostnames, HTML only, 2 MB and 10 s limits, and the page is returned inside JSON. The checker
  also misread pages with unquoted attributes (`<html lang=en>`, `<meta name=viewport ...>`, common on
  minified sites) as having no language or viewport; it now uses the browser's HTML parser.
- **Currency converter** falls back to reading `open.er-api.com` directly when the site's `/api` route is
  not there (for example on the GitHub Pages copy). The endpoint was checked to send
  `Access-Control-Allow-Origin: *`. The form now starts at USD → EGP instead of EGP → EGP.
- Word counter: "1 character / 1 line" instead of "1 characters / 1 lines".

# 0.5.156

A real-browser smoke test for every tool (`npm run test:smoke`, `scripts/tool-smoke/`).

- Opens all 629 published tools in headless Chromium against a local copy of the site, fills each one
  with real sample files (images in 15 formats, PDFs with text/tables/Arabic, DOCX/XLSX/PPTX/EPUB,
  9 audio and 10 video formats, text/data files) or values, submits, and checks the result. Downloaded
  files are inspected: magic bytes vs extension, ZIP/Office structure, gzip, JSON, `pdfinfo` page count
  (with the password for protected PDFs) and `ffprobe` duration/streams.
- Sample files are generated on the fly (`make-fixtures.py`, `make-pdf-fixtures.mjs`); no binaries are
  committed.
- `overrides.json` gives tool-specific inputs and exact-result checks (for example loan payment 8,884.88,
  BMI 22.9, 1 mile = 1.609344 km, the Arabic line read back from a PDF, page counts after removing
  pages, and a clear error for HTML with nothing to extract).
- The local server hands `/api/*` to the real `worker-entry.js`, so the Worker routes are exercised too.
- New workflow `.github/workflows/tool-smoke.yml` (manual run with an optional tool list, plus weekly).
  It is not a merge gate, because it depends on third-party CDNs and APIs.
- First full run on `main` (2 Dec 2026): 596 PASS, 30 FAIL, 1 PARTIAL, 2 UNTESTED. Of the 30 FAIL, 17
  were the test feeding unsuitable sample input (fixed in the test), and 13 were real defects, fixed in
  the next releases. The details are in `docs/TOOL-STATUS.md`.

# 0.5.155

Second batch of hand-written SEO copy, picked from Search Console. The last 28 days had almost no data
(about 13 impressions site-wide; impressions fell from 160-330/day to near zero after 2026-08-21), so the
selection uses everything Search Console has (2026-08-03 to 2026-11-30): the 20 tool pages with the most
impressions (all at CTR 0-6%, average position 55-93), plus `video-audio-remover` (Arabic queries) and
the pages already near page one (`paint-calculator` position 9, `video-watermark` 10, `tile-calculator`
8, "json to tree" 10).

- **New `scripts/seo-overrides-gsc-batch2.mjs`** (merged into `SEO_OVERRIDES` by
  `scripts/seo-overrides.mjs`; a tool may only be in one batch): Arabic and English title, meta
  description, H1, a "how it works" section and 2-3 FAQ items for `data-transfer-time-calculator`,
  `image-size`, `audio-volume-changer`, `concrete-volume-calculator`, `image-rotate-flip`,
  `combination-calculator`, `percentage-calculator`, `vat-calculator`, `image-to-text-ocr`,
  `pdf-merge`, `days-until-date-calculator`, `age-at-date-calculator`, `csv-delimiter-converter`,
  `tile-calculator`, `html-to-markdown-converter`, `image-cropper`, `scanned-pdf-to-word-ocr`,
  `calorie-deficit-calculator`, `json-tree-viewer`, `stereo-to-mono-converter`, `video-audio-remover`,
  `paint-calculator`, `video-watermark`. Wording follows the real queries (for example "upload time
  calculator", "image size checker", "concrete volume calculator", "حساب النسبة المئوية",
  "حاسبة الضريبة", "تحويل الصورة الى نص", "ازالة الصوت من الفيديو", "كم باقي على"). Every statement
  was checked against the tool's code (inputs, limits, formulas, output format); worked examples were
  computed with the tool's own formula. Arabic and English were written separately.
- **Accuracy fix**: `video-audio-remover` said it removes audio "without re-encoding the video stream",
  but it re-encodes the picture to H.264 (CRF 20). Its description and note now say so.
- Tests: `tests/pages/seo-i18n.integration.mjs` now also checks, for every override, that the meta
  description, H1, about heading, every intro paragraph and every FAQ question in the FAQPage JSON-LD are
  rendered in the right language, that English overrides contain no Arabic, and that no two overrides
  share a title, description or H1. `tests/product/category-faq-diversity.integration.mjs` samples a PDF
  tool without overrides (it used `pdf-merge`, whose FAQ now starts with its own questions).

# 0.5.154

SEO work driven by the Search Console audit (3 months: 0 clicks, 57 impressions; the largest cluster was
the English query "split video into parts" at position ~93, while every title was Arabic-only and
English was just a JavaScript toggle on the Arabic URL).

- **English now has its own crawlable URLs** under `/en/`: `/en/`, `/en/all-tools/`,
  `/en/categories/<name>/`, `/en/tools/<id>/` (all 629 tools, including the 7 hand-authored interactive
  ones) and `/en/best/<slug>/`. Each has an English `<title>`, meta description, H1, canonical,
  Open Graph/Twitter text, breadcrumbs, FAQ schema and English-only visible copy. English strings come
  from the existing per-tool data (`title.en`, `description.en`, `note.en`, FAQ); nothing is machine
  translated and no feature text was added.
- **Existing Arabic URLs are unchanged.** Each URL now has one language: the language toggle navigates
  between the Arabic and English URL instead of flipping text in place. The head script
  (`data-adawaty-bootstrap`) pins the page language and stores it, so the existing page scripts keep
  working. Page scripts no longer overwrite the static `<title>` on language-locked pages.
- **hreflang is reciprocal and correct**: `ar` -> Arabic URL, `en` -> `/en/` URL, `x-default` -> Arabic
  URL, identical on both versions, and each version has a self-referencing canonical on the apex domain.
  The 7 interactive tool pages previously canonicalised to `https://www.adawaty.tools/...` (a host with
  no DNS record) and had English-only titles; they now have Arabic and English heads on the apex domain.
- **Structured data** now matches the visible language of each page (Arabic FAQ schema on Arabic pages,
  English on English pages). `BreadcrumbList` items use `item: {"@id", "name"}` plus `name`, and the list
  itself has a `name`, to address the "Unnamed item" Breadcrumbs entry in Search Console.
- **Tighter copy for the tools that already rank** (`scripts/seo-overrides.mjs`, AR + EN):
  `video-splitter`, `audio-noise-remover`, `text-to-handwriting`, `pdf-to-word-converter`,
  `word-to-pdf-converter`: title, meta description, H1, a short "how it works / limits" section drawn
  from the tool's own code, and FAQ items phrased like the real queries ("split video into parts",
  "break video into parts", "ازالة الضوضاء من الصوت", "ازالة الضجيج من الصوت"). Category pages get
  descriptions with the real tool count and three real tool names.
- **`sitemap.xml`** lists both languages (1320 URLs) with `xhtml:link` alternates and a real `<lastmod>`
  taken from git history (the last commit that touched each page file; files not committed yet get no
  `<lastmod>` instead of an invented date, so run `npm run generate:product` again after committing).
- **Bug fix**: `escapeHtml()` in the generator replaced `&`, `<`, `>` and `"` with themselves, so those
  characters were never escaped in generated pages. It now escapes them properly.
- `src/pages/home.js` loads `tool-index.json` relative to the module instead of the page URL (needed for
  `/en/`).
- New test `tests/pages/seo-i18n.integration.mjs` (every page exists in both languages; one canonical;
  reciprocal hreflang; no `www` host; unique titles and descriptions per language; English pages free of
  Arabic copy; breadcrumb and FAQ schema shape; every internal link and asset resolves; sitemap has exactly
  these URLs with reciprocal alternates and valid `lastmod`).
- **Not part of this release (needs Cloudflare access)**: `www.adawaty.tools` still has no DNS record
  (NXDOMAIN) while Google holds old `www` links. See `docs/ROADMAP.md` -> "SEO / indexing" for the exact
  record and redirect rule to add in the Cloudflare dashboard.

# 0.5.153

- **Critical, user-reported bug**: the "back to all tools" link at the top of every one of the 629
  tool pages was permanently stuck in Arabic ("كل الأدوات"), even when the page was actively being
  viewed in English -- confirmed directly from a screenshot showing "← كل الأدوات" above fully
  English content (title, form labels, button text).
  - **Root cause**: the back-link span used `id="back-label"` with a single hardcoded Arabic
    string, while `tool-page.js`'s `updateCopy()` function only toggles elements carrying a
    `data-copy` attribute. Confirmed directly that `tool-page.js` has zero code referencing
    `back-label` at all, so nothing ever updated it on language switch. Notably, the generator
    script's own comment ("Title / description / note / back use data-copy spans in HTML --
    toggle only") already documented the intended design; the template simply never implemented
    it for this one element.
  - **Fix**: switched the back-link to the same `data-copy="ar"`/`data-copy="en"` bilingual-span
    pattern already used correctly everywhere else on the site, including this exact same file's
    other catalogue-page template and the site-wide header/brand markup.
  - Added `tests/product/bilingual-back-link.integration.mjs`: verifies every one of the 629
    non-interactive tool pages has the correct bilingual back-link markup and that no page
    retains the old, never-translated `id="back-label"` pattern. Confirmed the test genuinely
    catches this exact regression by deliberately reintroducing the old broken pattern in the
    generator, watching the test fail (flagging 522+ affected pages immediately), then restoring
    the fix and confirming it passes again.
  - `npm run validate` passes all 32 suites (629 tools).

# 0.5.152

- Added `images-to-video` (category: `video`): builds a slideshow-style
  video from a set of images (any order, mixed formats, mixed dimensions), with an optional
  audio track mixed in. Added after confirming no existing tool covered this -- the closest,
  `add-audio-to-video`, assumes a video already exists.
  - **Two real bugs found and fixed by testing with a real `ffmpeg` CLI before writing any
    production code**, not assumed to work:
    1. Mixed image formats (JPG + PNG) in the same concat-demuxer list fail outright ("No JPEG
       data found in image") -- fixed by normalizing every image to a uniform PNG in a separate
       pass before building the concat list.
    2. Naively combining `-t <duration>` (to cap output at the images' total time) with `apad`
       (to pad short audio with silence) either hung indefinitely on long audio (plain `apad`
       has no natural stopping point) or silently produced the wrong duration depending on
       exactly how the flags were combined.
  - **A third, more severe bug was found by this tool's own permanent test suite** (not manual
    testing, which happened not to exercise the exact failing combination): applying `-t` as an
    *output* option after all inputs -- syntactically valid, and the pattern used successfully
    elsewhere in this codebase -- silently produced the *wrong* duration (2.04s instead of the
    correct 4.04s for a 2-image, 2-second-each sequence) when combined with the concat
    demuxer's variable-framerate output. Exit code 0, no warning, just a wrong result. **Fixed**
    by applying `-t` as an *input* option on each source (the image sequence and, if present,
    the audio track) instead, combined with `apad=whole_dur=N` (an exact target duration
    specified directly in the filter, rather than indefinite padding relying on an external
    cut). Verified this holds in both directions (audio shorter than images, audio longer)
    with a real ffmpeg CLI, not assumed from the one case that happened to work before.
  - Extracted the concat-list-building logic into its own small function (`buildConcatList`,
    exported from `ffmpeg-processing.js`) specifically so it could be tested directly and its
    exact output run through a real `ffmpeg` CLI end-to-end, separate from the ffmpeg.wasm
    execution around it (which requires a real browser and can't run in this sandbox).
  - Added `tests/product/images-to-video.integration.mjs`: product registration, input
    validation, `buildConcatList()`'s exact output structure verified against a real ffmpeg CLI,
    and (where the CLI is available) a full end-to-end render including the dedicated
    short-audio/long-audio regression test for the bug this suite itself found.
  - **Honest disclosure**: this sandbox has no real browser, so `ffmpeg.wasm` itself (as opposed
    to the native `ffmpeg` CLI, which shares the same underlying engine and command syntax) was
    never executed directly here. The verification is strong (the exact production code's
    output ran through a real media engine end-to-end, not just inspected), but a live
    smoke test after deploying is still the final confirmation step, per this project's own
    stated principle that sandbox verification isn't the same as browser verification.
  - `npm run validate` passes all 31 suites (629 tools).

# 0.5.151

- Content-quality fix, found while auditing tool pages for "thin/near-duplicate content" (a
  documented contributing cause of Google Search Console's "Discovered/Crawled -- currently not
  indexed" status, alongside the missing-internal-links issue already fixed in 0.5.146): all 628
  tool pages shared the exact same 3 FAQ questions, with only the tool's own name substituted in.
  Confirmed directly, not assumed: compared two entirely unrelated tools (`xml-formatter`,
  `binary-to-ip-address`) and found the second question's *answer* was word-for-word identical
  between them.
  - **Fix**: added a 4th, category-specific FAQ question -- one thoughtfully written question per
    category, covering all 19 categories on the site (PDF tools ask about format/quality
    preservation, health calculators clarify results aren't medical advice, security tools address
    data safety, and so on). Not an attempt at genuinely unique per-tool questions for all 628
    tools (unrealistic to write with real care in one pass), but a meaningful step toward pages in
    different categories no longer reading as interchangeable boilerplate to a search engine (or a
    visitor navigating between tools).
  - Confirmed the JSON-LD `FAQPage` structured data picks up the new question automatically (4
    entries instead of 3), since it's built from the same `buildFaqItems()` function the visible
    HTML uses.
  - Added `tests/product/category-faq-diversity.integration.mjs`: verifies every one of the 19
    categories has its 4th question present (checked via one representative tool per category),
    confirms the question genuinely *differs* between two different categories (not just "a 4th
    question exists somewhere," which could pass even if the mechanism silently fell back to
    identical content again), and checks the JSON-LD reflects all 4 questions. Confirmed the test
    catches a real regression by deliberately breaking the category lookup, watching the test fail
    with the exact category and tool affected, then restoring and confirming it passes again.
  - `npm run validate` passes all 30 suites (628 tools).

# 0.5.150

- **Follow-up performance fix**: merged `main.css` and `product.css` into a single generated
  `site.css` at build time, eliminating a full extra render-blocking network round-trip on every
  page. Found via a live PageSpeed Insights re-test taken after 0.5.149's JS bundle-size fix
  (which brought mobile performance from 42 to 78): "Render-blocking requests -- Est savings of
  320ms" was the largest remaining finding, specifically these two separate stylesheet requests
  (`main.css` 160ms, `product.css` 480ms).
  - **The tradeoff was deliberately investigated, not assumed free**: checked `product.css`'s
    actual content first and found it contains styles for content visible immediately on tool
    pages (the title, icon, description), not just secondary/below-the-fold elements -- meaning
    simply deferring it (a common alternative fix) would have caused a visible flash of unstyled
    content, so full extraction-based critical-CSS was ruled out as unnecessarily risky for a
    relatively small gain. Merging into one file was chosen as the safer fix: confirmed the actual
    gzipped-size tradeoff directly (4.4 KiB main.css alone vs. 6.7 KiB merged) before proceeding --
    homepage/category pages (which don't strictly need `product.css`'s styles) now download ~2.3
    KiB more gzipped than before, while the ~628 tool pages (the large majority of the site, and
    which already loaded both files together anyway) save a full network round-trip outright.
  - Source files stay separate (`main.css` for site-wide base styles, `product.css` for
    tool-page-specific styles) for maintainability; `scripts/generate-product-pages.mjs` now
    concatenates them into `src/css/site.css` as a build step, and every page type (tool, category,
    roundup, homepage, and all 7 interactive tool pages) links that single file instead of two
    separate `<link>` tags.
  - Updated `tests/pages/github-pages.integration.mjs` (3 assertions that checked for `main.css`
    specifically in generated HTML) and rewrote
    `tests/product/css-hash-based-cache-busting.integration.mjs` to check for the merged `site.css`
    and explicitly assert no page retains a stale `main.css`/`product.css` reference. Verified the
    detection logic itself directly against simulated old-style HTML (confirming it would flag a
    regression) after a first attempt at a live "break it and watch it fail" test didn't produce a
    meaningful signal, since the test suite's own `runGenerator()` call regenerates every page from
    the current (already-correct) source before checking, making a manual edit to an already-built
    page an invalid way to simulate a real regression here.
  - Real end-to-end verification (real DOM/module execution, not just source inspection) was
    attempted via a temporarily-installed `jsdom`, but `jsdom` turned out to have insufficient ES
    module support for a real generated page to run correctly; verification instead confirmed the
    generated HTML structure and CSS-serving logic directly, which is what this change actually
    touches (this change doesn't alter `tool-page.js`'s JS-loading behavior at all, unlike
    0.5.149's fix, so the risk profile here is specifically about link-tag correctness, not
    module-loading correctness).
  - `npm run validate` passes all 29 suites (628 tools).

# 0.5.149

- **Major performance fix, found via a live PageSpeed Insights report**: every tool page loaded
  ~1.7 MB of combined JavaScript (all 628 tools' code across 123 definition files) just to render
  one tool. Confirmed as the direct cause of a 42/100 mobile performance score (vs. 98/100 desktop
  on the same page), with "Reduce unused JavaScript -- Est savings of 255 KiB" as a specific
  Lighthouse finding.
  - **Root cause**: `tool-page.js` statically imported `getToolDefinition` from the aggregated
    `tool-definitions.js`, which itself statically imports all 123 definition files regardless of
    which single tool the current page actually needs.
  - **Fix**: `generate-product-pages.mjs` now builds a tool-id -> single-definitions-file-path
    manifest at build time (by inspecting each file's real exports, not guessed from naming
    conventions -- export names vary across files with no consistent pattern). Each generated tool
    page embeds its own single resolved path as a `data-tool-definition-file` attribute.
    `tool-page.js` was restructured to dynamically `import()` only that one file at runtime,
    searching its exports for the matching tool id (rather than assuming a specific export name),
    instead of the static aggregated import -- moving `tool`'s lookup, and everything that depends
    on it, into an `async init()` since dynamic `import()` is always a Promise. Confirmed directly:
    `pdf-merge`'s own definitions file is 12 KB, versus the previous ~1.7 MB combined load.
  - **A real, previously-hidden bug found while doing this**: 20 tools (BMI, age, percentage, VAT,
    loan, compound interest, date difference, BMR/TDEE/ideal-weight/water-intake/body-surface-area,
    grade/GPA/average/weighted-average/attendance, percentage-change, ratio calculators) were
    defined *inline* directly inside `tool-definitions.js` itself, unreachable by this new
    per-file scheme. Extracted them into a new `src/product/definitions/basic-calculators.js` --
    and in doing so, exposed 4 real duplicate tool ids that
    `tests/product/tool-id-uniqueness.integration.mjs` could never have caught before (one side of
    each duplicate was inline in `tool-definitions.js`, not a real file the test scans):
    `percentage-calculator`, `discount-calculator`, `age-calculator`, and `bmi-calculator` each
    existed twice, once inline and once in a proper definitions file. Compared both
    implementations for each and kept the more complete one (the standalone files' versions each
    had a genuinely richer feature set -- e.g. `percentage-calculator`'s 3-mode calculator vs. a
    single-mode inline version, `age-calculator`'s optional reference-date and leap-year handling
    vs. today-only) -- removed the inline duplicates and their now-unused helper functions.
  - Added `tests/product/dynamic-tool-definition-loading.integration.mjs`: verifies every
    non-interactive tool page has a valid `data-tool-definition-file` pointing to a real file,
    that the dynamic-loading logic actually resolves the *correct* tool for all 621 non-interactive
    tools (not just that a path exists), that a typical page's definitions file is under 10% of
    the old combined size, and directly checks `tool-page.js`'s source no longer statically
    imports the aggregator. Confirmed this last check genuinely catches the exact original bug by
    deliberately reintroducing the static import, watching the test fail, then restoring and
    confirming it passes again.
  - Verified the dynamic-loading logic against real DOM/module execution as thoroughly as this
    environment allows: `jsdom` (temporarily installed, then removed) turned out to have
    insufficient ES module support to run a real generated page end-to-end, so verification
    instead directly exercised the actual loading logic against all 621 non-interactive tools'
    real generated HTML and real definitions files, confirming each resolves to the exact correct
    tool. The 7 interactive tools (their own hand-authored pages, using separate `*-app.js`
    scripts rather than `tool-page.js`) are unaffected by this change entirely, by construction.
  - `npm run validate` passes all 29 suites (628 tools).

# 0.5.148

- Repository housekeeping, requested directly: deleted all 95 non-`main` branches after confirming
  93 were already fully merged (deleting them is a no-op for the actual code, purely removes
  clutter) and reviewing the 2 that weren't (`agent/public-homepage-redesign`, a single obsolete
  homepage redesign commit; `improvements/vercel-backend`, 8 commits building a Vercel-specific
  serverless backend that directly conflicts with the site's current, deliberate Cloudflare/
  client-side-first architecture) -- both confirmed to represent abandoned architectural
  directions, not pending work, before deleting them too.
  - Rebuilt `docs/ROADMAP.md` from scratch as this project's single source of truth. The previous
    version was still marked as last-updated at version `0.5.40`, over 100 releases behind the
    actual codebase, and described an active-development plan that no longer matched reality in
    several places (e.g. still listing large chunks of "missing" tools that had since been built
    under different IDs than the old plan assumed).
  - Archived (not deleted) `docs/adr/`, `docs/AI_DEVELOPMENT_STANDARD.md`, and the `CORE-RUNTIME-*`
    docs to `docs/archive/` -- spot-checked one ADR (`ADR-017-plugin-runtime-capabilities.md`,
    describing a "capability registry," "revocable permission tokens," and a plugin negotiation
    system) and confirmed none of it exists anywhere in the actual codebase; this described a
    speculative extensibility architecture for a multi-contributor project that was never built and
    isn't wanted (this is explicitly a solo project, confirmed directly).
  - The new `ROADMAP.md` states verified-accurate current numbers (628 tools across 19 categories,
    7 interactive tools, 28 test suites -- each cross-checked directly against
    `listToolDefinitions()` and the actual test directory, not carried over from memory), documents
    the current Cloudflare/Worker infrastructure as it actually exists post-0.5.140's merge, and
    states 8 binding principles each tied to a specific real bug or decision already in
    `CHANGELOG.md` (client-side-first, no silent server calls, verify claims with real tests, every
    tool needs a self-catching regression test, cache-busting discipline, check the actual registry
    before assuming something's missing, sandbox verification isn't browser verification, and the
    solo-project constraint that makes the archived ADRs irrelevant).
  - Updated `docs/TOOL_CREATION_STANDARD.md`'s single stale reference to the now-archived
    `AI_DEVELOPMENT_STANDARD.md`, pointing it at the new `ROADMAP.md` instead.
  - `npm run validate` passes all 28 suites (628 tools) -- confirmed the docs reorganization
    doesn't affect anything test/build-related, since nothing in `tests/`/`scripts/` referenced any
    of the moved or deleted files.

# 0.5.147

- Fixed a real, live bug found via a browser console error report: the "People" detection mode of
  Background Remover/Replace Background never actually worked in any real browser, despite passing
  every verification done when it was built (SHA256 hash, ONNX structural validity, a real
  inference run).
  - **Root cause**: the ~176 MB `u2net_human_seg.onnx` model was sourced directly from GitHub's own
    Release URL (`github.com/danielgatis/rembg/releases/...`). That file was verified thoroughly at
    the time using curl and Python -- neither of which enforce CORS at all, since it's a
    browser-only restriction. That verification never actually caught that GitHub's release-assets
    CDN sends no `Access-Control-Allow-Origin` header, so a real browser blocked the cross-origin
    `fetch()` outright: `Access to fetch at 'https://github.com/...' from origin
    'https://adawaty.tools' has been blocked by CORS policy`.
  - **Fix**: switched to the identical file -- confirmed via the exact same SHA256 hash
    (`01eb6a29a5c4d8edb30b56adad9bb3a2a0535338e480724a213e0acfd2d1c73c`) appearing on the new host's
    own page -- re-hosted on Hugging Face at `huggingface.co/tomjackson2023/rembg`, whose CDN is
    already proven to support direct cross-origin browser fetches in production on this very site
    (`text-summarizer`'s much larger Qwen2.5 model is fetched the same way, successfully, in real
    browser use).
  - Updated `models/README.md` and `tests/product/background-removal-model-modes.integration.mjs`
    to document the bug and check the new URL.
  - **Honest disclosure**: this sandbox has no network access to `huggingface.co` to re-verify the
    CORS response header directly the way GitHub's failure was confirmed (via a live user-reported
    browser error, not a tool available here) -- this fix is well-evidenced (identical file hash,
    a CDN already proven to work for a much larger file on this same site) but still needs a real
    browser smoke test of "People" mode after deploying before being fully trusted.
  - `npm run validate` passes all 28 suites (628 tools).

# 0.5.146

- **Major SEO fix, found via a Google Search Console screenshot showing 342 pages "Discovered -
  currently not indexed" (a rising trend)**: investigated and found that every browse/category
  page on this entire site rendered its tool list purely client-side via `catalogue-page.js`,
  meaning the raw HTML search engines see (before any JavaScript execution) contained zero real
  links to any tool page -- discovery relied entirely on `sitemap.xml` with no internal-linking
  "vote" behind it, a documented common cause of this exact indexing status.
  - Added a real, genuinely visible (not hidden via CSS) list of every tool in scope to each
    category page and the all-tools page, generated statically at build time. Deliberately kept
    visible rather than hidden, both because it has real standalone value to a visitor wanting a
    scannable full list, and because hidden links that differ from what users see risk being read
    as manipulative by search engines -- the safe, legitimate version of this fix is a real,
    visible link list, not a hidden one.
  - Added `tests/product/seo-static-tool-links.integration.mjs`: verifies every tool has a static
    link on both its own category page and the all-tools page, and directly checks the CSS rule to
    confirm the section is never hidden via `display:none`/`visibility:hidden`. Confirmed this
    catches the single most damaging possible mistake (silently hiding the fix) by deliberately
    adding `display:none`, watching the test fail, then restoring and confirming it passes again.
- **A second, wide-reaching cache-busting gap found while investigating the same issue**:
  `main.css` and `product.css` were loaded on literally every page on the site (all tool pages,
  category pages, roundup pages, the homepage, and all 8 hand-authored interactive tool pages)
  with no version string at all -- the exact same "fix committed but never actually served" bug
  class already hit and fixed once for JS files (0.5.141), now found affecting CSS site-wide.
  Fixed with a real SHA-256 content hash (`cssVersion`) applied consistently everywhere. Added
  `tests/product/css-hash-based-cache-busting.integration.mjs` verifying determinism,
  content-sensitivity, and presence across every page type.
- **A real duplicate tool caught and resolved while updating the priority-ordering list**: found
  that a new `aes-encryption` tool built earlier in this session duplicated an already-existing,
  already-registered `aes-encryption-tool` (from `security-encoding-extra-tools.js`, a 10-tool
  security file apparently built in an earlier, since-compacted part of this session and not
  previously known about). Compared both implementations directly: the pre-existing one is more
  thoroughly verified (its own code comments describe cross-checking the raw AES-256-GCM primitive
  against Python's independent `cryptography` library byte-for-byte, beyond just a round-trip
  check), so deleted the newer duplicate (`aes-encryption`, its tests, and its generated page)
  and kept the pre-existing one, fixing the dangling priority-group reference to match.
  - This file's other 9 tools (`hmac-generator`, `base32-encoder-decoder`, `crc32-calculator`,
    `otp-generator`, `pin-generator`, `bcrypt-generator`, `pbkdf2-generator`, `rsa-key-generator`,
    `aes-key-generator`) were confirmed already registered and working -- meaning a meaningful
    chunk of the "missing Security & Encoding tools" gap analyzed earlier this session was already
    closed by prior work.
  - This file had zero dedicated test coverage before now despite containing real cryptographic
    logic. Added `tests/product/security-encoding-extra-tools.integration.mjs`: product
    registration for all 10 tools, Base32 verified against the official RFC 4648 test vectors,
    AES-256-GCM round-trip/wrong-password-rejection/per-call-randomization, and HMAC-SHA256
    verified against the official RFC 4231 test case 1 vector. Found and fixed a typo in the
    test's own expected HMAC value during this work (missing a trailing character), confirmed via
    independent cross-check against Python's `hmac`/`hashlib` -- the same "my own test data had the
    typo, not the code" pattern already seen once this session with an MD5 test vector.
  - `npm run validate` passes all 28 suites (628 tools).

# 0.5.145

- Wired up `text-summarizer`'s opt-in "advanced (cloud)" mode: the Adawaty Cloud Worker's
  `/api/summarize` endpoint has existed for a while (it was built alongside `/api/currency-rates`
  when the two backends were merged), but no UI ever called it. This completes that, and gives the
  ~15-18% of visitors without WebGPU support -- who previously hit a dead end with no path forward
  at all -- a real, explicitly-chosen fallback instead.
  - Added `text-summarizer/cloud-engine.js`: calls the same-origin `/api/summarize` route (no
    cross-origin question at all, same as `currency-converter`'s design).
  - **Never a silent default, by design and verified, not just documented**: "Local" stays
    pre-selected in the mode picker; switching to "Cloud" triggers an explicit confirmation dialog
    naming Cloudflare Workers AI by name and stating plainly that the typed text will be sent
    there, before the first cloud request is ever made. The "your browser doesn't support this"
    dead-end notice was replaced with a real fallback: its own button leads to cloud mode, with
    the disclosure already present in that button's own surrounding copy (so it isn't re-prompted
    redundantly on top of that).
  - **A real coverage gap in an existing test caught and fixed while doing this**: extended
    `tests/product/internal-import-cache-busting.integration.mjs` (which only covered the
    background-removal AI chain) to also cover the WebLLM chain
    (text-summarizer/grammar-checker/webllm-shared.js) -- and it immediately caught two real,
    unversioned internal imports (`webllm-shared.js` from both tools' engines, and the new
    `cloud-engine.js` import) that would have silently reintroduced the exact "fix committed but
    never actually served" class of bug already hit once with currency-converter.
  - Updated an existing test's regex (`tests/product/grammar-checker.integration.mjs`) to accept
    an optional cache-busting query string on the shared-engine import, rather than requiring the
    exact unversioned form that was the bug being fixed.
  - Updated the FAQ (both the visible HTML and its JSON-LD counterpart) to accurately describe the
    new two-mode reality, rather than leaving a now-inaccurate "no, never sent to a server" claim
    in place.
  - Added `tests/product/text-summarizer-cloud-mode.integration.mjs`: verifies
    `summarizeViaCloud()`'s error handling via mocked `fetch` (success, server error, malformed
    200 response, network failure), confirms it calls the same-origin route, and -- the most
    important check -- confirms Local is the pre-selected default and switching to Cloud requires
    the confirmation dialog. Confirmed this last check genuinely catches a regression by
    deliberately making Cloud the default, watching the test fail, then restoring it and
    confirming it passes again.
  - `npm run validate` passes all 26 suites (629 tools).

# 0.5.144

- Added `aes-encryption` (form-based tool, `security-network` category): AES-256-GCM encrypt/decrypt
  with a password, entirely client-side via the Web Crypto API. Added after competitor research
  (kordu.tools, geekformat.com, anycript.com, devglan.com, and others) confirmed genuine demand for
  an AES tool specifically, following up on the same research that identified `hash-generator`
  (already existing and verified this session -- see below) as high-demand.
  - **Verified the already-existing `hash-generator` tool while researching this**, rather than
    assuming a gap that wasn't real: it was already built, registered, and follows the exact
    unified "one tool, algorithm dropdown" pattern the competitor research recommended (MD5/SHA-1/
    SHA-256/SHA-384/SHA-512 in one tool, not five separate ones). Verified its from-scratch MD5
    implementation (Web Crypto has no native MD5 support) directly against all 7 official RFC 1321
    test vectors -- 6 passed immediately; the 7th ("abc") initially looked like a failure, but
    turned out to be a typo in the test's own expected value, confirmed by cross-checking against
    Python's hashlib as independent ground truth, not a bug in the tool.
  - **Design choices for the new tool, each deliberate and matching every competitor researched**:
    AES-256-GCM (authenticated encryption, detects tampering) rather than AES-ECB (leaks plaintext
    patterns) or plain CBC (no integrity check); PBKDF2 with 200,000 iterations (OWASP's current
    minimum for PBKDF2-HMAC-SHA256) rather than using the password directly as a key; a
    self-contained "random salt + random IV + ciphertext, all Base64-encoded together" output
    format (matching kordu.tools/geekformat.com specifically), so a user only needs to remember
    their password, not separately track a salt/IV between encrypting and decrypting.
  - **Verified real cryptographic correctness, not just that functions run without throwing**:
    round-trip encrypt→decrypt returns the exact original text including Arabic script and emoji
    (UTF-8 correctness); decrypting with the wrong password fails cleanly via GCM's built-in
    authentication tag rather than silently returning garbled plaintext; encrypting the identical
    text with the identical password twice produces *different* ciphertext each time (confirms
    salt/IV are genuinely randomized per call -- a reused IV under GCM would be a severe, silent
    security flaw, not a cosmetic one); malformed/non-Base64 decrypt input fails with a specific,
    identifiable error; an empty string round-trips correctly; key derivation is deterministic for
    a given password+salt (verified indirectly via a fixed-IV encryption comparison, since the
    derived key is intentionally created non-extractable -- a correct security choice in the tool
    itself that the test respects rather than works around).
  - Added `tests/product/aes-encryption.integration.mjs` covering all of the above. Confirmed the
    wrong-password-rejection test genuinely catches a regression by deliberately breaking it
    (silently returning a placeholder string instead of throwing), watching the test fail, then
    restoring the fix and confirming it passes again.
  - Added a new `security-network` priority group (`hash-generator`, `password-generator`,
    `aes-encryption`, `jwt-inspector`, `pbkdf2-generator`) to the catalogue's sort ordering --
    this category had no priority group at all before this, so its tools were falling back to
    alphabetical ordering entirely.
  - `npm run validate` passes all 25 suites (629 tools).

# 0.5.143

- **Critical, urgent fix**: `wrangler.jsonc`'s `account_id` was wrong, and had been silently
  failing every single deploy since it was added (0.5.140) -- confirmed directly from Cloudflare's
  own build log, shared by the user, showing `[ERROR] The account_id in your wrangler.jsonc file
  must match the account_id for this account`. The site kept serving its last successfully-
  deployed version throughout this window (Cloudflare Workers Builds does not take a live site
  down when a new deploy fails), but no code change during that entire window -- including the
  currency-converter same-origin fix, the systemic cache-busting fix, and the new grammar-checker
  tool -- ever actually reached the live site. Confirmed the failure was specifically caused by
  this wrong value, not a transient issue, by checking the exact account ID Cloudflare's error
  message itself provided.
  - Fixed `account_id` to the value confirmed directly from Cloudflare's own error message, and
    documented the failure mode directly in `wrangler.jsonc` itself (not just in this changelog)
    so this exact mistake is harder to silently repeat.
  - **A real test regression found and fixed while verifying this**: the documentation comment
    added to `wrangler.jsonc` uses genuine JSONC comments (`//`), which broke
    `worker-entry.integration.mjs`'s existing `JSON.parse()` call outright (plain `JSON.parse`
    doesn't accept comments at all). Rather than stripping the comment to keep using the wrong
    tool, added `jsonc-parser` (Cloudflare's own Wrangler uses genuine JSONC parsing for this
    exact file) as a real project dependency and switched the test to use it -- the test should
    parse this file the same way Wrangler actually does, not a stricter subset that happens to
    reject legitimate content.
  - `npm run validate` passes all 24 suites (628 tools).

# 0.5.142

- Added `grammar-checker` (interactive workspace tool, `text` category): AI-powered grammar and
  spelling correction, running entirely client-side via WebLLM -- the second high-search-volume
  tool from the earlier competitor research alongside `currency-converter` (Grammarly,
  LanguageTool, QuillBot-class demand).
  - **Refactored the shared engine loader out of text-summarizer** into a new
    `src/product/webllm-shared.js`, rather than duplicating the ~30 lines of model-loading logic a
    second time: both tools now call the same `getSharedEngine()`, so a visitor who uses both AI
    text tools in one visit downloads and GPU-compiles the ~944 MB Qwen2.5-0.5B-Instruct model only
    once, not twice. Verified the refactor didn't change `text-summarizer`'s behavior by re-running
    the full validation suite immediately after, before adding anything new on top of it.
  - Deliberately scoped as *corrected-text-only output* (no explanation of what changed, no diff)
    -- asking a 0.5B model to reliably produce both a correction and a structured explanation of
    its own reasoning is a second thing it could get wrong for marginal benefit over the user
    visually comparing the corrected text against what they typed, the same "stay a genuine
    single-purpose tool" reasoning already applied to `text-summarizer`'s fixed system prompt.
  - Added `tests/product/grammar-checker.integration.mjs`: product registration, page structure
    (including FAQ/schema), and -- the most important check here -- confirms directly from source
    that both `grammar-checker` and the refactored `text-summarizer` actually import and call the
    shared engine loader, so the "avoid downloading the model twice" architecture can't silently
    regress into two independent copies again.
  - Added to the `text` category's priority ordering (front of the list, alongside
    `text-summarizer`), matching the same competitor research that identified it as high-demand in
    the first place.
  - `npm run validate` passes all 24 suites (628 tools).

# 0.5.141

- **Fixed the actual root cause behind the live currency-converter bug report**, and a
  significantly wider-reaching issue than that one tool: found via the browser console showing
  the tool's JavaScript still calling the deleted `adawaty-workers.*.workers.dev` domain, days
  after that code was fixed and deployed.
  - **Root cause**: this site's cache-busting scheme (`?v=...` query strings on `tool-page.js`,
    `catalogue-page.js`, `roundup-page.js`, and `home.js`) used hand-maintained constants (e.g.
    `const assetVersion = 's7b46'`) that had to be manually bumped after *any* change to
    `tool-definitions.js` or anything it pulls in (all 121+ files under `src/product/definitions/`)
    for that change to actually reach visitors. Confirmed directly via `git log` that this exact
    string was unchanged across many prior commits that DID touch tool logic -- meaning this
    project has very likely been shipping code fixes that silently failed to reach the live site
    for some time, not just the one currency-converter fix that happened to get caught.
  - **Fix**: replaced every hand-maintained version constant with a real SHA-256 content hash of
    the actual files that affect each page type -- any genuine change to any of those files now
    changes the hash automatically; an unrelated change changes nothing (avoiding needless cache
    invalidation for pages that didn't actually change). Applied to `tool-page.js`'s,
    `catalogue-page.js`'s, and `roundup-page.js`'s versions (computed in
    `scripts/generate-product-pages.mjs`) and to `index.html`'s hand-authored `home.js` reference
    (a separate, non-generated file with the exact same problem, caught while investigating this).
  - **A real ordering bug found and fixed during development, not shipped**: the first
    implementation hashed `home.js`'s content *before* substituting its own `usage-tracking.js`
    version reference into it, rather than after -- producing a different, unstable hash on every
    single run even with zero real changes, since each run's hash depended on the *previous* run's
    already-substituted string. Caught this directly by running the generator twice back-to-back
    and comparing output before considering the fix done, not by inspecting the code alone.
  - Updated the 4 stale `?v=s7b\d+` pattern assertions in
    `tests/pages/github-pages.integration.mjs` (which were checking for the *literal old scheme*,
    not the general presence of a version string) to match the new hash format.
  - Added `tests/product/hash-based-cache-busting.integration.mjs`: runs the actual generator
    script twice consecutively and confirms identical output (determinism -- a regression here
    would needlessly invalidate every visitor's cache on every deploy), then makes a real,
    temporary content change to a tool definition file and confirms the hash changes in response
    (content-sensitivity -- a regression here would silently resurrect the exact bug this
    mechanism was built to prevent), restoring the original file afterward regardless of pass/fail.
  - `npm run validate` passes all 23 suites (627 tools).

# 0.5.140

- **Major architectural change, the highest-stakes change in this project's history**: merged the
  separate `adawaty-workers` Cloudflare project (the currency-rates/summarization API backend)
  into the main site's own Cloudflare project. Previously two separate Cloudflare projects with
  two separate deploy pipelines; now one project, one deploy pipeline, one URL family
  (`adawaty.tools`). Prompted by the user deleting the separate `adawaty-workers` project after
  confusion between it and the main site's own `*.workers.dev` fallback domain, and asking for the
  API logic to live inside the main site's project instead.
  - **Why this is the highest-stakes change so far**: every previous change in this project could,
    at worst, break one tool. This change edits the Worker script for the *same Cloudflare
    project that serves the entire live site* -- a mistake here could in principle break every
    page on adawaty.tools, not just one feature.
  - **The safety design, verified rather than just asserted**: added `wrangler.jsonc` at the repo
    root with `assets.run_worker_first: ["/api/*"]`, which restricts the new `worker-entry.js`
    Worker script to only run at all for `/api/*` requests -- every other request (every tool,
    every page, every asset) is served directly from static assets and never executes this file's
    code, by construction. A second, independent guard inside the code itself
    (`if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(request)`) backs this up in case
    the config is ever changed by mistake. All `/api/*` logic is wrapped in one top-level
    try/catch, so an unexpected error can only ever produce a JSON error response, never an
    unhandled exception.
  - **A real bug found and fixed before shipping**: the original standalone Worker's origin check
    rejected any request with a missing `Origin` header as `origin_not_allowed`. That check made
    sense when the API was genuinely cross-origin (a separate `*.workers.dev` domain called from
    `adawaty.tools`), but now that the logic is same-origin, browsers don't always send an
    `Origin` header for a plain same-origin GET request -- the old check would have rejected
    completely legitimate same-origin requests with a 403. Fixed: a *missing* Origin is now
    treated as the expected same-origin case; only a *present* Origin that isn't in the allowlist
    is rejected (verified this distinction directly with mocked requests, not just reasoned about).
  - `currency-converter-tool.js` now calls a same-origin relative path (`/api/currency-rates`)
    instead of a cross-origin `*.workers.dev` URL -- eliminating the CORS question this project
    had been navigating around entirely, rather than routing around it with a proxy.
  - Deleted the now-unused `cloudflare-worker/` directory (the standalone project's source, no
    longer deployed anywhere) to remove the exact kind of two-similar-things confusion that led to
    this change in the first place.
  - Added `tests/product/worker-entry.integration.mjs`: verifies `wrangler.jsonc`'s
    `run_worker_first` scoping directly, and exercises the actual runtime routing/error-handling
    logic via mocked `env.ASSETS`/`env.AI` objects (a normal page request never touches the API
    logic; an internal API error produces clean JSON and never falls through to serving an asset;
    the origin-check fix; a genuine cross-origin request is still correctly rejected; an unknown
    `/api/*` path returns a clean 404; a thrown AI error is caught gracefully). Confirmed the
    single most critical assertion (`run_worker_first` scoping) genuinely catches a regression by
    deliberately weakening it to `true`, watching the test fail, then restoring it and confirming
    it passes again.
  - **Honest disclosure**: like every other Cloudflare-Worker-dependent piece of this project,
    this has been verified as thoroughly as this environment allows (real request/response
    objects, real routing logic, mocked Cloudflare-specific bindings) but has NOT been exercised
    against a real Cloudflare deployment, since no real Cloudflare environment is available here.
    This specific change needs careful, staged verification after deploying: confirm the site's
    normal pages still load correctly first, before testing `/api/currency-rates`.
  - `npm run validate` passes all 22 suites (627 tools).

# 0.5.139

- Fixed a real, live-blocking mismatch: the currency-converter tool called
  `adawaty-cloud-worker.abdelazizmaysara4.workers.dev` (the name in `wrangler.jsonc` at the time),
  but the user actually deployed the Worker through Cloudflare's dashboard "Import a repository"
  flow under the project name `adawaty-workers` -- a different subdomain entirely. Confirmed
  directly from the user's screenshot of the deployed project settings rather than assumed.
  Updated `CLOUD_WORKER_URL` to the real deployed URL, and renamed `wrangler.jsonc`'s and
  `package.json`'s `name` fields to match (`adawaty-workers`) so a future manual `wrangler deploy`
  can't accidentally create a second, differently-named Worker instead of updating the one already
  live.
  - `npm run validate` passes all 21 suites (627 tools).

# 0.5.138

- Completed and shipped `currency-converter`: found already partially built in the repo (a
  registered tool file existed, but wasn't wired into `tool-definitions.js` and had no generated
  page -- likely left mid-work from an earlier session). Added after researching genuinely
  high-search-volume tool categories missing from this site (alongside XE, OANDA, and dozens of
  competitor "currency converter" tools).
  - **A real, unresolved data-source question investigated before shipping**: the existing draft
    called `open.er-api.com` (ExchangeRate-API's free, no-key, running-since-2010 public endpoint)
    directly from the browser. Independent sources disagreed on whether that endpoint sends CORS
    headers at all -- most described it as browser-friendly, but one source that actively
    monitors it live specifically reported "CORS: Disabled". This couldn't be resolved directly in
    this environment (no real browser to test in, and the sandbox's own network egress allowlist
    blocks the domain outright), so rather than gambling on which source was right -- the same
    kind of untested assumption that caused three separate real bugs with the AI background-
    removal pipeline earlier in this project -- the fetch was moved server-to-server, where CORS
    doesn't apply at all.
  - **Fix**: added a `GET /api/currency-rates` endpoint to the existing Adawaty Cloud Worker
    (renamed from `adawaty-ai-worker` to `adawaty-cloud-worker`, since it's no longer AI-only),
    which proxies `open.er-api.com` server-to-server and caches the result at Cloudflare's edge
    for 1 hour (matching the upstream's own roughly-daily update cadence). The Worker whitelists
    the exact same 16 currency codes the tool itself offers -- not an open proxy for arbitrary
    upstream requests. `currency-converter-tool.js` now calls this same-origin Worker endpoint
    instead of the upstream directly.
  - Verified the pure conversion math (`convertAmount()`) directly with realistic exchange rates:
    same-to-same currency, direct-to-USD, USD-to-direct, and a non-USD-to-non-USD conversion
    correctly routed through USD as the intermediate, plus an unsupported-code case returning
    `null` rather than a silently wrong number.
  - Added `tests/product/currency-converter.integration.mjs`: product registration, the conversion
    math (verified via a data-URL re-import of the source, since `convertAmount` isn't part of the
    file's normal exports), and a consistency check that the Worker's currency whitelist exactly
    matches the tool's own currency list, so the two can't silently drift apart. Confirmed the
    whitelist-consistency check genuinely catches drift by deliberately removing one currency code
    from the Worker's whitelist, watching the test fail with the exact missing code in the diff,
    then restoring it and confirming it passes again.
  - **Honest disclosure**: like the AI-Worker-dependent parts of `text-summarizer`, this tool's
    live network path (the actual Worker call, not the pure math) has not been exercised
    end-to-end against a real deployed Worker, since the Worker isn't deployed in this environment.
    Deploying `cloudflare-worker/` (see its own `README.md`) is required before this tool works on
    the live site.
  - `npm run validate` passes all 21 suites (627 tools).

# 0.5.137

- Site-wide sort ordering: researched real competitor priority ordering rather than relying on
  assumption alone, in direct response to a request to make the most-searched-for tools appear
  first within each category (the existing default, alphabetical for anything outside the
  priority list, was correctly flagged as the visible symptom).
  - Searched multiple independent, unrelated competitor sites across PDF, image, and developer-tool
    categories (Erase.bg, TinyWow, Slazzer, ShortPixel, ImgCruncher, imagy.app, iLovePDF, Smallpdf,
    and a dozen+ developer-tool hubs) specifically for what each one features as its own "Popular"
    or most-prominent tools -- not a single source's opinion, a genuine cross-competitor pattern
    check.
  - **Found and fixed a real, direct gap**: `background-remover` (and the newer `replace-background`)
    were entirely absent from the image category's priority list, despite "Remove background"
    appearing consistently among the top few featured tools across nearly every competitor
    researched -- and despite being a tool this project itself built and spent significant effort
    getting right. Added both to the front of the image priority group.
  - **Found and fixed a second, unrelated real bug while touching this file**: `text-summarizer`
    had been deliberately left out of the text category's priority list months earlier, with a
    comment explaining it "doesn't exist as a real registered tool id" -- true at the time that
    comment was written, but no longer true since `text-summarizer` was built and shipped later in
    this project's history. Added it back to the front of the text priority group and corrected
    the stale comment.
  - Confirmed the developer-tools priority group (`json-formatter`, `uuid-generator`,
    `base64-encoder-decoder`, `regex-tester`, `url-encoder-decoder`, `jwt-decoder`, ...) already
    matches the competitor-research pattern closely, so it was left unchanged.
  - **Also fixed, found only via the test suite catching it**: rewording one of these two comments
    with the tool id in single quotes (e.g. `'grammar-checker'`) triggered a false-positive
    failure in `tests/product/subcategories.integration.mjs`, which scans this file's *entire
    source text* (comments included) for anything quoted, to catch stale/typo'd tool-id references
    in the actual priority list. Reworded the comment to avoid quoting the id at all, rather than
    weakening the test's regex -- the test's behavior here is correct and valuable (it's exactly
    what caught the real `text-summarizer` staleness above); the comment's phrasing was the actual
    problem.
  - `npm run validate` passes all 20 suites (626 tools).

# 0.5.136

- Fixed a real, site-wide gap found via a direct user report: the favicon was missing entirely on
  every interactive tool page. Checked comprehensively rather than trusting the report at face
  value -- found two distinct, related issues.
  - **Issue 1**: all 6 manually-authored interactive tool pages (`background-remover`, `mic-test`,
    `photo-editor`, `replace-background`, `text-summarizer`, `website-builder`) had zero favicon
    reference at all -- the exact same class of gap already hit once with FAQ coverage (0.5.124)
    and once with AdSense script coverage (0.5.125): these pages bypass the generator template
    entirely by design, so they never got the favicon link "for free" the way generator-produced
    pages do. Confirmed by diffing the full list of tool directories against pages that actually
    reference `favicon` at all -- exactly these 6 and no others.
  - **Issue 2**: the site never had a `favicon.ico` file at all, only `favicon.svg` -- a live
    browser console (from earlier testing on the same tool) had already separately shown a 404 for
    `/favicon.ico` specifically, since some browsers/contexts request that path as a fallback
    regardless of an explicit `<link rel="icon">` pointing elsewhere.
  - **Fix**: generated a real, valid `favicon.ico` from the existing SVG source (verified the
    resulting file has a correct ICO header and a genuinely loadable embedded image, not just that
    a file with that name exists), and added both `<link rel="icon" ... type="image/svg+xml">`
    (the modern format, already used elsewhere) and `<link rel="shortcut icon" href="...favicon.ico">`
    (the classic fallback) to all 6 interactive tool pages, the homepage, and all 3 of the
    generator's page templates (tool/category/roundup) so every future generator-produced page
    gets both automatically.
  - Added a permanent, comprehensive regression test (`tests/product/favicon-coverage.integration.mjs`)
    that walks every one of the 657 pages on disk (not a sample) checking both favicon links are
    present, validates `favicon.ico`'s own file structure directly (ICO header fields, not just
    "a file exists"), and confirms the generator template itself references both -- so this can't
    silently regress for a future page the way it did for these 6. Confirmed the test genuinely
    catches a regression by deliberately breaking one page's favicon links, watching the test fail
    with the exact file path, then restoring it and confirming it passes again.
  - `npm run validate` passes all 20 suites (626 tools).

# 0.5.135

- Background Remover / Replace Background: added an explicit "General"/"People" detection-mode
  choice, in direct response to a real quality issue found via user testing on the live site: the
  general-purpose `u2netp` model struggled to fully separate a person from a visually busy,
  multi-colored background (a painted wall mural in the actual reported photo) -- it appeared to
  only remove "the last color" rather than the whole background.
  - **Diagnosed correctly before building anything**: this was never a bug in the fixed pipeline
    (0.5.131-0.5.134) -- it's a genuine model-quality limitation of the small, general-purpose
    model on a specific kind of challenging input. Researched a purpose-built alternative,
    `u2net_human_seg.onnx` (same U^2-Net architecture as `u2netp`, different weights, trained on
    the Supervisely Person Dataset specifically for human segmentation), Apache-2.0, from the same
    verified GitHub Release source as `u2netp.onnx`.
  - **Verified before shipping, not assumed**: real ONNX inference on a synthetic test image
    specifically designed to reproduce the reported failure mode (a skin-tone "person" shape
    centered over two *differently*-colored background regions, mimicking the multi-colored
    mural) -- the human-seg model correctly distinguished the subject from *both* background
    colors (mask value `0.87` at the subject, `0.0` at both background corners), confirming it
    genuinely solves the reported problem before any UI was built around it.
  - **A real constraint the previous model didn't have**: at ~176 MB, this file cannot be vendored
    same-origin like `u2netp.onnx` (~4.6 MB) was -- GitHub rejects repository files over 100 MB,
    and Cloudflare Workers' static-asset limit is 25 MB per file. Loaded from the GitHub Release
    URL directly at runtime instead, via `rembg-web`'s `u2net_custom` session type (which accepts
    an arbitrary external `modelPath`) -- the same "public, non-personal model weights fetched
    once from a CDN and cached client-side" reasoning already used for `text-summarizer`'s Qwen2.5
    model; the photo being processed still never leaves the browser.
  - **Deliberately never the silent default**: "General" stays pre-selected in both tools'
    interfaces; "People" is an explicit, user-chosen option with the ~176 MB download size and
    slower processing (confirmed ~2.5x slower per `rembg-web`'s own published benchmarks)
    genuinely disclosed in the UI, not hidden behind a toggle with no context.
  - Sessions are cached per model mode (not a single shared cache), so switching between General
    and People mid-visit doesn't discard whichever model was already loaded.
  - `replace-background`'s engine threads the same mode selection straight through to
    `background-remover`'s engine rather than duplicating any model-selection logic.
  - Added `tests/product/background-removal-model-modes.integration.mjs`: confirms the engine
    genuinely branches on `modelMode`, sessions are cached per mode, both tool pages offer the
    choice with "General" pre-selected and the download-size tradeoff genuinely disclosed, and
    `replace-background` threads the selection through rather than dropping it. Confirmed the test
    catches a real regression by deliberately removing the parameter threading, watching the test
    fail, then restoring it and confirming it passes again.
  - `npm run validate` passes all 19 suites (626 tools).

# 0.5.134

- Fixed the third real bug in the same `wasmPaths` configuration line, found via a third live
  browser error report: `Failed to resolve module specifier 'ort-wasm-simd-threaded.mjs'`.
  - **This was a genuinely different bug from the previous two fixes (0.5.132), not a leftover of
    them**: per the ES module specification, a specifier must start with `/`, `./`, or `../` to be
    treated as a relative/absolute path -- anything else (e.g. a bare filename like
    `'ort-wasm-simd-threaded.mjs'`, correct about *directory depth* but with no leading path
    prefix at all) is a *bare specifier*, which requires an import map and cannot resolve
    otherwise. This is the exact same rule already hit once before with the plain `'onnxruntime-web'`
    import (0.5.131) -- the previous fix correctly figured out *where* the file lived, but still
    wrote the value in a syntactically invalid form.
  - **Fix**: switched `wasmPaths.mjs`/`wasmPaths.wasm` to absolute, root-relative URLs
    (`/src/vendor/onnxruntime-web/...`) instead of trying to get a relative path exactly right
    again. This removes the entire "relative to what?" question that caused three wrong guesses in
    a row (relative to the page, relative to `engine.js`, then a bare filename with no prefix at
    all): an absolute path resolves identically from the site root regardless of which module or
    directory depth is doing the resolving.
  - Updated `tests/product/onnxruntime-importmap.integration.mjs`'s `wasmPaths` check accordingly:
    the old assertion required a bare filename with no `/` at all, which would have *rejected* the
    correct absolute-path fix -- replaced it with a check that the value starts with `/`, `./`, or
    `../` (the actual ES module validity rule) rather than a specific directory-depth assumption
    that had already been wrong twice. Confirmed the test genuinely catches the exact bug just
    hit by reverting to the bare-filename value, watching the test fail, then restoring the fix
    and confirming it passes again.
  - Bumped the cache-busting version markers across the entire dependent chain again
    (`?v=br2`→`?v=br3`, `?v=rb2`→`?v=rb3`) in both `background-remover` and `replace-background`
    (which depends on the same underlying engine file), consistent with 0.5.133's fix for the
    stale-CDN-cache issue -- this file changed again, so its cache-busting marker needed to change
    again too.
  - `npm run validate` passes all 18 suites (626 tools).

# 0.5.133

- Fixed a real, confusing issue reported directly by a live user: after fixing the `wasmPaths`
  configuration bug (0.5.132), the AI Background Remover *still* appeared broken in a fresh
  Incognito browser tab -- the exact same error as before the fix.
  - **Root cause**: only the outer `background-remover-app.js`/`replace-background-app.js`
    `<script>` tags had a `?v=...` cache-busting query string; every *internal* static import
    underneath them (`background-remover/engine.js`, `replace-background/engine.js`,
    `background-compositing.js`) had none at all -- the exact file the `wasmPaths` fix lived in
    was one of them. Incognito mode clears local browser cache, but not Cloudflare's own CDN edge
    cache, so a fresh Incognito tab could still receive a stale cached copy of `engine.js` served
    under its never-changing URL, even after the fix was live in the deployed source.
  - **Fix**: added a `?v=...` query string to every same-project internal import in the chain, not
    just the top-level script tags -- confirmed the complete chain by tracing every static import
    from both app entry points down through `background-compositing.js`, and bumped the page-level
    `?v=br1`/`?v=rb1` markers to `?v=br2`/`?v=rb2` to match.
  - Added a permanent regression test (`tests/product/internal-import-cache-busting.integration.mjs`)
    that scans every file in this specific chain and asserts every same-project relative import
    carries a version query string -- so a future edit to any of these files can't ship without
    bumping its own import's version, silently reintroducing this exact "fix committed but never
    actually served" confusion. Confirmed the test genuinely catches this by deliberately removing
    one version string, watching the test fail with a clear message, then restoring it and
    confirming it passes again.
  - `npm run validate` passes all 18 suites (626 tools).

# 0.5.132

- Fixed the actual failure the AI Background Remover hit after 0.5.131's import-map fix: the
  browser console (reported directly by the user, not guessed) showed a 404 for
  `https://adawaty.tools/src/src/vendor/onnxruntime-web/ort-wasm-simd-threaded.jsep.mjs` --
  two distinct, real bugs in the same `wasmPaths` configuration line.
  - **Bug 1, a doubled `/src/src/` path**: `wasmPaths` was set to `'../../src/vendor/onnxruntime-web/'`,
    assuming it would be resolved relative to the page (`tools/background-remover/index.html`).
    Wrong. Traced `onnxruntime-web`'s own minified source directly to find where this value
    actually gets consumed: a dynamic `import()` call that executes **inside `ort.min.mjs` itself**
    (`src/vendor/onnxruntime-web/ort.min.mjs`) -- per ES modules' standard resolve-relative-to-the-
    executing-module rule, not relative to the page, and (a second wrong guess along the way) not
    relative to whichever file happened to import `ort.min.mjs` either. Since every vendored
    `onnxruntime-web` file sits in the exact same directory as `ort.min.mjs`, the correct value
    turned out to be the bare filename with **no path segments at all**.
  - **Bug 2, the wrong file entirely**: even with the path fixed, passing `wasmPaths` as a plain
    string prefix (rather than an explicit object) still let the library fall back to its own
    hardcoded default filename, `"ort-wasm-simd-threaded.jsep.mjs"` -- the WebGPU/JSEP variant,
    which was never vendored on this site (deliberately, to keep the same-origin bundle small --
    see 0.5.119's original reasoning). Fixed by passing `wasmPaths` as an explicit
    `{ mjs, wasm }` object naming the exact two files that were actually vendored (the plain,
    non-jsep variant), bypassing the library's internal default-filename fallback entirely.
  - Extended `tests/product/onnxruntime-importmap.integration.mjs` to check `wasmPaths` directly
    from source: confirmed it's an explicit object (not a bare string), confirmed both filenames
    contain no path separators, and confirmed both resolve to real files actually present in
    `src/vendor/onnxruntime-web/`. Confirmed the test genuinely catches the exact original bug by
    reverting to the previous (wrong) path value, watching the test fail, then restoring the fix
    and confirming it passes again.
  - `npm run validate` passes all 17 suites (626 tools).

# 0.5.131

- Fixed a real bug found via user testing on the live site (post-Cloudflare-migration): the AI
  Background Remover threw "Failed to resolve module specifier 'onnxruntime-web'" and failed with
  a generic "try a different image or browser" message, confirmed directly from the browser
  console error the user reported rather than guessed.
  - **Root cause**: the vendored `rembg-web` library (`src/vendor/rembg-web/index.js`) contains
    `import * as ort from 'onnxruntime-web';` -- a *bare* module specifier. This syntax is valid
    and works fine in bundler-based projects (webpack, vite), where the bundler resolves the
    package name via `node_modules` at build time. This site deliberately has no bundler --
    `<script type="module">` is loaded directly in the browser -- so a bare specifier like this
    has nothing to resolve it against and fails at runtime. This had nothing to do with the
    Cloudflare migration itself; the bug was latent from the moment the library was vendored, it
    simply hadn't been exercised in a real browser until now.
  - **Fix**: added a standard `<script type="importmap">` (the browser-native mechanism for
    exactly this situation) mapping `"onnxruntime-web"` to the same-origin vendored file
    (`../../src/vendor/onnxruntime-web/ort.min.mjs`), placed in both `background-remover`'s page
    and `replace-background`'s page (which pulls in the same engine indirectly, through its own
    engine). Deliberately did not patch the vendored library's source directly, since that edit
    would be silently lost on any future `npm install`/update of the package.
  - Verified the rest of `onnxruntime-web`'s own bundled code does NOT have the same problem: it
    uses `import.meta.url`-relative dynamic imports (resolved at runtime against a real URL, not a
    bare specifier), which already works correctly without a bundler.
  - Added a permanent regression test (`tests/product/onnxruntime-importmap.integration.mjs`) that
    scans every tool page for anything pulling in the background-removal engine (directly or
    indirectly) and checks it has a correctly-ordered, valid import map pointing to a real file on
    disk -- so a *future* page using this same engine can't ship without the same fix silently
    missing again. Confirmed the test genuinely catches this exact regression by deliberately
    removing the import map from one page, watching the test fail with a clear message, then
    restoring it and confirming it passes again.
  - `npm run validate` passes all 17 suites (626 tools).

# 0.5.130

- Added `replace-background` (interactive workspace tool, `image` category): the combined
  "remove + replace in one step" tool a user explicitly asked for after trying the standalone Add
  Background tools with a regular, non-transparent photo (which correctly produces no visible
  change, by design -- an opaque foreground has nowhere for a new background to show through).
  Upload any image, pick a new background (color/gradient/photo), and the old background is
  removed automatically with AI only when the image doesn't already have transparency.
  - **Pure orchestration, zero new pixel-manipulation logic**: refactored the compositing logic
    shared by the 3 standalone Add Background tools (`compositeOntoBackground`, `hasAnyTransparency`,
    `safeHexColor`) out of `add-background-tools.js` into a new shared module,
    `src/product/background-compositing.js`, so both the standalone tools and this new one use the
    exact same, already-verified implementation rather than a duplicate. Re-ran the standalone
    tools' existing test suite immediately after the refactor to confirm nothing broke.
  - The engine (`src/product/replace-background/engine.js`) checks `hasAnyTransparency()` first;
    only calls `background-remover`'s already-shipped, already-verified AI removal engine when the
    image genuinely needs it, then reuses the same compositing function either way.
  - **Caught and fixed a real bug in my own first draft before it shipped**: the UI's background-
    image-type path built a plain `new Image()` and used a bare `setTimeout(50ms)` as a
    stand-in for waiting until it finished decoding -- an unreliable guess (too short for a large
    image, unnecessary delay for a small one), not a real wait. Replaced it with the same
    `decodeImage()` helper used everywhere else on this site (a real `Promise` that resolves on
    the image's actual `load` event), and made the background-building step properly `async`/
    `await`ed end to end instead.
  - Added `tests/product/replace-background.integration.mjs`: product registration, page
    structure (including that all 3 background types are represented, and FAQ content/schema are
    present), and confirms directly from source that the engine genuinely branches on
    transparency detection rather than always running AI removal regardless.
  - `npm run validate` passes all 16 suites (626 tools).

# 0.5.129

- Add Background tools: proactively detect and warn when the uploaded foreground image has no
  transparency at all, instead of silently producing a composite where the new background never
  shows through. Found via direct follow-up on the previous fix (0.5.128): after that bug was
  fixed, a user still reported "it worked, but no background was added" -- confirmed this was
  expected behavior, not a bug: they'd uploaded a normal, fully-opaque photo straight from their
  laptop rather than the output of `background-remover`, so the opaque foreground fully covered
  the canvas with nothing showing through underneath.
  - Added `hasAnyTransparency()`: samples a downscaled 64x64 copy of the image and scans its
    alpha channel for any pixel under full opacity. Verified the underlying pixel-check algorithm
    directly with real image data via `node-canvas` before writing the browser-facing wrapper: a
    fully-opaque photo correctly detected as having no transparency, an image with a genuine
    transparent region correctly detected as having transparency, and a large image with only a
    modest transparent patch still correctly detected after the 64x64 downscale (confirms the
    sampling approach doesn't miss real transparency for the sake of speed).
  - Added `assertHasTransparency()`, called right after `inspectImage()` in all 3 tools
    (`add-solid-background`, `add-gradient-background`, `add-image-background`): throws a clear,
    localized error naming the `background-remover` tool by name as the fix, rather than letting
    the person get a "successful" but visually-empty result and wonder what went wrong. Verified
    the thrown message is genuinely localized in both directions (Arabic script present in the
    Arabic message, absent from the English one) -- `tool-page.js`'s error-rendering code
    specifically checks this and silently swaps in a generic fallback message if a mismatch is
    detected, so getting this wrong would have quietly defeated the whole point of the fix.
  - Extended `tests/product/add-background.integration.mjs` with checks for the function's
    existence, its exported reusability, and its message's language-correctness -- the actual
    per-pixel check itself remains covered by the standalone `node-canvas` verification described
    above, consistent with how every other Canvas-dependent piece of logic on this site is tested
    given this environment has no real browser.
  - `npm run validate` passes all 15 suites (625 tools).

# 0.5.128

- Fixed a real bug in all 3 Add Background tools (`add-solid-background`, `add-gradient-background`,
  `add-image-background`), found via direct user testing on the live site: clicking "Generate"
  appeared to do nothing at all -- no error, no download, no visible result.
  - **Root cause**: `result()` returned `{ blob, filename, message }`, but `tool-page.js`'s
    result-rendering code specifically reads `output.download.blob`, `output.download.filename`,
    and `output.preview` -- none of which existed on that shape. The tool's actual image
    processing was working correctly the whole time; only the *result display* was broken,
    because `output.download?.blob` silently evaluated to `undefined` and the download button
    logic never ran. Confirmed this diagnosis by reading `tool-page.js`'s actual rendering code
    directly (not guessed), then fixed `result()` to return the exact shape every other image
    tool on this site already uses (`value`/`label`/`details`/`download`/`preview`), and updated
    `compositeOntoBackground()` and all 3 call sites to thread the image dimensions through to it.
  - **Also fixed, from the same user report**: the foreground image input only accepted PNG/WebP.
    Widened to also accept GIF and AVIF -- both genuinely support transparency. Deliberately did
    *not* widen to JPEG/BMP: those have no alpha channel at all, so accepting them would silently
    produce a misleading "background added" result with nothing actually composited through.
  - Verified the fix directly: called the corrected `result()` with real values and confirmed
    all 6 expected fields are present and correctly shaped -- not just reviewed, actually run.
  - Extended `tests/product/add-background.integration.mjs` with the result-shape check (the
    actual root-cause bug) and the widened-format check. Confirmed the new test genuinely catches
    this exact regression class by deliberately reintroducing the original buggy `result()`,
    watching the test fail with a clear diff, then restoring the fix and confirming it passes
    again -- the same verification discipline used throughout this project.
  - `npm run validate` passes all 15 suites (625 tools).

# 0.5.127

- Added `text-summarizer` (interactive workspace tool, `text` category): AI-powered text
  summarization running entirely client-side via WebLLM + Qwen2.5-0.5B-Instruct, with WebGPU.
  Built after an explicit conversation about the Cloudflare-AI-suggested alternative (server-side
  via Workers AI): researched the free tier in detail first (10,000 "Neurons"/day, shared across
  all visitors, hard-fails once exhausted for the rest of the day -- fine for a prototype, not for
  a growing public site) and chose to try the browser-only path first, matching the site's
  existing, already-proven pattern (ffmpeg.wasm, u2netp.onnx background removal).
  - **Model choice, verified before use**: `Qwen2.5-0.5B-Instruct-q4f16_1-MLC`, ~944 MB, Apache-2.0
    (confirmed directly -- the Qwen family's 3B and 72B variants carry a separate, more
    restrictive "Qwen License" instead, so the size choice mattered for licensing too, not just
    download size), with official multilingual support explicitly including Arabic per the model
    card. `@mlc-ai/web-llm` itself is also Apache-2.0, confirmed directly from its LICENSE file.
  - **A real hosting constraint this site hasn't hit before**: unlike `background-remover`'s
    ~4.6 MB model (small enough to commit to this repo and serve same-origin, matching every other
    same-origin dependency here), a ~944 MB file cannot be committed to a git repository at all --
    GitHub rejects files over 100 MB outright. The `@mlc-ai/web-llm` *library* (14 MB) is still
    vendored same-origin as usual; the *model weights* are fetched from Hugging Face's CDN on
    first use and cached in IndexedDB afterward, the same approach every production WebLLM
    deployment uses. Disclosed clearly, including in the tool's own note field: this is a one-time
    download of public, non-personal model weights (comparable to loading a CDN-hosted JS
    library), not a transmission of anything the user types -- the actual summarization input and
    output never leave the browser once the model is loaded, since inference runs on the user's
    own GPU via WebGPU.
  - A real, disclosed browser-support gap: WebGPU has roughly 82-84% global browser support as of
    mid-2026, meaning some visitors genuinely cannot use this tool. Built an explicit
    `isWebGPUSupported()` check with a clear, translated "your browser doesn't support this" notice
    shown instead of the workspace -- not a silent failure or a broken button.
  - **Honest disclosure**: this tool's actual model download and WebGPU inference have not been
    exercised end-to-end in a real browser, since this sandbox has no WebGPU-capable browser to
    test in. The license/package verification (reading LICENSE files directly, confirming the
    model is in WebLLM's prebuilt catalog) and the JS syntax/registration checks are real and
    complete; the live model-loading and summarization behavior specifically need a real-browser
    smoke test before fully trusting them, the same disclosure pattern used for the Photo Editor's
    crop-drag interaction and the Background Remover's end-to-end run.
  - Deliberately scoped as a *fixed-purpose* summarizer (a non-editable system prompt), not a
    general chat interface -- matching this site's single-purpose-tool philosophy rather than
    quietly becoming a chatbot.
  - The server-side "advanced/cloud" option discussed alongside this (Cloudflare Workers AI, for
    visitors who explicitly opt in) was **not** built in this session: it requires the user's own
    Cloudflare account and API credentials, which aren't available in this environment. Left as a
    clearly separate, explicitly user-driven follow-up.
  - `npm run validate` passes all 15 suites (625 tools).

# 0.5.126

- Added `background-remover` (interactive workspace tool, `image` category) and 3 companion tools
  -- `add-solid-background`, `add-gradient-background`, `add-image-background` -- for building a
  complete "remove background, then add a new one" workflow entirely client-side.
  - **`background-remover`**: AI-powered background removal running fully in the browser via
    `rembg-web` (MIT license) + `onnxruntime-web`, using the `u2netp.onnx` model (Apache-2.0).
    Chose this stack only after checking license terms directly rather than assuming from
    marketing copy: `@imgly/background-removal`, an initially obvious choice, turned out to be
    AGPL-3.0 (a real network-use source-disclosure obligation); `RMBG-1.4`/`RMBG-2.0` (BRIA AI),
    the model most guides point to, requires a paid commercial license for any site carrying ads.
    `u2netp.onnx` (Apache-2.0, downloaded from a `danielgatis/rembg` GitHub Release and verified
    byte-for-byte against its published SHA256) has neither restriction. Chose the ~4.6 MB "p"
    (portable) variant over the ~176 MB full model deliberately, given this site's own philosophy
    of fast, lightweight tools. Full trail documented in `models/README.md`.
    - **Verified the model itself before writing any UI**: `onnx.checker.check_model()` confirmed
      a structurally valid graph; a real inference run on a synthetic test image (a red circle
      "subject" on a blue background) produced mask value `1.0` at the subject's center and `0.0`
      at a background corner, confirming the model genuinely distinguishes foreground from
      background rather than just that the file loads.
    - **Deliberately disabled WASM multi-threading** (`numThreads: 1`) and forced
      `executionProviders: ['wasm']` (plain CPU, never WebGPU/WebNN/JSEP). Real multi-threading
      needs `SharedArrayBuffer`, which needs `Cross-Origin-Opener-Policy`/`Cross-Origin-Embedder-
      Policy` response headers on every page -- and `COEP: require-corp` site-wide is a real risk
      to this site's AdSense integration, since COEP restricts which cross-origin resources may
      load at all. A slower, single-threaded, CPU-only execution path was chosen deliberately over
      adding those headers, not an oversight. This also kept the same-origin vendor bundle to the
      ~15 MB base WASM variant instead of needing the much larger `.jsep` variant.
    - Same-origin hosting throughout (the model in `/models/`, the runtime in
      `src/vendor/onnxruntime-web/` and `src/vendor/rembg-web/`), matching how `ffmpeg.wasm` is
      already served same-origin elsewhere on this site -- no third-party CDN dependency.
    - **Honest disclosure**: the model, its license, and its raw inference behavior were verified
      directly and rigorously. The full browser integration (same-origin model fetch + actual
      UI flow end-to-end) has not been exercised in a real browser, since this sandbox has none --
      worth a real-browser smoke test before fully trusting it, the same disclosure pattern used
      for the Photo Editor's crop-drag interaction and the Website Builder's export function.
  - **`add-solid-background` / `add-gradient-background` / `add-image-background`**: ordinary
    form-based tools (not interactive workspaces -- no AI involved, just Canvas compositing), built
    as three separate single-purpose tools rather than one tool with a type selector, matching this
    site's existing pattern. Verified the shared composite technique (draw background first, then
    draw the transparent foreground on top) with real transparent image data via `node-canvas`
    before writing any tool code: a corner that was transparent in the foreground correctly shows
    the background color, and an opaque foreground pixel correctly stays unchanged.
  - Found and removed a small piece of dead code while reviewing `add-background-tools.js`: an
    `outputType()` helper and a computed-but-unused `type` variable, left over from an earlier
    draft, neither of which was actually used since the tools always output JPEG.
  - New test files: `tests/product/add-background.integration.mjs` (hex-color input safety against
    malicious values like `javascript:alert(1)`, and product registration for all 3 tools).
  - `npm run validate` passes all 15 suites (624 tools).

# 0.5.125

- Verified (rather than assumed) AdSense script coverage in response to a direct request: checked
  every single one of the 651 pages on disk, not a sample -- confirmed the script was already
  present on all of them, including the site's own generator template (so any future generator-
  produced tool gets it automatically with zero extra work) and all 3 manually-authored
  interactive tool pages (`website-builder`, `photo-editor`, `mic-test`, which don't get anything
  "for free" from the generator and needed it added by hand when each shipped).
  - Added a permanent regression test (`tests/product/ads-coverage.integration.mjs`) that walks
    every `index.html` on disk and checks both that the AdSense script is present and that it
    carries the correct publisher client id, plus a check that the generator source itself still
    contains the script in all 3 of its page templates -- so this guarantee can't silently regress
    for a future page the way the FAQ coverage gap did for interactive tools in 0.5.124. Confirmed
    the test genuinely catches a regression by deliberately breaking one page's script, watching
    the test fail with the exact file path, then restoring it and confirming it passes again.
  - `npm run validate` passes all 14 suites (620 tools).

# 0.5.124

- Found and fixed a real SEO coverage gap in response to a direct question ("did the new tools get
  the same SEO treatment as the rest of the site?") -- checked rather than assumed, and the answer
  was *partially*: `website-builder`, `photo-editor`, and `mic-test` all had the core basics
  (meta description, canonical URL, Open Graph tags, `SoftwareApplication` JSON-LD, a sitemap
  entry) but were **missing the FAQ content and FAQPage schema** every generator-produced tool page
  got in 0.5.113. Root cause: FAQ generation lives in `scripts/generate-product-pages.mjs`, and
  interactive tools are manually-authored pages that bypass that generator entirely by design (see
  the `interactive: true` pattern) -- so every interactive tool shipped since 0.5.113 silently
  missed this, with nothing flagging it.
  - Added genuinely tool-specific FAQ content (not copy-pasted filler) to all 3 pages: the standard
    "is it free" / "do I need to install anything" pair, plus a question tailored to what each tool
    actually does -- "is my *project* uploaded anywhere" for Website Builder, "is my *photo*
    uploaded anywhere" for Photo Editor, and specifically **"is my audio recorded or saved
    anywhere?"** for Mic Test, since that's the single most likely real concern a first-time visitor
    would have about a tool that requests microphone access.
  - Verified all 6 new JSON-LD `FAQPage` blocks (2 per tool: the existing `SoftwareApplication`
    schema plus the new one) parse as valid JSON via an independent Python check across all 3
    pages, not just visual inspection.
  - Added a permanent regression test (`tests/product/interactive-tools-faq.integration.mjs`) that
    checks *every* tool with `interactive: true` for FAQ content, valid FAQPage JSON-LD, and at
    least 2 real (non-empty) questions -- so a *future* interactive tool can't ship this same gap
    silently again. Confirmed the test genuinely catches the regression by deliberately corrupting
    one page's FAQ schema, watching the test fail with a clear per-tool message, then restoring it
    and confirming it passes again.
  - `npm run validate` passes all 13 suites (620 tools).

# 0.5.123

- Added `mic-test` (interactive workspace tool, `audio` category): a live microphone level meter
  with real-time dB readout, a peak-hold marker, and a clipping/distortion warning -- test your mic
  before a call or recording. Newly *possible* rather than newly prioritized: an older roadmap note
  had explicitly blocked this exact tool on "no interactive-tool infrastructure exists yet
  anywhere in the product" -- confirmed stale before starting, since that infrastructure now exists
  and has shipped twice (Website Builder, Photo Editor).
  - `getUserMedia` + `AnalyserNode` drive the live level display; nothing is ever recorded, saved,
    or sent anywhere -- the audio only ever exists as momentary in-memory samples read for display.
  - Level calculation (`src/product/mic-test/levels.js`) kept as pure, testable functions
    separate from the live-mic wiring, since that's the part most likely to have a subtle,
    hard-to-notice bug. Verified against known signals with independently-checkable math before
    writing any UI: true silence produces exactly RMS 0 (mapped to a -60dB floor rather than
    -Infinity); a full-scale square wave produces RMS close to 1; a 50%-amplitude sine wave
    produces RMS close to 0.3535, matching the well-known `RMS = amplitude / sqrt(2)` relationship
    for a sine wave to within 0.03% -- not just an internally-consistent result, an independently
    verifiable mathematical fact; a clean sine is never flagged as clipping, a signal with many
    samples pinned near the byte extremes is.
  - The mic stream is explicitly stopped on `pagehide` and on `visibilitychange` (tab hidden), not
    just when the user clicks Stop -- a live microphone must never keep running silently in a
    background or closed tab. Verified the shipped app script actually registers both listeners,
    not just reviewed the code.
  - Device list (when more than one microphone is available) only populates with real labels after
    permission is granted, matching how browsers withhold device labels pre-permission by design;
    device enumeration failing is treated as non-fatal and never blocks the meter itself from
    working.
  - New test file `tests/product/mic-test.integration.mjs`: the level-calculation math against
    known signals, the pagehide/visibilitychange safety checks, and product-catalogue
    registration. `npm run validate` passes all 12 suites (620 tools).

# 0.5.122

- Site-wide performance: eliminated a render-blocking network request from **every page on the
  site** (~654 pages -- all generator-produced tool/category/roundup pages plus the manually-
  maintained homepage), found while doing a real Core Web Vitals-oriented audit rather than
  guessing at what might be slow.
  - **The finding**: every page loaded an inline `<script>` (setting `lang`/`dir`/`data-language`
    to prevent a flash of wrong-language content) immediately followed by a *separate*, render-
    blocking `<script src="language-bootstrap.js">` tag with no `async`/`defer`. That external
    file's first function, `bootstrapLanguage()`, did the *exact same thing* the preceding inline
    script had already just done -- by the time the external file's code ran, `document.
    documentElement.lang/dir/dataset.language` were already set. Confirmed this specific
    redundancy directly by reading the file, not assumed. The file's other two responsibilities
    (injecting a FOUC-prevention CSS rule, and bootstrapping Google Analytics) were genuinely
    necessary and timing-sensitive -- confirmed by checking the actual `<head>` order: this script
    loads *before* `main.css` even starts fetching, so its FOUC-prevention role is real, not
    redundant with `main.css`'s own copy of the same CSS rule.
  - **The fix**: inlined the file's necessary content (the FOUC-CSS injection and the GA bootstrap)
    directly into the existing inline script, dropping the redundant `bootstrapLanguage()` call
    entirely, and removed the separate `<script src="language-bootstrap.js">` tag -- eliminating
    one full render-blocking network round-trip per page load while preserving the *exact* same
    synchronous execution timing the FOUC-prevention logic depends on (an inline script that
    already fires before `main.css` continues to fire at that same point; nothing was changed to
    `async`/`defer`, which would have reintroduced the very flash-of-content problem this pattern
    exists to prevent).
  - **Verified functionally with `jsdom`, not just reviewed**: extracted the actual merged script
    from a real generated page and ran it in a simulated browser environment for both the
    first-visit case (browser language, no stored preference) and the returning-visitor case (a
    stored `en` preference overriding an `ar` browser language) -- confirmed `lang`/`dir`/
    `dataset.language`/the injected FOUC `<style>` tag/the `gtag` stub/the async GA script tag all
    end up exactly as intended in both cases.
  - Applied the identical fix by hand to `index.html` (the homepage, manually maintained, not
    covered by the generator script) for consistency -- it's usually the single most-visited,
    most performance-scrutinized page on a site.
  - Updated `scripts/generate-product-pages.mjs` (all 3 template locations that previously
    produced the separate script tag) and deleted the now-fully-unused `src/product/language-
    bootstrap.js` file.
  - Updated `tests/pages/github-pages.integration.mjs`, whose existing FOUC-ordering assertions
    had gone from testing something real to accidentally passing as a false positive after this
    change (checking `indexOf('language-bootstrap.js') < indexOf('main.css')` when the string no
    longer appears at all just returns `-1 < somePosition`, trivially true) -- rewrote them to
    check the actual merged inline script's content and ordering instead.
  - **Found and fixed a separate, smaller issue while doing this same audit**: 3 orphaned tool
    page directories on disk (`json-to-csv`, `json-sort`, `csv-to-json`) with no corresponding
    registered tool -- leftover from a rename to `json-to-csv-converter`/`csv-to-json-converter`/
    `json-key-sorter` that never cleaned up the old folders (confirmed the renamed versions exist
    and are properly registered before deleting the orphans). Unlinked, duplicate-content pages
    like these are a real (if minor) technical-SEO concern on their own. A full sweep confirmed
    these were the only 3 orphans across all 622 directories on disk.
  - `npm run validate` passes all 11 suites (619 tools), including the full 204-file JS syntax
    check.

# 0.5.121

- Photo Editor: added a real layer system -- the foundational piece for the "small Photoshop"
  direction, chosen deliberately as the first phase after an explicit conversation about scope:
  a full Photoshop-equivalent (layers, multiple selection tools, a free-draw brush, full
  typography, blend modes, etc.) is a multi-year product, not a single-session feature, so layers
  were picked as the one piece every other planned capability (local adjustments, and eventually
  text/brush layers) can build on top of, rather than promising all of it at once.
  - Add multiple independent regions in the same session (up to 20), each with its own copy of
    the same 7 adjustments already available globally (brightness/contrast/saturation/grayscale/
    sepia/invert/blur), its own opacity, and a visibility toggle -- reusing the exact same
    draggable/resizable region-selection overlay already built for cropping, generalized to serve
    both purposes rather than duplicated.
  - `spec.js`: extended `PhotoEditSpec` with a `layers` array; each layer validated with the same
    rigor as every other field (malformed/malicious values clamped or dropped, capped at 20,
    unique auto-generated ids). Verified with 8 real test cases including a region-less layer
    being dropped and an out-of-bounds region being clamped to the image.
  - `state.js`: layer operations (add/remove/update/reorder/toggle-visibility) all funnel through
    the exact same `commit()` used by every other edit, so they share one unified undo/redo
    history rather than a separate parallel one -- undoing a layer deletion works exactly like
    undoing a brightness change. Verified with 9 real scenarios including the reorder-then-undo
    case and an out-of-bounds move being a safe no-op.
  - `engine.js`: layer compositing renders the base image and each visible layer's own filtered
    render (sharing the same crop/rotation/flip so their pixel grids align), then draws only each
    layer's region on top of the base at its own opacity, with the watermark always drawn last so
    it stays on top of everything. **Verified the entire composite algorithm with real image data
    via `node-canvas`** (not just reviewed): multiple regions, exact opacity-blend math (a 50%
    blue-over-white layer produced exactly `[127,127,255]`, matching the arithmetic precisely),
    the area between two layers staying untouched, and the watermark correctly on top -- all 5
    checks passed with exact values, not approximate ones.
  - UI: a layer list (visibility toggle, reorder, delete) and a shared adjustment panel that opens
    for whichever layer is selected. Live preview switches automatically: with no layers, the
    existing instant CSS-filter preview is used (unchanged, zero cost); once a layer exists, a CSS
    filter on the whole image can no longer represent a region-restricted effect, so the preview
    switches to actually running the composite renderer and swapping the displayed image --
    disclosed as commit-on-release rather than instant-while-dragging, a deliberate simplification
    given how much more expensive a real composite render is than a CSS filter tweak.
  - Fixed a real double-watermark bug caught during this same work: when the composite-render
    preview path is active, the separate DOM watermark-preview overlay (added in 0.5.120) would
    have shown *on top of* the already-baked-in real watermark, visibly duplicating it -- the
    overlay is now hidden specifically on that path.
  - Bumped the cache-busting query string (`?v=pe2` -> `?v=pe3`).
  - Added layer-specific tests to `tests/product/photo-editor.integration.mjs`: spec validation (8
    cases), state management (including the unified-undo-history and reorder cases), and page
    element checks for the new layer UI.
  - **Not included in this phase, and not implied by "layers" alone**: a text tool, a free-draw
    brush, non-rectangular (freeform/lasso) selection, and blend modes beyond simple opacity --
    each remains a separate, explicitly-scoped follow-up, per the same discipline that shaped this
    feature in the first place.
  - `npm run validate` passes all 11 suites (619 tools).

# 0.5.120

- Photo Editor: fixed a real gap found via user testing -- the watermark had no visible effect at
  all in the editing session, since only the final download ran the actual Canvas
  `renderImage()`/`fillText()` pipeline that draws it. The "Position" control specifically felt
  broken because there was nothing to see it affect until after downloading. Added a live HTML
  overlay preview (positioned text matching the same 5 corner/center placements the real render
  uses) that updates instantly while typing, dragging the opacity/size sliders, or changing
  position/color -- committing to undo history only once the user settles on a value, the same
  two-tier `input`/`change` pattern already used for the adjustment sliders. The preview's font
  size is scaled to the image's current on-screen display size so it stays visually proportional
  even though the underlying value is stored in natural-image pixels. Disclosed as a preview, not
  a pixel-identical rendering: DOM text and Canvas `fillText()` can differ slightly in exact font
  rendering. Bumped the cache-busting query string (`?v=pe1` -> `?v=pe2`). Added a permanent
  regression test checking the preview element exists on the page. `npm run validate` passes all
  11 suites (619 tools).

# 0.5.119

- Added `photo-editor` (interactive workspace tool, `image` category): crop, rotate, flip, brightness/
  contrast/saturation adjustment, grayscale/sepia/invert/blur filters, and a text watermark, all in
  one continuous editing session with undo/redo, then a multi-format (PNG/JPEG/WebP) download.
  Scoped deliberately after reviewing why an earlier interactive tool (`visual-pdf-editor`) was
  removed -- it didn't do what it promised functionally, not a performance problem -- so this tool's
  scope was fixed explicitly up front (the 8 features above) and nothing beyond that was implied:
  no layers, no AI background removal, no free-draw brush.
  - **Reused the site's own already-shipped, already-proven image-processing pipeline rather than
    writing new pixel-manipulation code**: every operation routes through the same `renderImage()`
    in `src/product/image-processing.js` that already powers `image-cropper`, `image-rotate-flip`,
    `image-color-adjuster`, `image-grayscale-converter`, `image-sepia-filter`, `image-color-
    inverter`, `image-blur-tool`, and `image-watermark-tool`. Cross-checked every parameter name/
    shape (`source`, `rotation`, `flipX`/`flipY`, `filter`, `watermark`) directly against those
    tools' existing calls before writing `engine.js`'s thin wrapper, rather than guessing the
    function's contract.
  - `PhotoEditSpec` (`spec.js`) mirrors the Website Builder's `WebsiteSpec` pattern: one flat,
    versioned object is the single source of truth; `validatePhotoEditSpec()` never throws,
    clamping or dropping malformed/malicious values instead (verified against a real attack case:
    a `<script>` watermark text and a `javascript:` watermark color). The watermark text is
    deliberately *not* HTML-escaped, unlike the Website Builder's components -- it only ever
    reaches Canvas `fillText()`, which draws literal characters with no HTML/script interpretation
    at all, so escaping would be pointless defensive code for a risk that doesn't exist here.
  - `state.js` reuses the same bounded undo/redo pattern (30 steps) as the Website Builder.
    Rotating a pending crop clears it, since its coordinates would be geometrically invalid once
    the image's own width/height swap after a 90-degree turn.
  - **Found and fixed a real bug in the crop-overlay coordinate math through testing, before it
    ever reached the interactive UI**: the first version of the resize-handle logic delegated
    edge-of-image clamping to a generic "fit this box in the image" function, which is correct for
    *moving* a box but wrong for *resizing* one from a corner handle -- a real test case (dragging
    the bottom-right corner of a crop box past the image's right edge) showed the box's anchored
    top-left corner incorrectly shifting instead of the width/height simply capping at the edge.
    Rewrote the resize logic to be handle-aware (the anchor implied by which handle is being
    dragged never moves; only the growing dimension is capped), and added the exact failing case
    as a permanent regression test.
  - Live preview applies CSS `filter`/`transform` directly to the displayed `<img>` for instant,
    zero-re-encoding feedback while adjusting sliders (matching how the Website Builder keeps its
    own preview lightweight); the real `renderImage()` canvas pipeline only runs when applying a
    crop or exporting the final file.
  - **Honest disclosure**: the crop overlay's pure coordinate-transformation math (resize/move/
    clamp logic) is thoroughly tested with real numbers, including the bug found above. The actual
    interactive drag behavior in a real browser (pointer events on the resize handles) has not
    been exercised end-to-end, since this sandbox has no real browser to test mouse/touch
    interaction in. Worth a real-browser smoke test on the crop handles specifically as part of
    manual acceptance, the same disclosure pattern used for the Website Builder's export function.
  - New test file `tests/product/photo-editor.integration.mjs`: spec validation (including the
    attack-payload case), state undo/redo (including the crop-clears-on-rotate behavior and
    bounded history), the crop coordinate math (including the exact SE/NW-handle boundary bug
    case), and product-catalogue registration.
  - `npm run validate` passes all 11 suites (619 tools).

# 0.5.118

- Extended `catalogue-page.js`'s `priorityGroups` (the "most likely searched first" default sort
  used when browsing a category, used as a proxy for real search-volume data since no live
  Search Console query data is wired into the build) with informed keyword-based rankings for
  categories that had none before: health (`bmi-calculator`, `tdee-calculator`, ...), finance
  (`mortgage-calculator`, `loan-calculator`, ...), math (`percentage-calculator`,
  `quadratic-equation-calculator`, ...), converter (`qr-code-generator`, unit converters), date-time
  (`age-calculator`, ...), color-css (`hex-to-rgb-converter`, ...), and broader developer/security
  coverage (`json-formatter`, `uuid-generator`, `ipv4-subnet-calculator`, ...).
  - **Found and fixed a real, previously-latent data bug while extending this list**:
    `grammar-checker` and `text-summarizer` were referenced in the existing priority array but
    never existed as real registered tools -- harmless in practice (a missing id just silently
    never matches, falling through to the alphabetical tiebreaker) but a genuine stale-data error.
    Removed both.
  - Verified every single tool id referenced in the now-expanded array (109 total references)
    against the real tool catalogue programmatically -- confirmed zero missing/non-existent ids,
    not just visual review.
  - Added a permanent regression test to `subcategories.integration.mjs` parsing the actual
    `priorityGroups` source text and checking every referenced id is real -- confirmed it
    genuinely catches this exact bug class by deliberately reintroducing a fake id, watching the
    test fail, then restoring and confirming it passes again.
  - `npm run validate` passes all 10 suites (618 tools).

# 0.5.117

- Category browsing: added sub-category filtering and progressive "Show more" loading, replacing
  the previous behavior of rendering every tool in a category on one long unfiltered page (135
  tools at once for `developer`, for example). Researched current Google pagination guidance
  before choosing an approach: `rel=next`/`rel=prev` was confirmed dead as a ranking signal since
  2019 (not worth implementing), and Google's current guidance favors a single fast page over
  classic multi-page pagination when technically feasible -- landed on a "Show more" button (30
  tools per reveal, not infinite scroll, so back-button/history behavior stays predictable) rather
  than real paginated URLs.
  - Added `src/product/subcategories.js`: a standalone tool-id -> sub-category taxonomy for the 7
    largest categories (`developer`, `image`, `math`, `text`, `pdf`, `finance`, `converter`),
    designed from the real tool inventory rather than guessed, covering 96-100% of each category's
    tools (the remaining few per category are genuinely standalone/miscellaneous, like
    `website-builder` or `qr-code-generator`, left uncategorized rather than forced into an
    awkward group). Kept as a separate data file instead of adding a field to every individual
    tool definition, which would have meant touching 400+ tools across ~30 files.
  - Verified this data thoroughly before wiring it into the UI: every listed tool id checked
    against the real catalogue (exists, correct category, no duplicates within a category) --
    zero errors found.
  - Updated `catalogue-page.js`: sub-category filter chips appear only for categories with a
    defined taxonomy (hidden automatically for smaller categories like `health`/`islamic` with no
    entry in the new file); combined category + sub-category filtering; "Show more" reveals 30
    more tools at a time and hides itself once everything is visible; search and any filter change
    reset back to the first page.
  - Verified the new filtering logic (not just reviewed) with real data: category-only filtering
    matches the exact real per-category count, sub-category filtering matches only that group's
    tools, a tool from a *different* sub-category within the same parent category is correctly
    excluded, and the show-more slicing math is correct.
  - Added a permanent regression test (`tests/product/subcategories.integration.mjs`) checking
    every sub-category id/label/coverage floor (85% minimum) and spot-checking
    `getSubcategoryForTool()` behavior, including the "no taxonomy defined" and "tool
    deliberately uncategorized" cases returning safely rather than throwing.
  - `npm run validate` passes all 10 suites (618 tools).

# 0.5.116

- Security & Encoding: added `aes-key-generator` (128/192/256-bit, hex or Base64 output, Web
  Crypto's native `generateKey`/`exportKey`, no new dependency). Complements the existing
  `aes-encryption-tool`, which is password-based (PBKDF2-derived), not a raw-key generator.
  Verified with a full interop round trip before writing the tool: generated a real 256-bit key,
  used it to AES-256-GCM-encrypt a real message via Web Crypto, then decrypted that exact
  ciphertext using **Python's independent `cryptography` library** with only the exported raw
  key/IV/tag -- confirmed byte-identical plaintext. Deliberately did not rely on the `openssl enc`
  CLI for this check after confirming `openssl enc -ciphers` lists no GCM mode at all in this
  environment's OpenSSL 3.0.13 build (`enc` doesn't handle AEAD tags in this version) -- would
  have produced a false negative unrelated to the actual key's correctness, so switched to a tool
  that genuinely supports the cipher mode being tested. Re-verified both output encodings (hex:
  exactly 64 hex characters for a 256-bit key; Base64: decodes to exactly 16 bytes for a 128-bit
  key) through the actual shipped tool code before registering it. `npm run validate` passes all
  9 suites (618 tools).

# 0.5.115

- Security & Encoding: added `rsa-key-generator` (RSA-OAEP, 2048/4096-bit, Web Crypto's native
  `generateKey`/`exportKey`, no new dependency). Verified extensively before writing the tool,
  going further than a self-consistency check: generated a real key pair, exported to standard
  PEM, and independently cross-checked both keys with `openssl pkey -text -noout` (confirmed
  valid 2048-bit RSA with matching moduli between the public and private key) -- then ran a full
  interop round trip, encrypting a real message with `openssl pkeyutl -encrypt -pubin` using the
  Web-Crypto-generated *public* key, decrypting it with `openssl pkeyutl -decrypt` using the
  *private* key, and confirming the output was byte-identical to the original. This confirms the
  PEM output is fully standard-compliant and usable with any RSA-OAEP-compatible tool, not just
  self-consistent within Web Crypto. Re-verified this exact process (PEM export + openssl
  cross-check) through the actual shipped tool code for both the 2048-bit and 4096-bit key size
  options before registering it, not just the standalone algorithm. Caught and removed an
  accidental leftover placeholder function from an abandoned first-draft approach before it could
  ship. `npm run validate` passes all 9 suites (617 tools).

# 0.5.114

- `nanoid-generator`: added a "Number of IDs" field (1-100), matching the batch capability
  `uuid-generator` already had. Checked first rather than building a separate "batch" tool per a
  stale roadmap note: `uuid-generator` already supported generating up to 100 at once, so only
  `nanoid-generator` genuinely needed this. Reused the exact Arabic count-message phrasing already
  used by the shipped `uuid-generator` ("${count} معرّف", not pluralized for 3-10) for consistency
  rather than introducing a different convention. Verified batch output produces the correct
  count, correct per-ID length, and all-unique IDs through the actual module. `npm run validate`
  passes all 9 suites (616 tools).

# 0.5.113

- Added genuine, tool-specific FAQ content (visible on-page content + FAQPage JSON-LD) to all 616
  generator-produced tool pages, addressing a real content-depth gap (form-only pages with no
  explanatory text). **Important context found before implementing**: Google deprecated the FAQ
  rich-results search-appearance feature entirely on 2026-05-07, across all sites without
  exception (it had already been restricted to government/health sites only since August 2023) --
  this was confirmed via a live search before writing any code, since the original premise ("this
  will show an expandable dropdown under your search result and boost click-through") is no longer
  true for any site as of a few months ago. Corrected course and reframed the actual value: genuine
  page-content depth (a real ranking-relevant signal a bare form page lacks) and answering real
  first-time-visitor questions, not a rich-snippet bet. The FAQPage JSON-LD is still included since
  it's a harmless, valid schema.org type that costs nothing and may still help automated content
  understanding, including AI-search summarization, even without a visible SERP feature.
  - 3 FAQ items per page, generated from each tool's own title/category/input-shape rather than
    identical boilerplate: "Is [tool] free?", "Is my file/data uploaded to a server?" (worded
    differently for file-based vs. non-file tools), "Do I need to install anything?" -- all
    genuinely true statements reflecting this site's actual, verified 100%-client-side
    architecture, not generic filler.
  - **Found and fixed a real Arabic grammar bug during review of the actual generated output**:
    the first question's direct construction ("[nameAr] مجانية بالكامل؟") made a feminine adjective
    agree with the tool's own name, which is grammatically wrong for masculine-titled tools (e.g.
    "مولّد" for `pbkdf2-generator`) -- confirmed by inspecting real generated pages, not assumed.
    Fixed by rephrasing to "هل استخدام [nameAr] مجاني بالكامل؟" ("is the *usage* of [tool] free"),
    where the masculine noun "استخدام" is what "مجاني" (also masculine) agrees with, sidestepping
    the tool name's own variable gender entirely. Re-verified across 4 tools with genuinely
    different Arabic name genders/structures (`video-splitter`, `video-merge-with-audio`,
    `bcrypt-generator`, `age-calculator`) after the fix.
  - Added CSS for the FAQ section (`<details>`/`<summary>` native accordion, zero JS) matching the
    site's existing card/border visual language.
  - Verified all 4 JSON-LD blocks per sample page (SoftwareApplication, BreadcrumbList, ItemList,
    the new FAQPage) parse as valid JSON via an independent Python check, not just visual
    inspection.
  - Added a permanent regression test asserting FAQ content and FAQPage schema on every non-
    interactive tool page (correctly scoped to exclude `website-builder`, whose manually-authored
    page doesn't go through this generator template at all -- the test initially caught this
    exemption correctly when first run, confirming it does what it's supposed to).
  - `npm run validate` passes all 9 suites (616 tools).

# 0.5.112

- Added `video-merge-with-audio`, a companion to the existing silent `video-merge` (which is
  silent by deliberate design -- concat fails outright if audio tracks mismatch, a realistic case
  for arbitrary uploads, documented since 0.5.55). Kept the original tool as-is per explicit
  request, rather than replacing it, since it's still the reliable fallback when audio tracks are
  genuinely incompatible.
  - Verified the with-audio concat (`[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1`) against two real
    generated clips with different tones (440Hz and 880Hz) -- confirmed both video and audio
    streams survive, and confirmed via raw PCM byte inspection (not just a summary volume check,
    which turned out to be misleading due to AAC encoding artifacts) that real waveform data is
    genuinely present, not silence or corruption.
  - Explicitly tested the failure case this tool depends on for its fallback message: merging a
    clip with audio against a clip with **no** audio track reproducibly fails with ffmpeg exit
    code 234 (confirmed directly, not assumed) -- confirming `processMediaFiles`'s existing
    `exitCode !== 0` check correctly catches this and the tool's specific, helpful error message
    (pointing back to the original silent `video-merge` as a fallback) will actually trigger.
  - Along the way, explored and tested a more ambitious auto-detect-and-pad-with-silence approach
    (`anullsrc` generating a matching silent track for whichever clip lacks real audio) and
    confirmed it works correctly too, including verifying via raw PCM inspection that the silent
    portion is genuinely all-zero bytes -- but didn't ship it for this tool, since reliably
    detecting audio-stream presence per input ahead of time via ffmpeg.wasm's API would need
    meaningfully more infrastructure than the simpler "try with-audio merge, fall back to a clear
    error" approach that's already fully tested and directly addresses the request.
- `npm run validate` passes all 9 suites (616 tools).

# 0.5.111

- Security & Encoding: added `pbkdf2-generator` (Web Crypto's native `deriveBits`, no new
  dependency). Verified against the official RFC 7914 Section 11 test vector before writing the
  tool -- fetched the RFC directly from the RFC Editor rather than relying on a secondary source,
  since an earlier manual transcription from a search-result snippet had appeared to mismatch on
  first attempt; re-checked against the authoritative document and confirmed the Web Crypto
  computation was correct all along (the transcription was the error, caught before it could lead
  to a false "this doesn't work" conclusion). The exact test case (`P="passwd"`, `S="salt"`,
  `c=1`, `dkLen=64`, SHA-256) produced an exact byte-for-byte match with the RFC's own published
  output. Re-verified the same match through the actual shipped tool code (not just the standalone
  algorithm) before registering it. `npm run validate` passes all 9 suites (615 tools).

# 0.5.110

- Video Splitter: added a "Custom cut points" mode (comma-separated timestamps like
  `1:30, 4:00, 6:45`) alongside the existing duration/equal-parts modes, per a specific
  follow-up request after confirming which features already existed (Video Splitter and the
  video+audio merger were both already live; MP3/AAC/OGG audio-extraction formats were already
  live too, alongside WAV -- verified all of these directly rather than assuming from an
  out-of-date roadmap note).
  - Designed and tested a flexible `parseTimestamp`/`parseTimestampList` helper (accepting
    `SS`, `MM:SS`, or `HH:MM:SS`, comma-separated, de-duplicated and sorted) with real edge
    cases before use.
  - **Found a real, previously-latent bug while testing the naive implementation approach**: a
    manual per-segment `-ss`/`-t` stream-copy split silently produced a **video-stream-less,
    audio-only output** for a segment whose start point fell in a region with no reachable
    keyframe (confirmed reproducible with a real, if unusual, source video -- one keyframe across
    a 6-second clip) -- no error, just a corrupted result. Confirmed the codebase's existing
    `splitVideoIntoSegments()` (already powering the shipped duration/count modes, using ffmpeg's
    `segment` muxer with `-segment_time`) fails *safely* against the same problematic video
    instead -- it produces fewer segments rather than a broken one. Built the new custom-points
    mode (`splitVideoAtCustomTimestamps()`, using the same muxer's `-segment_times` option) on
    this proven-safe mechanism rather than the naive approach, and re-verified it against the same
    edge-case video before shipping.
  - `npm run validate` passes all 9 suites (614 tools).

# 0.5.109

- Website Builder: found and fixed the real root cause of "clicking a nav link inside the preview
  loads the whole Adawaty site inside the preview itself" -- a precise reproduction from user
  testing (clicking "work"/"about"/any nav link inside the previewed template) made this
  diagnosable. Root cause: the live preview's `<iframe>` uses `srcdoc`, and per browser behavior,
  a `srcdoc` iframe inherits the *embedding page's own URL* as its base for relative-link
  resolution unless told otherwise. A same-page anchor link with no matching element in the
  iframe's own document (exactly the case for a project saved *before* the 0.5.107 nav-link-
  resolution fix, whose stale saved data still has non-matching "#work"/"#about" hrefs baked in)
  could therefore resolve as an attempted navigation to the *parent Adawaty page's own URL* plus
  that fragment -- and since that's a real, same-origin address, the browser loaded it inside the
  iframe rather than failing safely, exactly matching the reported symptom. Fixed by intercepting
  every internal anchor click in the preview and calling `preventDefault()` *unconditionally*,
  before even checking whether a matching element exists, so the browser's native navigation
  logic -- and its base-URL ambiguity -- never runs at all, regardless of whether the specific
  link happens to be valid or stale. Verified with a real `jsdom` DOM event-dispatch test during
  development (both a matching and a non-matching link correctly ended up with
  `event.defaultPrevented === true`) -- not added as a permanent project dependency, since this
  project otherwise has zero devDependencies; a lighter structural test was added to the
  permanent suite instead, verifying `preventDefault()` runs before the target-element check in
  the actual shipped source. Confirmed this structural test genuinely catches a regression by
  deliberately reintroducing the exact broken ordering and watching the test fail, then restoring
  the fix and confirming it passes again.
- This same root cause likely explains why the dark-theme fix from 0.5.107 appeared not to be
  working in the same testing session: once a preview link triggers the recursive-load bug, the
  iframe stops showing the user's actual generated site at all, so no theme change -- correct or
  not -- would be visible on top of it. Existing saved projects created before the underlying
  nav-link fix will still have stale non-matching hrefs baked into their data (this fix prevents
  the alarming symptom, but doesn't retroactively repair old saved specs); starting a new project
  regenerates correct data from the now-fixed templates.
- Bumped the cache-busting query string again (`?v=wb2` -> `?v=wb3` for the JS file) since it
  changed again in this fix.
- `npm run validate` passes all 9 suites (614 tools).

# 0.5.108

- Website Builder: found and fixed a likely explanation for stale/inconsistent behavior reported
  after testing the live site -- `tools/website-builder/index.html` loads its JS/CSS with a
  cache-busting query string (`?v=wb1`) that was never bumped despite multiple rounds of real
  fixes to `website-builder-app.js` since the initial merge (dark theme, nav-link resolution,
  footer/navigation editors). A browser that first visited the page before any of those fixes
  landed would keep serving its cached copy indefinitely, since the URL never changed. Bumped to
  `?v=wb2`. Also hardened `updatePreview()` with a try/catch so any future unexpected rendering
  error surfaces a clear status message instead of silently leaving the preview blank with no
  signal, and removed a genuinely dead `previewObjectUrl` variable left over from an earlier blob-
  URL approach before the preview switched to `srcdoc`.
- Website Builder: added optional external links to Gallery items, per a clarified request --
  not a full multi-page site (explicitly out of scope), but letting a portfolio/agency piece link
  out to an external URL (a live case study, a GitHub repo, etc.). Reuses the existing `safeUrl()`
  validation already proven for every other link in the builder. Linked tiles render as
  `target="_blank" rel="noopener noreferrer"` (opens in a new tab, and the `noopener noreferrer`
  is a real security measure preventing the opened page from gaining a `window.opener` reference
  -- relevant here since the target is always an untrusted user-provided URL). Added a URL input
  to the gallery item row editor alongside the existing image/caption fields. Along the way, fixed
  a real small bug found while touching this code: the caption input's placeholder text was
  incorrectly pulling the "Image" field label instead of a proper "Caption" label -- added the
  missing label and fixed the placeholder.
- Added tests for both: a gallery item with an href renders as a real link with the correct
  security attributes, an item without one does not (checked per-item, not with a greedy
  whole-document match, which would give a false pass/fail depending on item order), and a
  malicious href is neutralized the same way every other link in the builder already is.
  `npm run validate` passes all 9 suites (614 tools).

# 0.5.107

- Website Builder: fixed 4 real bugs found through actual user testing of the merged feature.
  1. **Dark theme didn't apply.** `background`/`text` were baked into `DEFAULT_THEME` as explicit
     light-mode hex values, so `buildThemeCss()`'s mode-based fallback in `engine.js` never
     actually triggered once any spec existed -- switching to Dark only changed `surface`/`border`
     (the two properties computed unconditionally from `mode`), leaving the two most visually
     dominant colors stuck. Fixed by having the theme-mode toggle buttons also set `background`/
     `text` to the correct values for the newly selected mode, since neither has its own color
     picker yet.
  2. **A much bigger issue than initially reported: every nav link, hero/CTA button, and pricing
     button href in all 6 templates was broken**, not just the ones flagged as pointing "back to
     the builder as if it were a frame". Every template assumed short fixed anchors like
     `#work`/`#about`/`#services`, but every section actually gets an auto-generated unique id
     (e.g. `about-abc123-2`) -- the short anchors never matched anything, and a same-document
     anchor click resolving to nothing inside a sandboxed iframe is exactly the kind of edge case
     that can produce odd fallback navigation behavior. Fixed all 6 templates
     (`business`/`portfolio`/`landing`/`agency`/`restaurant`/`catalog`) by generating each
     referenced section's id once and reusing that same value consistently in the section's own
     `id`, the matching nav link's `href`, and any hero/CTA/pricing button pointing at it. Added a
     permanent regression test that renders every template and asserts every internal `href="#..."`
     anywhere in the page resolves to a real element id -- verified this test genuinely catches the
     bug class by running it against a deliberately reintroduced broken case first.
  3. **The prominent "My Name" text at the top of a generated site couldn't be edited.** The
     sidebar's "Site name" field only ever patched `site.name`; the navbar's displayed brand text
     comes from the separate `navigation.logoText` field, which the UI never exposed or kept in
     sync. Fixed by having the site-name input update both fields together.
  4. **There was no way to edit the footer or the navigation bar's links/CTA button at all.**
     Both are fixed, single, non-reorderable parts of every site (not entries in
     `spec.sections[]`), so they never appeared in the section manager list. Added `footer` and
     `navigation` entries to `content-schema.js`, generalized the section editor panel
     (`openSectionEditor`/`readEditorFields`) to a shared `editingTarget` concept covering
     sections, footer, and navigation uniformly, and added "Edit Navigation"/"Edit Footer" buttons
     to the sidebar.
- Added dedicated tests for all 4 fixes, including a full footer/navigation edit-then-undo
  round trip through `state.js`. `npm run validate` passes all 9 suites (614 tools).

# 0.5.106

- Website Builder: added real image upload to the Gallery section's individual items, completing
  image upload for all 3 image-capable sections (Hero and About got it in 0.5.105). Gallery items
  needed a genuinely different editor than the single-image case: each item now gets its own row
  (thumbnail + file picker + caption + remove button) with an "Add item" button, rather than the
  simple one-line-per-item text format used elsewhere in `content-schema.js` -- that format has no
  natural slot for a per-item file upload control. Reused the exact same `safeImageDataUrl()`
  validation (raster formats only, SVG deliberately excluded) and the same `fileToDataUrl()`
  helper already proven for Hero/About, rather than writing a second validation path. Verified a
  gallery can correctly mix uploaded and not-yet-uploaded items in the same list (uploaded items
  render as real `<img>`, others fall back to the existing placeholder) -- added as a dedicated
  test case, since this specific scenario (partial upload) wasn't covered by the single-image
  tests. Confirmed the 4 templates that use a gallery section (Portfolio, Agency, Restaurant,
  Catalog) still render correctly now that gallery items default to placeholders exactly as
  before. `npm run validate` passes all 9 suites (614 tools).

# 0.5.105

- Website Builder: added real image upload for Hero and About sections (the biggest practical gap
  left after Phase 2 -- the generator previously only had labeled placeholder tiles, never a real
  user photo). Designed and tested the safety layer first, before writing any UI or component code:
  `safeImageDataUrl()` in `render-utils.js` only trusts raster image data URLs (PNG/JPEG/GIF/WebP)
  up to ~2MB, deliberately rejecting `image/svg+xml` despite it being a genuine image format --
  SVG can embed `<script>` tags and event-handler attributes, a well-documented real XSS vector.
  Verified against real attack payloads before use: an SVG data URL with an `onload` handler, a
  `data:text/html` payload disguised with an image-sounding name, and an oversized value are all
  rejected; genuine PNG/JPEG data URLs are accepted. Updated `hero.js`, `about.js`, and
  `gallery.js` to render a real `<img>` when a valid image is present and fall back to the
  existing placeholder otherwise -- re-verified all three together against the same attack
  payloads combined, confirming nothing leaks into rendered output. Added upload UI to the section
  editor panel (file picker, live thumbnail preview, remove button, alt-text field for
  accessibility) with the exact same validation re-applied client-side for immediate feedback
  before a rejected file could reach state. Along the way, caught and removed a redundant unused
  `<label>` element the dispatcher was creating before handing off to the image field's own
  builder. Added dedicated tests for `safeImageDataUrl()` and for all 3 updated components against
  the same real attack payloads. `npm run validate` passes all 9 suites (614 tools).

# 0.5.104

- Website Builder V1, Phase 2: implemented the remaining 4 of 6 planned templates (Landing,
  Agency, Restaurant, Product Catalog), completing the original 6-template scope. Each composes
  the same 13 already-tested components differently (varying hero/testimonials variants, section
  order, and content) so the 6 generated sites feel meaningfully different rather than being one
  layout with swapped text. `catalog` is explicitly display-only per the original spec -- it reuses
  the `pricing` component as simple product cards (name/price/features/button) rather than
  inventing a separate products component, since that's exactly the shape a display-only listing
  needs. Added a dedicated regression test confirming the catalog template's output never contains
  checkout/payment/cart language, on top of re-running every existing safety check (XSS, AdSense-
  absence, lang/dir correctness) across all 6 templates in both languages. Wired all 4 new
  templates into the builder's template-picker UI. `SITE_TYPES` in `schema.js` already listed all
  6 site types from Phase 1, so no schema change was needed here. `npm run validate` passes all 9
  suites (614 tools).

# 0.5.103

- Added Website Builder V1, Phase 1 (`website-builder`, developer category): a 100% client-side,
  privacy-first static website builder. Scoped deliberately as a first phase (schema + 2 templates
  + export) per an explicit decision to de-risk this large feature rather than build all 6 planned
  templates at once. Architecture: `WebsiteSpec` (a serializable, versioned, validated JSON object)
  is the single source of truth; `validateWebsiteSpec()` never throws -- malformed/corrupted input
  (including from localStorage) is defaulted/corrected safely; `renderWebsite(spec)` is a pure,
  deterministic function turning any valid spec into a full HTML/CSS document, so a future AI layer
  only needs to produce a spec and hand it to the same renderer -- no AI code included in this
  phase. 13 reusable section components (navbar, hero, features, services, about, stats, gallery,
  testimonials, pricing, faq, contact, cta, footer), each independently tested against real XSS
  payloads (script tags, `onerror=`, `javascript:`/`data:`/`vbscript:` URIs) with zero found
  surviving into rendered output. 2 templates implemented (Business, Portfolio); Landing/Agency/
  Restaurant/Catalog remain for a later phase. Bounded undo/redo (30 steps), localStorage
  persistence with a schema version guard, and real multi-file ZIP export (not a renamed HTML
  blob) are all implemented and tested. The live preview renders in a `sandbox="allow-scripts"`
  iframe (explicitly without `allow-same-origin`) so generated site content can never reach the
  parent Adawaty page. Exported sites never include Adawaty's AdSense script or any tracking --
  verified with a dedicated regression test. Registered via the existing `interactive: true`
  tool-definition pattern (the same mechanism already used for other workspace-style tools),
  so it appears correctly in the catalogue/search/category system without forcing a complex
  visual editor into the generic form/result tool-page template.
- Removed `visual-pdf-editor` entirely, per explicit site owner request (not currently needed, not
  working as intended): deleted its source files (`src/product/visual-pdf-editor.js`,
  `src/css/visual-pdf-editor.css`, `src/product/definitions/visual-pdf-editor-tool.js`), its
  manually-authored page (`tools/visual-pdf-editor/`), and its registration in
  `tool-definitions.js`. Added `visual-pdf-editor` to `retired-tool-ids.js` so it can't be
  accidentally re-added without a deliberate decision. Fixed 2 test assertions in
  `tests/product/tools.integration.mjs` that had hardcoded assumptions specific to this tool
  (generalized the interactive-tool page check to work for any interactive tool's own script,
  and removed the tool-specific assertion block entirely). Verified no other page linked to it.
  `npm run validate` passes all 8 suites (613 tools).

# 0.5.102

- Fixed a real bilingual bug reported with a live screenshot: on every tool page, the H1 title,
  description, and note were hardcoded to Arabic only in `scripts/generate-product-pages.mjs`
  (never had an English version generated at all), so switching the site language to English left
  these three elements stuck in Arabic while everything else on the page (nav, buttons, related
  tools) correctly switched. Fixed by generating both languages into the same
  `<span data-copy="ar">`/`<span data-copy="en">` structure already used correctly elsewhere on
  the same page (e.g. the related-tools section), reusing the existing generic CSS toggle rule --
  no CSS or client-side JS changes needed. Verified on the exact reported page
  (`compress-image-to-target-size`) and spot-checked several others after regenerating all 614
  pages; `npm run validate` passes all 8 suites.

# 0.5.101

- Added a private browser-side SEO checker for titles, descriptions, headings, images, links, canonical and social metadata.
- Prioritized high-demand tools in the catalogue and grouped complementary workflows beside each other.
- Kept the existing contextual related-tools recommendations without adding duplicate interface sections.

# 0.5.100

- Localized browser-tab titles for comparison, all-tools and category pages when English is active.
- Updated titles immediately when visitors switch languages without reloading the page.
- Added regression coverage for localized catalogue and roundup document titles.

# 0.5.99

- Fixed English-mode Arabic leaks in related tools, input units, placeholders and all comparison pages including the iLovePDF alternative.
- Added bilingual roundup navigation and a regression audit for English metadata.
- Added Password Breach Checker, SRI Hash Generator and CSP Header Generator to Security & Network tools.

# 0.5.98

- Added target-size image compression with custom KB input and dedicated 20, 50, 100, 200 and 500 KB tools.
- Added iterative quality search with automatic dimension reduction for strict upload limits.
- Added deterministic target normalization, preset and resize-scale contracts.

# 0.5.97

- Added AVIF to PNG, JFIF to JPG, BMP to JPG/PNG and TIFF to JPG/PNG converters.
- Used native browser image decoding where supported and the existing local FFmpeg runtime for TIFF.
- Added deterministic conversion-pair and TIFF output-profile contracts.

# 0.5.96

- Added dedicated JPG to PDF, PNG to PDF, PDF to JPG and PDF to PNG pages for high-intent searches.
- Reused the existing tested PDF/image engines rather than duplicating conversion logic.
- Added contracts for dedicated IDs and format-specific input shapes.

# 0.5.95

- Added six dedicated video converters for MOV, MKV, AVI and WebM to MP4 plus MP4 to WebM and MOV.
- Reused the existing private FFmpeg runtime with fast, compatible H.264/AAC and VP9/Opus output profiles.
- Added deterministic conversion-pair and codec-profile contracts.

# 0.5.94

- Added six dedicated audio converters: WAV to MP3, MP3 to WAV, M4A to MP3, FLAC to MP3, OGG to MP3 and OPUS to MP3.
- Added selectable MP3 bitrate while reusing the existing private in-browser FFmpeg runtime.
- Added deterministic conversion-pair and bitrate validation contracts.

# 0.5.93

- Added six dedicated, high-demand image conversion pages for JPG, PNG and WebP in both directions.
- Reused the existing private browser image pipeline with no new dependency or duplicated processing engine.
- Added deterministic contracts for conversion slugs and pair uniqueness.

# 0.5.92

- Added five high-demand browser-side audio tools: MP4 to MP3, noise remover, vocal remover, audio normalizer and bass booster.
- Reused the existing FFmpeg runtime so media remains on the user's device and no dependency was added.
- Added deterministic contracts for noise-reduction and bass-boost filter boundaries.

# 0.5.91

- Added five browser-side GIF tools: compressor, speed changer, resizer, GIF to MP4, and animation reverser.
- Reused the deployed FFmpeg runtime with optimized palette generation for GIF output.
- Added deterministic sizing and speed-boundary contracts.

# 0.5.90

- Added five browser-side ebook/document tools: EPUB to PDF, PDF to EPUB, EPUB to TXT, HTML to PDF, and PDF to CSV.
- Reused the existing ZIP, PDF rendering and table extraction engines with no new dependency.
- Added deterministic HTML text, CSV and text-wrapping contracts.

# 0.5.89

- Added five browser-side data/document converters: Excel to JSON, JSON to Excel, Excel to HTML, Word to HTML, and PowerPoint to TXT.
- Reused the existing SheetJS, Mammoth and Office ZIP runtimes without adding dependencies.
- Added deterministic JSON normalization, HTML-table and slide-text contracts.

# 0.5.88

- Added five browser-side Office tools in one release: Excel compressor, Word and PowerPoint image extractors, Word to TXT, and PowerPoint to JPG.
- Reused the existing Office ZIP, image compression and slide rendering pipelines to keep the bundle lightweight.
- Added deterministic Word XML text extraction coverage.

# 0.5.87

- Added a private browser-side Word compressor for DOCX documents.
- Reused the tested Office image compression profiles while preserving the DOCX document structure.
- Added deterministic Word media-path contract coverage.

# 0.5.86

- Added a private browser-side PowerPoint compressor for PPTX presentations.
- Added light, balanced and strong image recompression profiles with safe package-level DEFLATE compression.
- Added deterministic image sizing, MIME recognition and compression-setting contracts.

# 0.5.85

- Added a private browser-side PowerPoint to PDF converter for PPTX presentations.
- Added natural slide ordering, slide text extraction, primary-image recovery and landscape PDF rendering.
- Added deterministic XML entity, text, media relationship and slide ordering contracts.

## 0.5.77 — Subtitle Burner, likely the highest-demand remaining Video gap (August 2026)

Continued Video Tools by search demand ("add subtitles to video" / "burn in subtitles" is a
consistently high-volume query).

- Checked `subtitle`, `video-brightness`, `video-contrast` first -- all confirmed missing;
  subtitle burn-in picked as the clear highest-demand of the three.
- **Confirmed `ffmpeg`'s `subtitles` filter is properly backed by `libass`** in this environment
  (`--enable-libass` present in the build configuration) before assuming it would work.
- **Verified with the same OCR technique as `video-reverse` (0.5.74), reading actual burned-in
  text rather than inferring from a successful exit code**: created a real 2-line SRT file, burned
  it into a real test video with the exact command the tool generates, extracted frames at each
  subtitle's timestamp, and used `tesseract` to confirm the correct line of text was genuinely
  present in the video pixels at the correct time (not just that the command ran without error).
  An initial test against a busy `testsrc` pattern background returned no OCR text at all; traced
  this to the background pattern interfering with text recognition, not a real failure -- retested
  against a plain background and got clean, correct OCR reads, confirming the underlying subtitle
  rendering was correct all along.
- **A real architectural finding**: the existing `processMediaFiles` helper validates every input
  as a genuine audio/video file, so it can't accept a plain-text `.srt` subtitle file. Rather than
  work around this awkwardly, exported the underlying `getRuntime()` from
  `src/product/ffmpeg-processing.js` (previously private) so this tool can write the video and the
  subtitle text to ffmpeg's virtual filesystem directly, while still reusing the same cached
  ffmpeg.wasm runtime instance as every other video tool (avoiding a second, wasteful WASM load if
  a user runs another video tool in the same session).
- `subtitle-burn-in`: takes a video + an `.srt` file + a font size, permanently burns the subtitle
  text into the video image via `libass`. Clearly notes in its own description that burned-in
  subtitles can't be toggled off afterward, unlike a separate subtitle track.
- New file: `src/product/definitions/subtitle-burn-tool.js`, registered in `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites (539 tools total, 606 unique tool ids across
  94 definition files); confirmed the new page renders with the correct Arabic title.

---
## 0.5.76 — PDF Grayscale Converter, verified at 3 independent layers (August 2026)

Continued PDF quick wins by search demand ("convert PDF to grayscale/black and white" for
print-cost savings is a genuine, common need).

- Checked `grayscale-pdf` first — confirmed missing.
- **Verified the render-grayscale-rebuild pipeline at three independent layers before writing
  any tool code**, the most thorough verification chain used this session:
  1. Generated a real PDF with distinct red/blue/green rectangles, rendered it with `pdfjs-dist`
     (already a project dependency), and confirmed by direct pixel scan that all three colors
     were genuinely present in the rendered output.
  2. Applied the exact grayscale conversion (standard luminosity formula) and rebuilt a PDF the
     same way the tool does, using `pdf-lib`.
  3. Re-rendered that *output* PDF with a third library, **PyMuPDF, completely unrelated to
     either `pdfjs-dist` or `pdf-lib`**, and confirmed zero color saturation remained anywhere in
     the final result -- not inferring correctness from the pipeline's own tools, but checking the
     final artifact with an independent party.
- `grayscale-pdf`: renders every page via `pdfjs-dist`, converts to grayscale, and rebuilds the
  document with `pdf-lib` -- reusing the exact same architecture as `txt-to-pdf` (0.5.75). Same
  disclosed tradeoff, clearly noted in the tool's own description: pages become images, so
  original text is no longer selectable or searchable after conversion.
- New file: `src/product/definitions/pdf-grayscale-tool.js`, registered in `tool-definitions.js`.
  Takes a file input, so (like `pdf-image-extractor`) it's naturally excluded from the test
  harness's auto-execution without needing a `browserOnlyTools` entry.
- Verified: `npm run validate` passes all 7 suites (538 tools total, 605 unique tool ids across
  93 definition files); confirmed the new page renders with the correct Arabic title.

---
## 0.5.75 — Text to PDF (with genuine Arabic support) and Video Looper (August 2026)

Continued PDF and Video quick wins by search demand.

- **`txt-to-pdf`: found and solved a real bilingual-audience problem before shipping.**
  `pdf-lib`'s built-in fonts (`StandardFonts.Helvetica` etc.) use WinAnsi encoding and throw
  immediately on any Arabic character -- confirmed directly (`WinAnsi cannot encode "م"`). Even
  embedding a custom Arabic font via `@pdf-lib/fontkit` wouldn't fully solve it: `pdf-lib` has no
  text-shaping engine, so Arabic letters would render disconnected and without correct right-to-
  left reordering, producing garbled output. Raised this directly with the site owner rather than
  quietly shipping English-only or attempting a fragile custom-shaping workaround. **Solution**:
  discovered the codebase already has a proven pattern for exactly this
  (`pdf-editor-tools.js`'s `renderTextPng`) -- render text onto a real `<canvas>` using the
  browser's own native text engine (which already shapes and reorders Arabic correctly, being the
  same engine that renders every Arabic webpage), export as PNG, embed the PNG as a full page
  image via `pdf-lib`. Extended this proven single-line approach to full paragraph word-wrap
  (canvas `measureText`, matching the wrapping pattern used across many tools this session) and
  multi-page pagination. Clearly disclosed the real tradeoff in the tool's own note: pages are
  images, so the resulting text is not selectable or searchable -- a deliberate, disclosed choice
  in exchange for correct Arabic rendering, not a hidden limitation.
- **`video-loop`**: verified the exact `-stream_loop`/`-c copy` command against real ffmpeg --
  a 2-second source video with `times=3` (2 extra loops) produced a 6.04-second output, matching
  the expected ~3x duration.
- Because `txt-to-pdf` genuinely requires real DOM canvas APIs (`document.createElement`) to
  render Arabic correctly, it cannot run in the Node test harness -- added to the existing
  `browserOnlyTools` exclusion set in `tests/product/tool-user-journeys.integration.mjs`
  (the same set already used for `html-to-markdown-converter` and other DOM-dependent tools),
  with a comment explaining why.
- New files: `src/product/definitions/text-to-pdf-tool.js`; `video-loop` added to the existing
  `src/product/definitions/video-extra-tools.js`.
- Proactively recomputed and updated the tool-count assertions (including the corrected
  `browserOnlyTools` set) before running validate.
- Verified: `npm run validate` passes all 7 suites (537 tools total, 604 unique tool ids across
  92 definition files); confirmed both new pages render with correct Arabic titles.

---
## 0.5.74 — Video Reverser, verified with an unambiguous OCR-based test (August 2026)

Continued Video Tools by search demand ("reverse video" is a commonly searched effect).

- Checked `video-reverse`, `video-speed`, `subtitle`, `video-loop`, `video-trim`,
  `video-brightness` first: `video-speed` and `video-trim` already existed (from a separate
  parallel work session on this repo); `video-reverse` confirmed genuinely missing.
- **Verified the ffmpeg `reverse`/`areverse` filters with an unambiguous, directly-readable
  test** rather than an indirect pixel-diff: generated a real test video with a visible
  `drawtext` overlay showing the literal frame number on each frame ("FRAME 0", "FRAME 1", ...),
  reversed it with the exact command the tool generates, then used OCR (`tesseract`) to read the
  actual text in the first frame of each version. The original's first frame read "FRAME 0"; the
  reversed version's first frame read "FRAME 19" (the real last frame of the 20-frame source) --
  definitive, human-readable proof of correct frame-order reversal, not an inference from
  aggregate pixel differences.
- `video-reverse`: reverses both video frames and audio (`-vf reverse -af areverse`) for a full
  play-backward effect. Added directly to the existing `src/product/definitions/video-extra-
  tools.js` (alongside `video-rotate`/`video-crop`/`video-merge`/`video-watermark`) rather than a
  new file, since it's a natural sibling of those.
- Verified: `npm run validate` passes all 7 suites (535 tools total, 602 unique tool ids across
  91 definition files); confirmed the new page renders with the correct Arabic title.

---
## 0.5.73 — PDF Image Extractor shipped; redact-pdf deliberately deferred for a real safety reason (August 2026)

Continued the PDF "quick wins" list (0.5.61 classification) by highest search demand.

- **`redact-pdf`: investigated, then deliberately NOT shipped, a genuine safety finding, not a
  feasibility limit.** Tested drawing a black rectangle over text in a real PDF with `pdf-lib` --
  it renders correctly, but independently confirmed with `pypdf` that the covered text remains
  **fully extractable** underneath the visual overlay (copy-paste or programmatic extraction
  still returns the "hidden" text in full). This is the exact well-documented, real-world PDF
  redaction failure mode responsible for actual data leaks (sensitive numbers, medical/legal
  content) when people trust a "black box" as if it were removal. Shipping this under the name
  "Redact PDF" would give users false confidence that sensitive information was actually removed.
  Raised this directly with the site owner rather than silently picking a naming workaround or
  quietly shipping it; the owner's decision was to skip it entirely for now rather than ship a
  misleadingly-named cover-up tool, since genuine redaction (actually stripping the underlying
  content stream in the covered region, not just drawing over it) needs meaningfully more time.
  Recorded in `docs/ROADMAP.md` so this isn't re-attempted carelessly later.
- **`extract-images-pdf`: investigated and shipped.** Used `pdfjs-dist` (already a project
  dependency) to walk each page's operator list for `paintImageXObject`/`paintJpegXObject` calls
  and pull the referenced image object's raw pixel data. **Verified the full pipeline
  byte-for-byte before writing the tool**: generated a real PDF with a genuinely embedded image,
  extracted its raw pixel bytes via PDF.js, and confirmed those bytes exactly matched (byte-for-
  byte, e.g. pixel `(253, 0, 0)` in both) an independent Python/Pillow read of the original source
  image -- not just "the extraction ran without erroring," but the actual pixel values verified
  correct against a source outside the extraction pipeline itself.
- `extract-images-pdf`: walks every page, extracts every embedded image, converts PDF.js's raw
  `RGB_24BPP`/`RGBA_32BPP` pixel formats to canvas-ready RGBA, and packages every image as PNG
  files in one ZIP (reusing the existing `jszip` CDN pattern already used elsewhere in
  `pdf-document-tools.js`). Rare 1-bit monochrome images (`GRAYSCALE_1BPP`, mostly found in
  pure black-and-white scans) are explicitly not supported yet rather than silently mishandled --
  noted clearly in the tool's own description.
- New file: `src/product/definitions/pdf-image-extractor-tool.js`, registered in
  `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites (534 tools total, 601 unique tool ids across
  91 definition files); confirmed the new page renders with the correct Arabic title.

---
## 0.5.72 — Age Calculator, one of the single highest-demand calculator queries globally (August 2026)

Stepped away from Security & Encoding briefly to pick up an unmistakably high-demand gap in a
different category, per the ongoing "highest search demand" priority.

- Checked `age-calculator` first — the 3 substring matches returned (`percentage-calculator`,
  `quiz-average-calculator`, `mortgage-calculator`) were all false positives from "age" appearing
  inside longer words (percent**age**, avera**ge**, mortg**age**), not real age calculators.
  Double-checked with `birthday`, `date-of-birth`, and `how old` to confirm genuinely missing --
  only the existing `birthday-countdown-calculator` came up, which counts days *to* the next
  birthday, a different calculation from computing current age *from* a birth date.
- Designed and unit-tested the year/month/day age-difference algorithm with real edge cases before
  writing the tool: an exact-birthday case (26y/0m/0d), the day-before-a-birthday case (correctly
  borrows from the previous month's actual day count), and a leap-day birth date (February 29)
  compared against a non-leap reference year -- all verified against manual hand-calculation
  before being wired in, then re-verified using the exact UTC date methods
  (`getUTCFullYear`/`getUTCMonth`/`getUTCDate`) the codebase's existing date tools already use, to
  avoid the timezone bugs that plain local-time `Date` math is prone to.
- Added directly to the existing `src/product/definitions/date-time.js` (reusing its established
  `parseUtcDate`/`dateInput`/`result` helpers) rather than a new file, since it belongs naturally
  alongside the existing `birthday-countdown-calculator`.
- `age-calculator`: years/months/days from a birth date to today (or any other chosen reference
  date), with total-days-lived also shown; validates that the reference date isn't before the
  birth date.
- Verified: `npm run validate` passes all 7 suites (600 unique tool ids across 90 definition
  files, up from 599); confirmed the new page renders with the correct Arabic title and the
  calculation logic produces exactly the pre-verified expected output when executed directly.

---
## 0.5.71 — File Signature/Type Detector, and a real HEIC-vs-MP4 bug caught by testing with real files (August 2026)

Continued Security & Encoding with `file-signature-viewer`, generalizing the magic-byte detection
approach already proven in `image-validator` (0.5.63) to cover common file types broadly, not
just images — picked for genuine "what file type is this" search demand.

- Checked `file-signature`, `magic-number`, `mime-detector`, `file-type-detector` first — all
  confirmed missing.
- **Caught and fixed a real bug during testing, not written from memory of the spec**: tested the
  signature database against a full set of real files already used elsewhere in this session's
  testing (genuine PDF, PNG, JPEG, GZIP, ZIP files, plus a freshly-generated real `.xlsx` and the
  real HEIC file from 0.5.64/0.5.67). The real HEIC file was **misidentified as an MP4 video**:
  HEIC/HEIF and MP4 share the exact same ISO-BMFF `ftyp` container structure at the same byte
  offsets, and the file's actual brand string turned out to be `mif1` (a generic HEIF "still
  image" brand), not the more commonly assumed `heic` string the first version only checked for.
  Fixed by widening the accepted brand list to the full real HEIF specification set (`heic`,
  `heix`, `mif1`, `msf1`, `heim`, `heis`, `hevc`, `hevx`) and re-verified all 7 test files
  (including the same real HEIC file, correctly identified this time) before shipping. Also
  confirmed the real `.xlsx` test file correctly reports as a ZIP archive, since Office documents
  genuinely are ZIP containers internally — documented this clearly in the tool's own note rather
  than letting it look like a false positive.
- Pre-executed the actual tool's `process()` function (not just the standalone algorithm) against
  4 real byte samples, including the HEIC-vs-MP4 disambiguation case, before registering anything.
- New file: `src/product/definitions/file-signature-tool.js`, registered in `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites (533 tools total, 599 unique tool ids across
  90 definition files); confirmed the new page renders with the correct Arabic title.

---
## 0.5.70 — bcrypt hash generator/verifier, and a real test-harness gap discovered along the way (August 2026)

Continued Security & Encoding with `bcrypt-generator`, a high-demand developer tool for testing
password-hashing systems (distinct from the AES tool: bcrypt is specifically for one-way password
storage, not reversible encryption).

- Researched before adding a new dependency: `bcryptjs` (4.8M downloads/month per npm, zero
  native dependencies, API-compatible with the native Node `bcrypt` package).
- **Verified bidirectional cross-compatibility with an independent library**, the same standard
  used for AES/TOTP: generated a hash with `bcryptjs` and confirmed Python's separate `bcrypt`
  package both accepts the correct password and rejects a wrong one against it, then did the
  reverse (hashed with Python, verified with `bcryptjs`) — both directions matched. Along the way,
  an initial test with a password containing a backslash (`B4c0/\/`) appeared to fail cross-
  verification; traced this to the test string itself being parsed into two genuinely different
  byte sequences by JS vs Python's differing escape-sequence handling, not a library bug — re-ran
  with an unambiguous password and confirmed full compatibility.
- **Caught a real CDN-loading pitfall before it shipped**: `bcryptjs`'s plain ESM entry
  (`index.js`) has an unconditional `import nodeCrypto from "crypto"` at the top, which cannot
  load in a browser at all. Used the UMD build specifically
  (`bcryptjs@3.0.3/umd/index.js/+esm`), which detects its environment instead, and additionally
  wired `bcrypt.setRandomFallback()` explicitly to `crypto.getRandomValues` (identical in Node and
  every real browser) rather than relying on the library's own environment-detection branch at
  all -- removing that as a source of uncertainty entirely.
- **Found and fixed a real gap in the test harness itself**: `bcrypt-generator` is the first
  *non-file* tool in this whole session to dynamically `import()` a CDN module at runtime. Every
  earlier CDN-dependent tool (`piexifjs`, `pdf-lib`, `heic2any`, `pdf-encrypt-lite`) happens to
  require a file input, which already excludes it from the test harness's auto-execution (no real
  `File` object to synthesize) -- so this specific failure mode never surfaced before. Node's
  default ESM loader only supports `file:`/`data:` schemes for dynamic `import()`, not `https:`,
  so the harness's attempt to actually execute the tool failed with
  `Only URLs with a scheme in: file and data are supported`. This is a genuine Node-vs-browser
  environment gap, not a bug in the tool -- added `bcrypt-generator` to the existing
  `browserOnlyTools` exclusion set in `tests/product/tool-user-journeys.integration.mjs` (the same
  set already used for DOM-only tools like `html-to-markdown-converter`), with a comment
  explaining why, so a future CDN-dependent non-file tool doesn't need to rediscover this.
- `bcrypt-generator`: two modes (generate a new hash at a chosen cost factor 4-14, or verify a
  password against an existing hash), clearly noting 72-byte input length limit and cross-
  compatibility with standard bcrypt implementations in other languages.
- Added to the existing `src/product/definitions/security-encoding-extra-tools.js`.
- Proactively recomputed and updated the tool-count assertions (including the corrected
  `browserOnlyTools` set) before running validate.
- Verified: `npm run validate` passes all 7 suites (532 tools total, 598 unique tool ids across
  89 definition files); confirmed the new page renders with the correct Arabic title.

---
## 0.5.69 — AES text encryption/decryption, picked specifically for high search demand (August 2026)

Continued Security & Encoding, picking `aes-encrypt`/`aes-decrypt` specifically because
"encrypt text online" style tools carry genuinely high general search demand (unlike some of the
more niche remaining items like SSH key fingerprinting), per the site owner's request to keep
prioritizing by real demand rather than working strictly in catalogue order.

- Checked `npm run list:tools -- aes-encrypt` and `-- aes-decrypt` first, before writing anything
  — both confirmed missing.
- **Verified two ways before shipping, the strongest combination used yet**:
  1. A full password-based encrypt-then-decrypt round trip correctly recovers the original text,
     and correctly rejects a wrong password (confirmed via a real thrown error, not a silent
     wrong-output failure).
  2. The raw AES-256-GCM primitive itself (fixed key and IV, bypassing password derivation
     entirely) was cross-checked against Python's independent `cryptography` library using
     byte-for-byte identical inputs — **the ciphertext+tag output matched exactly**, the same
     verification standard as the TOTP-vs-RFC-6238 check in 0.5.68, applied here against a
     library instead of a published spec vector.
- Built as one combined tool (encrypt/decrypt mode selector) rather than two separate catalogue
  entries, matching the established `base64-encoder-decoder`/`base32-encoder-decoder` pattern —
  more useful in practice, since it lets someone immediately verify their own encryption by
  switching modes.
- `aes-encryption-tool`: AES-256-GCM with a PBKDF2-derived key (100,000 iterations, SHA-256) from
  a user-supplied password — the standard, safe way to do password-based symmetric encryption with
  Web Crypto (no raw key entry needed, no new dependency). Salt and IV are randomly generated per
  encryption and bundled into one Base64 package with the ciphertext, so decrypting only needs the
  package and the original password.
- Added to the existing `src/product/definitions/security-encoding-extra-tools.js` from 0.5.68.
- Proactively recomputed and updated the tool-count assertions before running validate.
- Verified: `npm run validate` passes all 7 suites (531 tools total, 597 unique tool ids across
  89 definition files); confirmed the new page renders with the correct Arabic title.

---
## 0.5.68 — Security & Encoding: HMAC, Base32, CRC32, TOTP, PIN generator (August 2026)

Pivoted to Security & Encoding (Part 10, 100 catalogue items), identified earlier as the largest
gap of any fully-in-scope category (only 10 tools live against 100 catalogue items, and every one
of them is pure client-side JS -- no AI, no backend).

- Checked existing coverage first, before writing anything: `hash-generator` (MD5/SHA),
  `jwt-decoder`/`jwt-encoder`/`jwt-inspector`, `password-generator`, `uuid-generator`, and
  `base64-encoder-decoder` all already existed. `hmac-generator`, Base32 encode/decode, CRC32,
  OTP/TOTP, and PIN generation were all genuinely missing.
- **Every algorithm was verified against an independent, authoritative reference before being
  wired into a tool** -- the strongest verification standard used yet this session:
  - **HMAC-SHA256**: reused the exact Web Crypto pattern already proven for `jwt-encoder`.
  - **Base32**: verified byte-for-byte identical output to Python's standard-library
    `base64.b32encode` for a real test string.
  - **CRC32**: verified against both a well-known published reference value *and* Python's
    independent `zlib.crc32`, for the exact string "The quick brown fox jumps over the lazy dog"
    -- both matched `414fa339` precisely.
  - **TOTP**: verified against **RFC 6238's own officially published test vector** (secret
    `GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ`, time=59s, 8 digits, SHA-1) -- produced `94287082`,
    matching the standard's specification exactly. This is the highest-confidence verification
    method used in this session: matching the spec's own reference output, not just a
    self-consistent round trip.
- 5 new tools, zero new dependencies (Web Crypto API + hand-verified pure-JS algorithms):
  - `hmac-generator` — HMAC-SHA1/256/384/512 for a message + secret key.
  - `base32-encoder-decoder` — RFC 4648 Base32, the format used in most 2FA app secret keys.
  - `crc32-calculator` — the IEEE 802.3 checksum used in ZIP files and network protocols,
    clearly labeled as non-cryptographic (error detection only, not tamper-proof).
  - `otp-generator` — generates a live TOTP code from a Base32 secret, the same method apps like
    Google Authenticator use, with a live "seconds remaining" countdown in the result.
  - `pin-generator` — cryptographically random numeric PIN, 3-12 digits.
- New file: `src/product/definitions/security-encoding-extra-tools.js`, registered in
  `tool-definitions.js`, using the existing `security-network` category.
- Proactively recomputed and updated the tool-count assertions before running validate.
- Verified: `npm run validate` passes all 7 suites (530 tools total, 596 unique tool ids across
  89 definition files); confirmed all 5 new pages render with correct Arabic titles.

---
## 0.5.67 — Process fix: check first, write code second; 2 smart image tools shipped (August 2026)

- **Process correction**: caught by the site owner mid-session. The `svg-to-png` duplicate in
  0.5.66 was found via `npm run list:tools` only *after* its full implementation was already
  written -- the check happened right before registering, not before writing any code at all.
  That's real wasted effort even though nothing duplicate ever shipped. From this entry onward,
  the check runs first, before opening a new file or writing a line of tool code, not as a final
  gate before registration.
- Applied immediately: checked `auto-rotate`, `smart-crop`, `auto-crop`,
  `perspective-correction`, `deskew`, `straighten` via `list-tool-ids` *before* deciding what to
  build, confirming all 6 genuinely missing before writing anything.
- Picked the 2 with real, verifiable feasibility (not "smart"/AI-implied despite the catalogue's
  naming) and skipped the rest for now:
  - `auto-rotate-image`: **not** AI-based despite the "auto" framing -- reads the standard EXIF
    Orientation tag (a well-documented 8-value spec) via the already-integrated `piexifjs` and
    applies the corresponding rotation/flip. Verified the full 1-8 orientation-to-transform
    mapping against the spec directly (e.g. orientation 6, the common case for phone photos shot
    in portrait, correctly maps to a 90-degree rotation with no flip) before writing the tool.
  - `auto-crop-image`: scans inward from each edge to find the bounding box of non-background
    content (using the top-left corner as the background color reference). Verified with a real
    synthetic test image (a 10x10 red square on a 20x20 white background) -- detected bounds
    matched the expected box exactly (top=5, bottom=14, left=5, right=14).
  - Deliberately skipped `smart-crop` (implies genuine saliency/content-importance detection,
    likely AI-dependent), `perspective-correction` (needs a UX decision for how the user specifies
    the 4 corners), and `deskew-image`/`straighten-image` (auto angle-detection is a meaningfully
    harder problem than manual rotation, which already exists as `video-rotate`'s image
    equivalent) -- not attempted rather than shipped as a shaky approximation.
- New file: `src/product/definitions/image-smart-tools.js`, registered in `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites (525 tools total, 591 unique tool ids across
  88 definition files); confirmed both new pages render with correct Arabic titles.

---
## 0.5.66 — 4 image quality detector tools: sharpness, blur, noise, histogram (August 2026)

Note: this session's `git pull` picked up `avif-to-jpg-converter` (0.5.65) from a separate,
parallel work session on this same repo (matching quality bar and conventions -- reasoned through
the asymmetric AVIF encode/decode browser-support gap before shipping only the decode direction).
Not authored in this session, mentioned here for continuity since it landed between this entry
and the previous one.

- Continued the Image "needs investigation" list from the 0.5.62 classification. All 4 detector
  algorithms are pure canvas pixel-math with no browser-only Worker/WASM dependency (unlike HEIC/
  AVIF), so -- unlike those -- they were fully unit-tested with real discriminating test data
  before being wired into tool definitions:
  - **Sharpness**: Laplacian-variance focus measure (a standard, well-documented technique).
    Verified a high-contrast checkerboard test image scores variance ~1,040,400 while a flat
    uniform-color image scores exactly 0 -- correctly and dramatically discriminates sharp from
    flat.
  - **Blur**: same underlying measurement as sharpness, with a simplified yes/no threshold instead
    of a raw score, for a more direct answer to "is this blurry".
  - **Noise**: average absolute difference between horizontally-adjacent pixels (a simple, real
    noise proxy). Verified a clean flat-gray test image scores 0.00 while a randomly-perturbed
    version of the same image scores 19.44 -- correctly discriminates clean from noisy.
  - **Histogram**: standard per-channel (R/G/B) value-distribution chart, rendered as a downloadable
    PNG image rather than just numbers.
- **Found and avoided a real duplicate before it shipped**: `svg-to-png` (initially planned
  alongside the 4 detectors) turned out to already exist as `svg-to-png-converter` in
  `web-utility-tools-2.js` -- and the existing version is more complete (lets the user specify
  custom output width/height, mine would have only used the SVG's native size). Caught via
  `npm run list:tools -- svg-to-png`, removed before registering anything.
- **Corrected my own search methodology while investigating this**: `list-tool-ids.mjs` does plain
  substring matching, not regex OR -- an earlier search for `"svg-to-png\|png-to-svg\|svg"` as one
  combined string silently matched nothing (since that literal string with backslash-pipes isn't
  a substring of anything), which is exactly how the `svg-to-png-converter` duplicate almost
  happened. Correct usage is one separate search call per term. Worth remembering for future
  batches -- documented in `docs/ROADMAP.md`.
- 4 new tools in a new file: `src/product/definitions/image-detector-tools.js`, registered in
  `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites (523 tools total, 589 unique tool ids across
  87 definition files); confirmed all 4 new pages render with correct Arabic titles.

---
## 0.5.65 — AVIF to JPG: a genuine zero-dependency win found through research, not assumption (August 2026)

Continuing the search-demand-priority Image work.

- Researched AVIF browser support before building anything, rather than assuming both directions
  of the conversion pair are equally hard (or equally easy): AVIF **decode** has been natively
  supported by every major browser engine since roughly 2020-2023 (Chrome 85+, Firefox 93+, Safari
  16.4+) via the standard `<img>`/`createImageBitmap` pipeline. AVIF **encode**
  (`canvas.toBlob('image/avif')`) is still genuinely inconsistent across browsers as of 2026 --
  solid in Chrome, gaps in Firefox/Safari per multiple current sources.
- **This asymmetry meant one direction was a genuine zero-dependency quick win**: confirmed the
  existing `decodeImage()`/`renderImage()` helpers already used throughout `image-processing.js`
  have no format-specific gating (just checks `file.type.startsWith('image/')`, then uses the
  standard `<img>` decode path) -- meaning AVIF *input* already works through entirely existing,
  already-tested infrastructure, no new library needed.
- Shipped `avif-to-jpg-converter` (`src/product/definitions/avif-converter-tool.js`) as a
  dedicated tool (matching the existing `heic-to-jpg-converter` pattern, not folded into the
  shared generic `image-format-converter`, to avoid touching a helper many other tools depend on).
  Deliberately did **not** build `jpg-to-avif` alongside it, given the encode-side browser support
  gaps -- same "the two directions of a conversion pair aren't equally easy" lesson already
  applied to SVG-to-PNG/PNG-to-SVG in the original classification.
- Verified: `npm run validate` passes all 7 suites (519 tools total, 585 unique tool ids across
  86 definition files); confirmed the new page renders with the correct Arabic title.

---
## 0.5.64 — HEIC to PNG: a correction found while starting the batch, and the first tool shipped without full sandbox verification (August 2026)

Picked HEIC-to-JPG as the highest-search-demand remaining Image gap (iPhone's default photo
format, a very common compatibility pain point) per the site owner's request to prioritize search
volume.

- **Correction found immediately via `npm run list:tools -- heic`**: `heic-to-jpg` was
  miscategorized as "needs investigation" in the 0.5.62 classification -- it was already live as
  `heic-to-jpg-converter` in `document-media-tools.js`, using `heic2any` (a real CDN dependency
  already shipped, previously unnoticed in the classification pass). Exactly the failure mode
  `list-tool-ids.mjs` was built to catch, and it did.
- **A genuine sandbox limitation, not a documentation error this time**: investigated both major
  HEIC libraries (`heic2any`, the newer `heic-to`) to add the missing `heic-to-png` alongside the
  existing JPG converter. Downloaded a real HEIC file from libheif's own GitHub repo, verified it
  as authentic via `file`, and independently decoded it with ImageMagick/libheif as ground truth
  (1280x854). Both libraries hit a hard wall in Node: `heic-to` throws `Worker is not defined`,
  `heic2any` throws `window is not defined` -- both genuinely require browser-only
  `Worker`/`Blob`-URL APIs with no viable Node polyfill (confirmed by trying `worker_threads.Worker`
  directly, which fails differently since it expects file paths, not `blob:` URLs).
- **Disclosed this limitation directly and got an explicit decision from the site owner**: ship
  `heic-to-png-converter` using the same already-proven-in-production `heic2any` engine as the
  existing JPG converter (reusing its exact `loadHeic2Any()` helper, no second dependency), with
  the owner testing it personally in a real browser rather than blocking on a sandbox constraint.
  This is the first tool in this session shipped without the usual full independent-tool
  verification -- explicitly flagged as such, not silently skipped.
- New tool: `heic-to-png-converter` in `document-media-tools.js` (same file as the existing
  `heic-to-jpg-converter`, for consistency and to share the one HEIC engine).
- Corrected the 0.5.62 classification in `docs/ROADMAP.md` to remove the false "needs
  investigation" status for HEIC and document the full finding for future reference.
- Verified: `npm run validate` passes all 7 suites (518 tools total, 584 unique tool ids across
  85 definition files); confirmed the new page renders with the correct Arabic title. **Pixel-
  level decode correctness for `heic-to-png-converter` specifically has not been independently
  verified and awaits the site owner's real-browser test.**

---
## 0.5.63 — All 11 Image "quick win" tools shipped, including a new genuine read+write EXIF library (August 2026)

Implements the full "quick wins" list from the 0.5.62 Image classification.

- **`view-exif` and `edit-exif`**: added `piexifjs` (v1.0.6), the first new dependency since
  `pdf-encrypt-lite` (0.5.59) -- verified thoroughly before use, since most EXIF libraries are
  read-only and this project specifically needed genuine write support. Tested a full real round
  trip before writing any tool code: wrote new EXIF fields to a real JPEG, read them back
  correctly, confirmed the output still opens correctly in two independent tools (Pillow,
  ImageMagick), confirmed `remove()` works. Also caught and explained a subtlety while testing GPS
  coordinate math: `piexifjs` silently truncates non-integer rational numerators when *writing*
  (e.g. `39.84` seconds becomes `39`) -- confirmed this doesn't affect the shipped tools since
  `edit-exif` only writes make/model/software (never GPS) and `view-exif` only *reads* GPS from
  real camera-written data (which already uses proper integer rationals). All EXIF tag constants
  used (`ImageIFD.Make`, `ExifIFD.FocalLength`, `GPSIFD.GPSLatitude`, etc.) were verified to
  actually exist in the real library before use, not assumed from documentation.
- **Reused and tested other algorithms before wiring in**: dominant-color extraction (pixel
  binning into coarse RGB buckets, caught and fixed a real off-by-one clamping bug during testing
  where quantizing 255 could overflow to 256), the grid/contact-sheet/photo-strip layout math
  (reusing the same cover-crop function verified in 0.5.58's `social-media-image-resizer`), and
  image-signature validation (real magic-byte checking, not just trusting the file extension or
  claimed MIME type).
- 11 new tools, organized into 3 new files:
  - `src/product/definitions/image-exif-tools.js`: `view-exif`, `edit-exif`.
  - `src/product/definitions/image-analysis-extra-tools.js`: `dominant-color`, `image-size`
    (dimensions/file size/aspect ratio/format in one report), `compression-analysis` (re-encodes
    at 4 quality levels and reports the size/savings tradeoff at each), `image-validator`
    (magic-byte signature check), `text-watermark`.
  - `src/product/definitions/image-layout-tools.js`: `grid-maker`, `image-contact-sheet` (grid
    with filenames labeled below each cell -- renamed from the catalogue's plain `contact-sheet`
    to avoid confusion with the pre-existing, unrelated `video-contact-sheet-generator`),
    `photo-strip` (vertical photobooth-style strip, 2-6 images), and `image-slider` (built as a
    static labeled side-by-side "before/after" composite image rather than a true interactive
    drag-slider, since the current tool-page renderer only supports static upload-then-download
    tools -- the same UI-paradigm limit noted for live-microphone and PDF-form tools earlier).
- All 3 new files registered in `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites cleanly **on the first run** (517 tools total,
  583 unique tool ids across 85 definition files) -- no fix-forward needed, unlike several earlier
  batches, attributed directly to testing every non-trivial algorithm (EXIF round trip, dominant-
  color binning, magic-byte signatures) against real data before writing any tool-definition code.

---
## 0.5.62 — Full Image catalogue classification: 200 items sorted by tier and priority (August 2026)

Planning/documentation only, no code changes. Same treatment as the PDF classification (0.5.61),
applied to the Image section (Parts 3-4, 200 items).

- Cross-checked against the real live tool list; found 40 catalogue items already covered,
  several as parameter variants of one shipped tool rather than separate tools (e.g. resize-by-
  width/height/percentage all fold into the existing `image-resizer`).
- **Important finding, different from PDF**: Image is far more AI-dependent than its explicit
  "AI "-prefixed count (6) suggests. Most of its AI-dependent operations don't say "AI" in the
  name at all -- `remove-background`, `face-swap`, `anime-style`, `skin-smoother`, etc. are all
  genuinely AI/ML-dependent despite plain-sounding names, unlike PDF where AI operations were
  almost all explicitly prefixed. Went through all 200 items individually rather than trusting the
  "AI "-prefix count as a category-dependency signal. Result: **65 of 200 items are AI-dependent**
  (background removal/replacement -- confirmed the single most globally-requested image tool per
  earlier competitor research, genuinely blocked on AI infrastructure -- plus nearly every face-
  related and "image to art style" tool).
- Classified the remaining items: **11 quick wins** (text watermark, a combined EXIF viewer/
  editor absorbing 7 near-duplicate single-field catalogue entries, grid/contact-sheet/photo-strip
  layouts, before/after comparison slider, dominant color, size/compression analysis, file
  validation), **18 needing feasibility investigation first** (HEIC/AVIF/RAW format support all
  need real dedicated decoders with uncertain browser coverage; PNG-to-SVG vector tracing is a
  fundamentally harder problem than its SVG-to-PNG pair despite being listed together; smart-crop/
  auto-rotate/perspective-correction/deskew all imply "smart" detection that may or may not need
  AI per-item; histogram/sharpness/blur/noise detectors are feasible pure pixel-math but need
  testing against real sample images before shipping arbitrary-feeling numbers), **4 hard removal
  operations** (same reasoning as PDF: removing existing content reliably is harder than adding
  new content), and **62 niche/low-priority items** (individual color-adjustment sliders already
  covered by the existing combined adjuster, filter presets likely better as one picker than 10
  separate pages, more platform-preset variants better added to the existing resizer's list than
  shipped separately, and the 6-item batch-wrapper family).
- No product code changed. Verified `npm run validate` still passes all 7 suites (506 tools,
  unaffected by a documentation-only change).

---
## 0.5.61 — Full PDF catalogue classification: 200 items sorted by tier and priority (August 2026)

Planning/documentation only, no code changes. Per the site owner's request, went through the
complete 200-item PDF section (Parts 1-2) of `docs/tools-master-database.txt` systematically,
rather than just checking for gaps as new ideas come up, so future PDF work can be picked in
priority order without re-auditing from scratch each time.

- Cross-checked every catalogue item against the real live tool list (not just slug matching,
  since catalogue naming and shipped naming often differ -- e.g. the catalogue's separate
  `pdf-to-jpg`/`pdf-to-png`/`pdf-to-webp`/`pdf-to-gif` entries are all already covered by one
  generic `pdf-to-images-converter`).
- Classified into 7 buckets, documented in full in `docs/ROADMAP.md`:
  - **Already built (35)**: merge, split, compress, PDF↔Word, PDF↔images, text extraction, page
    operations, watermark, password protect, sign, OCR, and more.
  - **Quick wins, genuinely simple Tier A (23)**: TXT/Markdown/CSV↔PDF, insert blank page/image/
    text, header/footer, redact, search-in-PDF, grayscale/B&W/invert colors, and more -- listed
    in priority order for the next PDF batch.
  - **Needs a real feasibility check before starting (27)**: grouped by *why* each needs
    investigation -- table/document-structure detection for Office format conversions, testing
    against genuinely corrupted files for repair/recover, a UX design decision for
    coordinate-based annotation tools (same pattern as `pdf-sign` but less natural per-item), and
    direct verification of `pdf-lib`'s bookmark/outline APIs given how wrong the encryption
    documentation turned out to be (0.5.58).
  - **Hard removal operations (4)**: removing an existing watermark/logo/background/image is
    fundamentally harder than adding one (needs reliable content detection first) -- not attempted
    for now rather than shipping something that silently fails.
  - **Not feasible with the current stack (10)**: unlock/decrypt/remove-password (confirmed
    0.5.58), form filling (confirmed 0.5.60), and everything needing real PKI/certificate
    infrastructure for legally-meaningful signatures.
  - **AI-dependent, deferred (15)**: summarize/explain/chat/extract/translate/Q&A style tools.
  - **Niche or low real-world priority (85)**: exotic format conversions, font tooling, PDF/A
    standards compliance, print-layout tools, in-browser viewers, and the 10-item batch-wrapper
    family.
- No product code changed. Verified `npm run validate` still passes all 7 suites (506 tools,
  unaffected by a documentation-only change).

---
## 0.5.60 — PDF Signature Placer, Meme Generator; PDF form-filling confirmed architecturally infeasible right now (August 2026)

Continuing the PDF/Image high-demand push.

- Checked `npm run list:tools` for pdf-sign/pdf-signature/pdf-form and sticker/meme/pixelat/
  censor/blur-face/color-palette first. `photo-censor` (blur/pixelate) already existed under a
  name the earlier keyword search missed -- good catch, avoided a duplicate.
- **`pdf-form` (auto-detect and fill a PDF's existing form fields) investigated and found
  architecturally infeasible right now**: confirmed `pdf-lib`'s `getForm()` API genuinely exists
  and works for form filling, but the site's tool-page renderer only supports a *static*,
  pre-defined `inputs` array declared at tool-definition time -- there's no mechanism anywhere in
  `tool-page.js` to generate input fields dynamically based on an uploaded file's actual content
  (i.e., the specific fields a given PDF happens to contain). This is the same class of gap
  identified for live-microphone audio tools (0.5.53's Wave 2 note): a real infrastructure
  decision, not a routine tool to add. Recorded in `docs/ROADMAP.md`.
- **`pdf-sign` shipped instead** (a feasible, static-input-friendly alternative solving the same
  underlying need): places a signature *image* (handwritten or any prepared signature graphic) at
  a chosen page, size, and corner/center position -- reusing the exact `page.drawImage()` pattern
  already used for `video-watermark`/similar tools. Verified with `pdf-lib`'s real image-embedding
  API against a genuine test PDF, confirmed with `pypdf` (an independent tool) that the output has
  the correct page count and dimensions before shipping.
- **`meme-generator` shipped**: classic white-text-with-black-outline top/bottom captions on any
  image, using the canvas's own real `measureText()` for word wrapping (not an estimate) --
  matches the established pattern already used in `roadmap-batch-1.js`'s code-to-image tool for
  canvas text rendering.
- New files: `src/product/definitions/pdf-sign-tool.js`,
  `src/product/definitions/meme-generator-tool.js`, both registered in `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites (506 tools total, 572 unique tool ids across
  82 definition files); confirmed both new pages render with correct Arabic titles.

---
## 0.5.59 — PDF Password Protector: a new dependency, added only after real end-to-end verification (August 2026)

Follow-up to the 0.5.58 finding that `pdf-lib` alone can't handle PDF encryption. Per the site
owner's explicit request to specifically prioritize this (high real-world search demand), added
real password-protection -- the first genuinely new external dependency added in this whole
session's work (everything before this reused libraries already present: `pdf-lib`, `pdfjs-dist`,
`jszip`).

- **Verified before writing any tool code, at every layer, against real independent tools --
  not documentation, not the library's own claims**:
  1. Installed `@pdfsmaller/pdf-encrypt-lite` (a ~7KB library built specifically to pair with
     `pdf-lib` for RC4-128 encryption) and generated a real unencrypted test PDF.
  2. Encrypted it with the library, then verified the *output* with `qpdf` (a completely
     independent, unrelated PDF tool) -- confirmed it genuinely requires a password to open,
     correctly rejects a wrong password, and correctly opens with the right one.
  3. Extracted the decrypted text with `pypdf` (a third, independent tool) and confirmed the
     original content survived byte-for-byte intact through the full encrypt/decrypt round trip.
  4. **Tested the exact combined pipeline the real tool uses** (load through `pdf-lib` first to
     normalize the PDF structure, `.save()`, then encrypt the result) end-to-end, again verified
     with `qpdf` and `pypdf` independently -- not just each library tested in isolation.
- Added `loadPdfEncrypt()` to `src/product/pdf-processing.js`, following the exact same
  lazy-load-with-caching pattern as the existing `loadPdfLib()`/`loadPdfJs()`, loaded from jsDelivr
  the same way every other CDN dependency in this project already is. Documented directly in the
  code comment why this library exists separately from `pdf-lib` (the 0.5.58 finding) and that it
  only adds encryption, not decryption -- removing an existing password remains unsolved.
- New tool: `pdf-protect` -- adds a password to a PDF so any standard reader requires it to open
  the file. Minimum 4-character password requirement; clear warning that a forgotten password is
  unrecoverable (the library doesn't retain or expose it anywhere).
- New file: `src/product/definitions/pdf-protect-tool.js`, registered in `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites (504 tools total, 570 unique tool ids across
  80 definition files); confirmed the new page renders with the correct Arabic title.
- **Still not solved**: `pdf-unlock` (removing an existing password). This new library only
  encrypts; `pdf-lib` still can't decrypt (per 0.5.58's finding). Would need a genuine PDF
  decryption library, a separate investigation.

---
## 0.5.58 — PDF/Image gap audit: 3 new Image tools, and a real pdf-lib limitation found before it caused a broken tool (August 2026)

Continuing the pre-launch high-demand-coverage push into the two traditionally highest-traffic
categories for a general tool site (PDF: 26 tools, Image: 22-23, both proportionally small next
to Developer's 132).

- **PDF audit finding, important**: checked `npm run list:tools` for password/protect/unlock/
  encrypt, pdf-to-excel, pdf-sign, pdf-form, and pdf-to-powerpoint -- all confirmed missing.
  Password protect/unlock is one of the single most commonly searched PDF operations globally, so
  investigated building it. **Verified directly, rather than trusting documentation**: generated
  a real password-encrypted PDF with `qpdf`, then tested `pdf-lib` v1.17.1 (the exact version this
  project uses) against it. Despite blog posts claiming pdf-lib "supports working with user
  passwords for decryption," `PDFDocument.load(bytes, { password: '...' })` **does not actually
  decrypt at all** in this version -- it throws the same "document is encrypted" error regardless
  of whether a correct, incorrect, or no password is supplied. Confirmed this isn't a mistake on
  my end by testing both a correct and an incorrect password against the same real encrypted file.
  **Conclusion**: PDF protect/unlock is not safely buildable with the current stack without adding
  a real encryption library (a small dedicated one exists, e.g. `@pdfsmaller/pdf-encrypt-lite`,
  ~7KB) -- this is a deliberate infrastructure decision to make once, not something to slip into a
  routine batch. Recorded in `docs/ROADMAP.md` so a future session doesn't repeat the same
  documentation-trusting mistake or silently ship a broken "protect PDF" tool that doesn't
  actually protect anything.
- **Image audit findings**: `image-to-base64`, `base64-to-image`, and social-media preset sizing
  all confirmed missing via `npm run list:tools`.
- 3 new tools, reusing the existing `renderImage` canvas helper (zero new dependencies):
  - `image-to-base64` — encodes an image as a `data:` URL text file, ready to paste into CSS/HTML/
    JSON.
  - `base64-to-image` — decodes Base64 text (with or without the `data:` prefix) back into a
    downloadable image file.
  - `social-media-image-resizer` — crops and resizes to 8 exact platform preset dimensions
    (Instagram square/portrait/story, Facebook cover/post, X post, LinkedIn cover, YouTube
    thumbnail) using a center "cover crop" so the image is never stretched or distorted. The
    cover-crop math (choosing which axis to crop based on comparing source vs target aspect
    ratio) was unit-tested with three real cases (wide-into-square, tall-into-square, exact match)
    before being wired into the tool.
- New file: `src/product/definitions/image-extra-tools.js`, registered in `tool-definitions.js`.
- Confirmed `atob`/`btoa` work identically in the Node test harness and the browser before relying
  on them for `base64-to-image`.
- Caught the same class of issue as `jwt-inspector` (0.5.48) before it could fail in CI: the first
  `base64-to-image` placeholder ended in a literal `...` ellipsis rather than valid Base64, failing
  the automated sample-execution test. Fixed by using a real, minimal, valid 1x1 PNG's Base64
  encoding as the placeholder instead.
- Proactively recomputed and updated the tool-count assertions before running validate.
- Verified: `npm run validate` passes all 7 suites (503 tools total, 569 unique tool ids across
  79 definition files); confirmed all 3 new pages render with correct Arabic titles.

---
## 0.5.57 — BMI/percentage/discount/tip calculators: added, and a deliberate reversal of a past retirement decision (August 2026)

Pre-launch push to cover the highest real-world search-demand tools, guided by the site owner's
explicit request: "if these calculators genuinely have high search demand, build them; if not,
they'd just be unnecessary bloat."

- Checked category distribution first: Developer (132 tools) is proportionally large relative to
  its typical per-tool search volume, while PDF (26) and Image (22-23) -- traditionally among the
  highest-traffic categories for any tool site -- are comparatively smaller. This is background
  context for future prioritization, not something changed in this entry.
- **`bmi-calculator` added** -- confirmed missing via `npm run list:tools` (only niche variants
  like `ponderal-index-calculator` existed, not the standard globally-known BMI formula).
- **Found and resolved a real conflict, not silently**: `percentage-calculator`,
  `discount-calculator`, and `tip-calculator` all already existed as *code* (the latter fully
  live-quality in `finance.js`) but were silently excluded from the actual site via
  `retired-tool-ids.js` -- a deliberate curation decision the site owner made himself on
  2026-07-30 ("Retired 86 low-value arithmetic, direct-formula, and media-metadata calculators"),
  enforced by an explicit regression test asserting `percentage-calculator` and
  `discount-calculator` must stay `null`. Surfaced this conflict directly to the owner rather than
  silently picking a side, since it was his own prior decision being potentially reversed.
- **Researched before deciding**, rather than guessing: web search confirmed "percentage
  calculator" is the flagship/hub tool on essentially every competing calculator site, and
  "discount calculator" / "tip calculator" are commonly offered as separate, distinctly-titled
  pages by the same competitors (not folded into just one general page) -- real evidence of
  distinct standalone search intent for each, not just three low-value near-duplicates of one
  general tool.
- **Decision, made explicitly by the owner**: un-retire all three. Removed their ids from
  `retired-tool-ids.js`. `tip-calculator`'s existing `finance.js` implementation needed no changes.
  Added `percentage-calculator` (3 modes: X% of a number, what-percent-is-X-of-Y, percent change
  between two numbers) and `discount-calculator` (final price + amount saved) in a new
  `src/product/definitions/high-demand-calculators.js`.
- **Updated the regression test rather than leaving it stale or silently deleting it**: replaced
  the two `assert.equal(..., null)` lines in `tests/product/tools.integration.mjs` with assertions
  that these three tools are live, with an inline comment explaining the full history (why they
  were retired, why they're back, and how to re-retire them if this decision is revisited later).
- **Caught a real, useful signal while fixing this**: `tests/product/tools.integration.mjs`
  already contained a hardcoded expectation for `bmi-calculator`'s exact output
  (`value: '22.9'`, `label: 'Healthy weight'` for a 70kg/175cm input) -- meaning `bmi-calculator`
  was anticipated and specifically planned for at some point before this session, just never
  built. My first implementation used `'Normal weight'`; corrected it to match the pre-existing
  expected wording exactly instead of just changing the test to match my own choice.
- All calculator algorithms (BMI classification thresholds, all 3 percentage modes, discount
  amount/final price) were unit-tested with real numeric cases before being wired into tool
  definitions, then pre-executed with real placeholder values before touching
  `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites (**500 tools exactly**, 566 unique tool ids
  across 78 definition files); confirmed all 4 tool pages (`bmi-calculator`,
  `percentage-calculator`, `discount-calculator`, `tip-calculator`) render live with correct
  Arabic and English content.

---
## 0.5.56 — 4 new Text Tools: Caesar cipher, acronym generator, line numbers, word wrap (August 2026)

- Checked `npm run list:tools` broadly (case-convert, word-count, character-count, text-encrypt,
  text-hash, text-sort, duplicate-line, morse, caesar, rot13, acronym, text-repeat, line-number,
  text-wrap, syllable, pig-latin) before picking anything. Confirmed `text-case-converter`,
  `word-counter`, `hash-generator` (MD5/SHA), `rot13-encoder-decoder`, and
  `duplicate-line-remover` all already exist -- `rot13` specifically confirmed a general
  configurable-shift `caesar-cipher` is still genuinely distinct (rot13 is just the fixed
  shift-13 special case).
- 4 new tools, zero new dependencies, pure string manipulation:
  - `caesar-cipher` — configurable-shift substitution cipher (encrypt with a shift, decrypt with
    its negative), clearly labeled as educational/puzzle-use only, not real security.
  - `acronym-generator` — first letter of each word in a phrase.
  - `line-number-adder` — prefixes every line with a sequential, zero-padded number and a chosen
    separator.
  - `text-word-wrapper` — breaks long lines at a chosen width without cutting words mid-word.
- All 4 algorithms were unit-tested with real cases before being wired into tool definitions
  (cipher encrypt/decrypt round-trip, acronym extraction, correct zero-padded numbering,
  word-wrap line breaking), then every tool's `calculate()` was pre-executed with its own real
  input values (text, number, and select types) before touching `tool-definitions.js` at all.
- New file: `src/product/definitions/text-extra-tools.js`, registered in `tool-definitions.js`.
- Proactively recomputed and updated the tool-count assertions before running validate.
- Verified: `npm run validate` passes all 7 suites (497 tools total, 563 unique tool ids across
  77 definition files); confirmed all 4 new pages render with correct Arabic titles.

---
## 0.5.55 — 4 new Video Tools: rotate, crop, merge, watermark (August 2026)

- Checked `npm run list:tools` for rotate/crop/merge/concat/watermark/reverse/loop/brightness/
  contrast/mute first, both with and without a `video-` prefix (image/PDF/audio equivalents exist
  for several of these -- e.g. `image-rotate-flip`, `pdf-merge`, `image-watermark-tool` -- but no
  video-specific version of any of them did).
- **Verified every ffmpeg filter command against real ffmpeg before writing any tool code**,
  since ffmpeg.wasm command syntax can't be meaningfully unit-tested any other way and this
  project doesn't have ffmpeg.wasm available for direct testing in this environment: generated an
  actual 320x240 test video with audio, then ran each planned command through the sandbox's
  system `ffmpeg` binary and confirmed the real output dimensions/duration matched expectations
  (`transpose=1`/`transpose=2` for 90° rotation confirmed the dimensions swap correctly,
  `hflip,vflip` for 180°, `crop=w:h:x:y` produced exactly the requested crop size, image `overlay`
  watermarking preserved the base video's dimensions).
- **Caught a real edge case during this testing, before it could surface in production**: the
  first concat/merge approach (`[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1`) failed outright when one
  test input lacked an audio track -- a realistic scenario for arbitrary user-uploaded clips.
  Switched `video-merge` to a video-only concat (`[0:v][1:v]concat=n=2:v=1:a=0`, output flagged
  `-an`), verified this works identically regardless of whether either input has audio, and
  documented the silent-output behavior clearly in the tool's own description/note rather than
  risking unpredictable failures for some input combinations.
- Also ran the *exact* command strings my tool's argument-building code would generate (extracted
  by running the actual JS logic, not retyped by hand) through real ffmpeg end-to-end for the
  rotate and watermark cases, confirming the generated commands work exactly as written before
  registering anything.
- 4 new tools, using the existing `processMediaFiles` ffmpeg.wasm wrapper (no new dependencies):
  - `video-rotate` — 90° clockwise, 90° counter-clockwise, or 180°.
  - `video-crop` — width/height/x/y rectangular crop.
  - `video-merge` — joins two clips in order; silent output by design (see edge case above).
  - `video-watermark` — overlays an image at a chosen corner or center.
- New file: `src/product/definitions/video-extra-tools.js`, registered in `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites (493 tools total, 559 unique tool ids across
  76 definition files); confirmed all 4 new pages render with correct Arabic titles.

---
## 0.5.54 — Audio Wave 3 (Filters): equalizer, compressor, limiter, noise gate (August 2026)

- Continued the Audio Tools build order (Wave 3: Filters, previously "not started" in the
  roadmap). Checked `npm run list:tools` for equalizer/compressor/noise-gate/limiter/bass/treble/
  expander/"pass filter" first -- all genuinely missing (only unrelated false-positive matches
  like `csv-delimiter-converter` for "limiter").
- **Real Web Audio filter nodes (`BiquadFilterNode`, `DynamicsCompressorNode`) don't exist in
  Node** (confirmed directly: `typeof BiquadFilterNode` is `undefined` in the test environment),
  so all 4 tools are implemented as pure sample-math functions operating on raw `Float32Array`
  data, consistent with how the rest of `audio-processing.js` already works (no `AudioContext`
  dependency anywhere in that file).
- Extended `src/product/audio-processing.js` with:
  - `designShelfFilterCoefficients` / `applyBiquadFilter` — a manually implemented biquad filter
    using the standard RBJ Audio EQ Cookbook formulas (the same math the browser's native
    `BiquadFilterNode` uses internally), applied to low-shelf (bass) and high-shelf (treble)
    bands for `applyEqualizer`.
  - `applyDynamicsProcessing` — a downward compressor (reduces gain above a threshold by a
    ratio); a limiter is the same function called with a near-hard ratio (20:1).
  - `applyNoiseGate` — silences samples below a threshold.
- **Rigorously tested before writing any tool code**: generated real 100Hz and 8000Hz sine waves
  and confirmed a +12dB bass boost amplifies the 100Hz signal by \u2248 3.6x (\u2248 +11dB, matches
  the theoretical shelf-filter response) while leaving the 8000Hz signal's RMS completely
  unaffected (1.00x) -- proving the filter is genuinely frequency-selective, not just a blanket
  gain change. Compressor and noise gate were verified against hand-calculated expected output
  for specific sample values before integration. Re-ran every test against the actual exported
  module functions (not just the throwaway prototype) to confirm the real code matches.
- 4 new tools, zero new dependencies:
  - `audio-equalizer` — independent bass/treble gain in dB.
  - `audio-compressor-dynamics` — configurable threshold/ratio/makeup-gain compressor.
  - `audio-limiter` — a compressor preconfigured with a near-hard ratio, framed around a single
    "ceiling" control for the common peak-limiting use case.
  - `audio-noise-gate` — silences quiet background noise below a threshold.
- New file: `src/product/definitions/audio-filter-tools.js`, registered in `tool-definitions.js`.
- Verified: `npm run validate` passes all 7 suites (489 tools total, 555 unique tool ids across
  75 definition files); confirmed all 4 new pages render with correct Arabic titles.

---
## 0.5.53 — Developer Tools batch 6: JS formatter, GUID generator, XML compare, CSS validator (August 2026)

- First batch built using the new `npm run list:tools` as the mandatory first step (0.5.52).
  Checked "compare", "formatter", "beautif", "obfuscat", "guid", "diff", "javascript", "xpath",
  "xsd", "validator", and "css" against the real 547-tool list before picking anything -- caught
  that `sql-formatter` already exists (good to know for later), confirmed `text-diff-checker` is
  generic line-by-line text diff (not structure-aware, so a dedicated `xml-compare` is genuinely
  distinct, matching how `json-diff` already coexists with it), and confirmed
  `javascript-minifier` exists but no JS formatter/beautifier does.
- 4 new tools, zero new dependencies:
  - `javascript-formatter` — indentation-based JS formatter. Only breaks lines after `{`, `}`,
    and `;`, deliberately keeping parentheses inline; a first attempt that also broke on every
    `(` produced awkward output for function calls and parameter lists, caught and fixed during
    testing before the tool was written.
  - `guid-generator` — the classic braced, uppercase `{XXXXXXXX-XXXX-...}` GUID display format,
    explicitly distinguished in its own description from the existing `uuid-generator` (same
    underlying standard, different conventional display format) rather than being a silent
    duplicate of it.
  - `xml-compare` — structural comparison of two XML documents, reusing the same recursive-descent
    parser approach as `xml-to-json-converter` (0.5.51) plus the same diff algorithm as
    `json-diff`, so cosmetic whitespace differences don't get reported as content changes.
  - `css-validator` — basic CSS syntax check (balanced braces, every declaration has a colon).
- All 4 algorithms were unit-tested with real cases before being wired into tool definitions,
  and every tool's `calculate()` was pre-executed with its own real placeholder values (simulating
  the automated test harness) before touching `tool-definitions.js` at all.
- New file: `src/product/definitions/dev-tools-batch6.js`, registered in `tool-definitions.js`.
- Proactively recomputed and updated the tool-count assertions before running validate.
- Verified: `npm run validate` passes all 7 suites (485 tools total, 551 unique tool ids across
  74 definition files); confirmed all 4 new pages render with correct Arabic titles.

---
## 0.5.52 — New tool: `npm run list:tools`, a reliable pre-check to stop duplicate tools for good (August 2026)

Process infrastructure, no product-facing tool changes.

- **Root cause of the two duplicate incidents in 0.5.47/0.5.49/0.5.51**: pre-check searches were
  plain-text `grep` for the pattern `id: '...'`. Two definitions files
  (`web-transform-tools.js`, `web-content-tools.js`) build their tools through a `tool(id, icon,
  title, ...)` helper function that takes the id as a positional argument, not an `id: '...'`
  object key — so a text search for that pattern can never find a tool defined there, no matter
  how the search terms are chosen. This is exactly how `html-to-markdown-converter` slipped past
  a dedicated audit in 0.5.51 (caught only because the id-uniqueness *test* runs the real code,
  not a text search).
- **The fix**: added `scripts/list-tool-ids.mjs`, exposed as `npm run list:tools` (optionally
  `npm run list:tools -- <keyword>` to filter). It imports every definitions module exactly the
  way `tool-definitions.js` does and reads the real `id` + Arabic/English title + description off
  each tool object at runtime — immune to internal coding-style differences between files, since
  it reads the final constructed object, not the source text that built it.
- Verified it actually finds the tool the old grep missed: `npm run list:tools -- markdown` now
  correctly lists `html-to-markdown-converter` from `web-transform-tools.js` alongside the other
  4 markdown-related tools.
- Documented this as a **mandatory first step** before writing any new tool in
  `docs/ROADMAP.md`'s Developer Tools section, with the concrete failure mode spelled out so a
  future session (or a future me) doesn't quietly drift back to grep-only checking.
- Verified: `npm run validate` still passes all 7 suites (481 tools, unaffected — this adds a
  new script and an npm alias only, no product code changed).

---
## 0.5.51 — Developer Tools batch 5: XML↔JSON, XML validator, CSS prefixer (August 2026)

- Before writing any code, ran one comprehensive audit pass (not the previous piecemeal
  per-tool grepping) across every existing tool id in every family being touched this batch --
  XML, YAML, HTML, CSS, and JS -- checking ids *and* descriptions for functional overlap in a
  single pass, per the lesson from 0.5.49. Confirmed the YAML tool family is still completely
  empty (deferred separately, needs a real parser, more involved than a single batch).
- Also pre-executed each new tool's `calculate()` with its own real placeholder values (simulating
  what the automated test harness does) before registering anything in `tool-definitions.js`, to
  catch logic errors before regeneration rather than after.
- **The id-uniqueness guard (added in 0.5.47) caught a real collision before anything was
  pushed**: the initially-written `html-to-markdown-converter` turned out to already exist in
  `web-transform-tools.js` -- and that original version is more complete (also converts images,
  which mine didn't). `npm run validate` failed immediately with a clear message naming both
  files, exactly as the guard was designed to do. Removed my duplicate and its exclusive helper
  function, kept the original as the only live version. This is the guard working as intended,
  not a new mistake -- it prevented one.
- 3 new tools that survived the audit and the collision check, zero new dependencies:
  - `xml-to-json-converter` — a from-scratch recursive-descent XML parser (element structure and
    text content; attributes intentionally not modeled) converting to a JSON object, with repeated
    sibling tags automatically becoming arrays. Complements the existing `json-to-xml-converter`
    (the reverse direction).
  - `xml-validator` — checks XML well-formedness via a tag-matching stack (open/close pairing,
    single root element, no unclosed tags) using a Node-safe manual parser, not the browser-only
    `DOMParser`.
  - `css-prefixer` — adds vendor prefixes (`-webkit-`, `-moz-`, `-ms-`) for a known set of
    commonly-prefixed CSS properties.
- All three algorithms (XML→JSON structural conversion including repeated-tag-as-array behavior,
  the well-formedness checker across valid/mismatched/unclosed/empty cases, and vendor-prefix
  generation) were unit-tested with real data before being wired into tool definitions.
- New file: `src/product/definitions/dev-tools-batch5.js`, registered in `tool-definitions.js`.
- Proactively recomputed and updated the tool-count assertions before running validate.
- Verified: `npm run validate` passes all 7 suites (481 tools total, 547 unique tool ids across
  73 definition files); confirmed all 3 new pages render correctly and the original
  `html-to-markdown-converter` is unaffected.

---
## 0.5.50 — Developer Tools batch 4: dummy-data generators (August 2026)

- Continued Developer Tools (Part 9), applying the expanded lesson from 0.5.49: checked both
  exact tool ids and description text for functional overlap before starting. Also discovered
  `css-clip-path-generator` and `html-entity-encoder-decoder` (both previously logged as "still
  open" in the roadmap) already exist -- likely added by an earlier unrelated PR -- and corrected
  the roadmap's open-items list accordingly instead of risking a fourth duplicate.
- 3 new tools, zero new dependencies, sharing one realistic-looking fake-record generator:
  - `dummy-json-generator` — a JSON array of dummy records (name, email, age, active flag).
  - `dummy-csv-generator` — the same dummy records as a CSV table.
  - `dummy-sql-generator` — the same dummy records as ready `INSERT INTO` statements, with table
    name validated against SQL-identifier rules and a clear warning against running them on a real
    production database.
- New file: `src/product/definitions/dummy-data-tools.js`, registered in `tool-definitions.js`.
  Confirmed distinct from the existing `csv-to-sql-insert` (a converter of *existing* CSV data,
  not a from-scratch generator like this one).
- Unit-tested the shared record generator and both CSV/SQL formatters with real output before
  wiring them into tool definitions (unique ids, valid-looking emails, correct CSV/SQL escaping).
- Proactively recomputed and updated the tool-count assertions before running validate.
- Verified: `npm run validate` passes all 7 suites (478 tools total, 544 unique tool ids across
  72 definition files); confirmed all 3 new pages render with correct Arabic titles.

---
## 0.5.49 — Cleanup: removed 3 functionally-duplicate tools found while checking for the next batch (August 2026)

Found while auditing existing coverage before starting a new batch, not a regression from this
entry's own changes.

- **The problem**: the id-uniqueness guard added in 0.5.47 only catches exact `id` string
  collisions. It can't catch a *different* problem: two tools with different ids doing the exact
  same job. Three of mine turned out to duplicate existing tools this way:
  - `json-to-csv` (0.5.45) duplicated the already-existing `json-to-csv-converter`
    (`data-developer.js`) -- identical functionality, different slug.
  - `csv-to-json` (0.5.45) duplicated the already-existing `csv-to-json-converter`
    (`data-developer.js`) -- same.
  - `json-sort` (0.5.46) duplicated the already-existing `json-key-sorter` (`web-developer.js`) --
    same recursive alphabetical key-sort behavior, explicitly documented the same way in both.
  My exact-id grep check before each batch didn't catch these because the ids genuinely didn't
  match (`json-sort` vs `json-key-sorter`) -- only the underlying functionality did.
- **The fix**: removed all 3 duplicate tools and their now-unused exclusive helper functions from
  `src/product/definitions/json-tools-extra.js`, keeping the original, already-shipped versions as
  the only live ones. `json-diff`, `json-merge`, and `json-string-escaper` were checked again and
  confirmed to have no functional equivalent anywhere in the codebase -- they remain.
- **Net correction across the last 3 batches**: 10 genuinely new tools shipped, not 13 as
  previously logged (`json-diff`, `css-gradient-generator`, `json-merge`, `json-string-escaper`,
  `xml-minifier`, `nanoid-generator`, `jwt-encoder`, `jwt-inspector`, `regex-generator`,
  `api-key-generator`).
- **Lesson for future batches, added to the process**: an exact-id grep isn't enough on its own.
  Before building a tool, also skim for an existing tool with a *similar* purpose under a
  differently-styled slug (`-converter` / `-tool` suffixes, synonyms like `sort` vs `sorter`,
  `merge` vs `combiner`) -- check the tool's `description` text for the same core verb + noun
  pairing, not just the id string. Recorded in `docs/ROADMAP.md`.
- Proactively recomputed and updated the tool-count assertions in
  `tests/product/tool-user-journeys.integration.mjs` before running validate.
- Verified: `npm run validate` passes all 7 suites (475 tools total, down from 478; 541 unique
  tool ids across 71 definition files); confirmed the 3 restored original tools render correctly
  and my 3 genuinely-unique JSON tools are unaffected.

---
## 0.5.48 — Developer Tools batch 3: JWT encode/verify, regex presets, API key generator (August 2026)

- Continued Developer Tools (Part 9), applying the process fix from 0.5.47: grepped existing tool
  ids near a `category:` field before starting, confirming all 4 new ids were genuinely unused.
- 4 new tools, zero new dependencies (uses the browser's built-in Web Crypto API):
  - `jwt-encoder` — builds and signs an HS256 JWT from a JSON payload and a shared secret.
  - `jwt-inspector` — decodes a JWT's header and payload, optionally verifies its HS256 signature
    against a provided secret, and reports expiry status. Complements the existing `jwt-decoder`
    (which explicitly does not verify signatures) rather than duplicating it.
  - `regex-generator` — returns ready, tested regex patterns for common cases (email, URL,
    Egyptian phone number, IPv4, hex color, strong password) instead of writing one from scratch.
  - `api-key-generator` — generates a styled test API key (prefix + cryptographically random
    string via `crypto.getRandomValues`), explicitly labeled as test-only, not a real credential.
- Before writing any tool code, verified `crypto.subtle`'s HMAC-SHA256 sign/verify works
  identically in the Node test harness and the browser, then unit-tested a full JWT sign-and-verify
  round trip (including a wrong-secret rejection case) with real data before wiring it into tool
  definitions.
- New file: `src/product/definitions/dev-tools-batch3.js`, registered in `tool-definitions.js`.
- Caught and fixed one real issue before it became a repeat of a past mistake: the initial
  `jwt-inspector` placeholder used a literal `...` ellipsis instead of a real 3-part token,
  which failed the automated test harness's sample-value execution (the same class of problem
  `jwt-decoder` had already solved with a real 3-part placeholder token) — fixed by reusing that
  same working pattern instead of adding a separate test override.
- Proactively recomputed and updated the three hardcoded tool-count assertions in
  `tests/product/tool-user-journeys.integration.mjs` before running validate.
- Verified: `npm run validate` passes all 7 suites (478 tools total, 544 unique tool ids across 71
  definition files per the duplicate-id guard); confirmed all 4 new pages render with correct
  Arabic titles.

---
## 0.5.47 — Fix: 3 silently duplicated tool ids from the last two batches + a permanent guard (August 2026)

Bug found and fixed before continuing further work, not introduced by this entry's changes.

- **The bug**: `css-box-shadow-generator`, `css-border-radius-generator` (added in 0.5.45) and
  `random-string-generator` (added in 0.5.46) each duplicated a tool `id` that already existed --
  the first two in `color-css.js`, the third in `data-developer.js`. Because
  `tool-definitions.js` merges every definitions file into one object via plain object spread, a
  duplicate id doesn't error or warn anywhere -- it silently discards whichever definition was
  spread first. Since the new files were imported *after* the originals, my versions silently won,
  meaning the original (already-live, already-tested) tools were quietly replaced with different
  ones under the same URL. `npm run validate` never caught this because nothing checked for
  cross-file id collisions.
- **The fix**: removed the 3 duplicate definitions, keeping the original, already-shipped versions
  as the live ones. `css-gradient-generator` (batch 1) and `nanoid-generator` (batch 2) were
  genuinely new ids with no collision and are unaffected. Net result of the last two batches is
  therefore **9 new tools**, not 12: `json-diff`, `json-to-csv`, `csv-to-json`,
  `css-gradient-generator`, `json-merge`, `json-sort`, `json-string-escaper`, `xml-minifier`,
  `nanoid-generator`.
- **The permanent guard**: added `tests/product/tool-id-uniqueness.integration.mjs`, now part of
  `npm run validate`. It parses the real import list from `tool-definitions.js`, imports all 70
  definitions modules directly (bypassing the merge that hides collisions), and asserts no tool id
  is defined in more than one file. Verified it actually catches this exact bug class by
  deliberately reintroducing a duplicate id and confirming the test fails with a clear message
  naming both files, before restoring and confirming it passes clean.
- Cleaned up now-unused helper functions (`selectInput` in both affected files) left over after
  removing the duplicate tool definitions.
- Verified: `npm run validate` now passes **7** suites (up from 6), 474 tools total, confirmed the
  3 restored original tool pages render their correct original content.

---
## 0.5.46 — Developer Tools batch 2: JSON merge/sort/escape, XML minifier, ID generators (August 2026)

- Continued the Developer Tools category (Part 9). 6 more client-side tools, zero new
  dependencies:
  - `json-merge` — deep-merges two JSON objects (nested objects merge recursively, arrays
    concatenate, primitives take the second value).
  - `json-sort` — recursively sorts every object's keys alphabetically at every nesting level.
  - `json-string-escaper` — escapes plain text into a valid embeddable JSON string value, or
    unescapes one back to plain text.
  - `xml-minifier` — strips whitespace between tags without touching actual text content.
  - `nanoid-generator` / `random-string-generator` — cryptographically random ID/string
    generators (`crypto.getRandomValues`), with a configurable length and, for the string
    generator, a choice of character set.
- Added `src/product/definitions/xml-and-id-tools.js`, registered in `tool-definitions.js`;
  extended the existing `json-tools-extra.js` with the three new JSON operations and a shared
  `selectInput` helper.
- All core algorithms (deep merge, recursive key sort, escape/unescape round-trip, XML whitespace
  stripping, random-ID uniqueness and alphabet-membership) were unit-tested directly with real
  cases before being wired into tool definitions.
- Learned from last batch's DOM-trick bug: deliberately avoided any DOM-only API in this batch
  (confirmed `crypto.getRandomValues` works identically in the Node test harness and the browser
  before using it) — `npm run validate` passed cleanly on the first run this time, no fix-forward
  needed.
- Proactively recomputed and updated the three hardcoded tool-count assertions in
  `tests/product/tool-user-journeys.integration.mjs` *before* running validate, instead of
  reacting to a failure.
- Verified: `npm run validate` passes all 6 suites (474 tools total); confirmed all 6 new pages
  render with correct Arabic titles.

---
## 0.5.45 — Developer Tools: JSON diff/CSV conversion, CSS generators (August 2026)

- Started filling the Developer Tools category (Part 9 of the master catalogue, ~100 tools,
  previously untouched). Checked existing coverage first (13 of the 100 catalogue slugs already
  existed, several more under equivalent alternate names like `base64-encoder-decoder` and
  `url-encoder-decoder`) before picking genuine gaps to fill.
- Added 6 new client-side developer tools, all pure JS with zero new dependencies:
  - `json-diff` — recursively compares two JSON texts and lists every value added, removed, or
    changed, including nested fields and array indices.
  - `json-to-csv` / `csv-to-json` — convert between a JSON array of objects and a CSV table, with
    correct handling of quoted values containing commas or embedded quotes.
  - `css-gradient-generator`, `css-box-shadow-generator`, `css-border-radius-generator` — form-
    based CSS snippet generators (angle/colors, offset/blur/spread/color/inset, per-corner radii
    with automatic shorthand collapse when all corners match).
- New files: `src/product/definitions/json-tools-extra.js`,
  `src/product/definitions/css-generator-tools.js`, both registered in `tool-definitions.js`.
- The JSON diff and CSV parsing algorithms, plus the CSS output builders, were unit-tested
  directly with real cases (nested/array diffs, quoted-comma CSV round-trips, corner-radius
  shorthand collapse) before being wired into tool definitions.
- **Caught and fixed a real bug before it shipped**: the first color-validation implementation
  used a DOM-only trick (`new Option().style.color`), which crashed the automated test suite with
  `Option is not defined` since that suite runs each tool's logic in Node, not a browser. Replaced
  it with a dependency-free regex-based validator (hex/rgb/hsl in both comma and modern
  space-separated syntax, plus named-color keywords), tested against 16 real valid/invalid cases
  before re-running the suite.
- Updated three hardcoded tool-count assertions in
  `tests/product/tool-user-journeys.integration.mjs` to match the new totals. Note: the pre-existing
  numbers had already drifted slightly from an earlier unrelated change (PR #90) before this batch
  even started -- not something introduced here, just caught and corrected while touching this file.
- Verified: `npm run validate` passes all 6 suites (469 tools total); confirmed all 6 new pages
  render with correct Arabic titles.

---
## 0.5.44 — Monetization & cost strategy: "Totally Free," ad-funded (August 2026)

Planning/documentation update, no code changes. Recorded a deliberate product decision in
`docs/ROADMAP.md` following a detailed cost/revenue analysis of the full ~2,300+ tool catalogue:

- **Adawaty stays completely free for every user on every tool** — no Pro tier, no paid credits.
  Funded by ads instead of subscriptions, as a competitive differentiator against paywalled
  competitor tool sites.
- Introduced a **six-tier cost classification** (🟢 A Browser-only ≈$0/unlimited, 🔵 B simple
  backend, 🟣 C cheap AI text, 🟡 D medium AI/OCR/STT, 🟠 E heavy AI image/audio, 🔴 F AI video/GPU)
  as a second lens alongside the existing Phase 1–5 build-order scope, specifically to plan for
  the tools that won't be free to run once built.
- Documented the economic target once tiers B–F exist (blended AI+backend cost per 1,000
  pageviews needs to stay well under ad RPM, not eat it) and the concrete levers to hit it:
  cheapest-provider routing, preferring in-browser WASM/WebGPU execution over server calls where
  possible, hard per-tier daily quotas invisible to normal usage, SEO-structured tool pages to
  lift pageviews-per-visitor, and fast temp-file deletion to keep storage cost negligible.
- **No change to current priorities**: everything shipped so far is Tier A (browser-only, ≈$0,
  unlimited) by construction, which is exactly why the client-side-first build-out continues
  unchanged. Tiers B–F are recorded as a real, planned part of the roadmap that needs a dedicated
  infrastructure/budget conversation before the first one is built — not something to slip in
  incrementally once an AI tool "seems easy to just add."
- Confirmed `docs/tools-master-database.txt` (the ~2,300+ tool source catalogue) is already
  up to date with no changes needed.

---
## 0.5.43 — Audio Wave 2 (file-based half): waveform viewer, silence detector (August 2026)

- Added 2 new client-side audio analysis tools, both fitting the existing "upload → process →
  download/report" tool pattern with no new dependencies or infrastructure:
  - `audio-waveform-viewer` — renders a file's full waveform as a downloadable PNG image (min/max
    amplitude per pixel column, drawn to canvas, exported via the existing `canvasToBlob` helper).
  - `audio-silence-detector` — reports silent or near-silent stretches as timestamped text
    (adjustable sensitivity threshold and minimum gap duration); detection-only, never modifies
    the file, no download.
- Both core algorithms (waveform peak extraction, silence-gap detection with a too-short-gap
  filter) were unit-tested directly with real synthetic sample data before being wired into tool
  definitions.
- New file: `src/product/definitions/audio-analysis-tools.js`, registered into
  `src/product/tool-definitions.js`.
- **Scope note for the rest of Wave 2** (Voice Recorder, Mic Test, Level Meter): these need a live
  microphone UI (`getUserMedia` + `MediaRecorder`/`AnalyserNode` driving a real-time start/stop/
  meter interface) that the current tool-page renderer does not support at all — it only renders
  static forms submitted once. Building these needs that interactive-tool infrastructure decided
  and built first; recorded as an open architecture question in `docs/ROADMAP.md` rather than
  rushed. Spectrum/Frequency Analyzer deferred separately pending a correctly-implemented offline
  FFT/spectrogram approach.
- Audio Tools category now covers **13 tools** total (up from 11).
- Verified: `npm run validate` passes all 6 suites (465 tools total after regenerating every
  page); confirmed both new pages render with correct Arabic titles.

---
## 0.5.42 — Audio Editing wave 1: reverse, cut, split, merge, loop, speed (August 2026)

- Adopted a **~2,300+ tool master catalogue** (`docs/tools-master-database.txt`, 22 categories) as
  the long-term product backlog, and recorded a scope decision in `docs/ROADMAP.md`: work proceeds
  in phases (client-side now / needs review / deferred-backend / deferred-AI / future business
  suite) to stay aligned with the existing no-backend, no-AI, fully-in-browser positioning.
- Added 6 new client-side audio tools, all pure Web Audio API (`decodeAudioData` + `AudioBuffer`
  math, WAV export, zero new dependencies):
  - `audio-reverser` — plays a recording backwards.
  - `audio-cutter` — removes a selected segment and joins what remains (the inverse of trimming).
  - `audio-splitter` — splits a recording into two parts at a chosen point, downloaded as one ZIP.
  - `audio-merger` — joins two or more files (multi-file input) into one continuous recording, in
    the order selected.
  - `audio-looper` — repeats a recording a chosen number of times.
  - `audio-speed-changer` — speeds up or slows down playback (pitch shifts along with speed, since
    this uses simple resampling rather than a pitch-preserving time-stretch).
- Extended `src/product/audio-processing.js` with the underlying sample-level helpers
  (`reverseAudioBuffer`, `concatAudioBuffers`, `changeAudioSpeed`, `loopAudioBuffer`,
  `cutAudioBuffer`), unit-tested directly with real numeric cases (reverse order, multi-file
  concat including mixed mono/stereo channel counts, 2x-speed length halving, 3x loop repetition)
  before wiring them into tool definitions.
- Audio Tools category now covers **11 tools** total (up from 5): the 6 above plus the
  previously-shipped Trim, Volume Adjust, Fade In/Out, Stereo→Mono, and the full Format Converter.
- This completes Wave 1 (Editing + Volume) of the Audio build order in `docs/ROADMAP.md`; Wave 2
  (Recording, via `MediaRecorder` + `AnalyserNode`) is next.
- Verified: `npm run validate` passes all 6 suites (463 tools total after regenerating every
  page); confirmed each new tool's page renders with the correct Arabic title and correct
  category/subcategory placement.

---
## 0.5.41 — Localized navigation and site identity (August 2026)

- Fixed the shared navigation so its labels immediately follow the selected Arabic or English language on every catalogue and tool page.
- Added a parser-blocking language bootstrap before styles to prevent Arabic content flashing during English navigation.
- Localized the visible brand and accessible home label.
- Added a dedicated lightweight Adawaty SVG favicon across the home, catalogue, categories, tools and 404 page.
- Added regression coverage for language bootstrapping, navigation state and favicon paths.

---
## 0.5.40 — Image average & dominant color picker (July 2026)

- Added browser-local `image-average-color-picker`:
  - Average HEX + RGB from the full image (opaque pixels only).
  - Dominant palette (1–12 colors) via fast quantized sampling on a downscaled canvas.
  - Fully private: no upload, no new dependencies.
- Published tool page under `/tools/image-average-color-picker/`.
- Marked the ROADMAP item complete; next image gaps remain extractor/eyedropper/censor/SVG generators.
- Bumped package version to `0.5.40`.

---

## 0.5.39 — Pure client-side policy; retire server tools (July 2026)

### Policy
- Product catalogue is **browser-only** until a stable, disclosed server stack exists.
- Server-side PDF→Word Pro (`pdf2docx` / Vercel API path) is **retired from the public product** (page was already 404; residual bytecode cache removed).
- ROADMAP stage-3 (server/AI) tools stay deferred and must not ship in the main catalogue without explicit disclosure.

### Documentation
- Expanded `docs/ROADMAP.md` with competitive parity targets inspired by all-in-one toolboxes (10015.io, iLovePDF-style gaps) that remain feasible fully in-browser.
- Cleared outdated «Pro server ✅» matrix rows; marked Pro path as removed.
- Bumped package version to `0.5.39`.

### Cleanup
- Removed leftover `api/__pycache__/pdf-to-word.cpython-312.pyc`.

### Next recommended work (from ROADMAP)
- UX: richer `/all-tools/` search/filters; unified progress UI for heavy tools.
- Tools: `pdf-page-crop`, `pdf-blank-page-remover`, `image-average-color-picker`, `cron-expression-parser`, CSS generators gap-fill.

---

## 0.5.38 — Documentation, license & contribution foundation (July 2026)

### Done in this release
- Added **MIT License** (`LICENSE`).
- Added **CONTRIBUTING.md** with local setup, generate/validate workflow, and contribution principles.
- Updated **README.md**: correct live site URL (Vercel), contribution pointer, license section, and clearer overview.
- Cleaned encoding artifacts in historical CHANGELOG headings.
- Bumped package version to `0.5.38` and set `"license": "MIT"` in `package.json`.
- Updated `docs/ROADMAP.md` with UX/infrastructure priorities and last-update note so future contributors can continue without re-analysis.

### Analysis summary (for future work)
- Live site: https://adawaty-five.vercel.app/
- Curated catalogue: ~437 high-value tools across 19 categories (after retiring low-value calculators).
- Strengths: true client-side privacy for most tools, bilingual AR/EN, automated page generation, solid validation pipeline, conversion matrix coverage (audio / video / image / PDF / CSV↔Excel).

### Recommended next improvements (priority order)

#### High priority (UX & core)
- [ ] Enrich `/all-tools/` with real-time search, category filters, and tags (processing vs calculator).
- [ ] Unified progress / loading UI for FFmpeg, OCR, and large PDF/image jobs.
- [ ] Better bilingual error messages and empty states.
- [ ] Implement `pdf-page-crop` and `pdf-blank-page-remover`.

#### Medium priority
- [ ] Simple Service Worker / PWA support for offline use of popular tools.
- [ ] `cron-expression-parser`, `json-schema-validator`, `image-average-color-picker`.
- [ ] Improve homepage search with instant suggestions.

#### Lower priority / future
- [ ] Word → PDF (client-side quality limits noted in ROADMAP).
- [ ] AVIF support when browser coverage improves.
- [ ] PDF password protect/remove (blocked by current pdf-lib limitations).
- [ ] Optional server tools (background remover, AI upscaler) remain isolated with clear disclosure.

### Notes for contributors
- After any definition change: always run `npm run generate:product` then `npm run validate` before commit.
- ROADMAP remains the single source of truth for next tools.

---

## 0.5.37 — Arabic catalogue encoding fix

- Replaced corrupted dynamic Arabic catalogue copy with encoding-safe Unicode strings.
- Bumped catalogue asset URLs to invalidate cached scripts after deployment.

## 0.5.36 — Navigation and catalogue quality

- Added persistent category navigation to every catalogue and tool page, including a mobile-friendly horizontal navigation row.
- Retired 86 low-value arithmetic, direct-formula, and media-metadata calculators while preserving scientific, health, finance, conversion, and processing tools.
- Reduced the bright homepage call-to-action contrast with a calmer dark gradient and accessible brand action.
- Regenerated the public catalogue, category pages, tool pages, and sitemap from the curated 437-tool registry.

## Sprint 7 and earlier

See git history for Sprint 7 batches and earlier release notes.
# 0.5.78

- Added a browser-only PDF to Markdown converter with heading detection and explicit page separators.
- Added a deterministic conversion contract test for the generated Markdown structure.
# 0.5.79

- Added a browser-only Markdown to PDF converter with Arabic support, structured block styling and automatic pagination.
- Added a deterministic Markdown parsing contract test.

# 0.5.80

- Added a private browser-side image color picker with exact percentage-based pixel sampling.
- Added HEX, RGB, HSL, alpha and source pixel coordinates to the result.
- Added deterministic coordinate-clamping and RGB-to-HSL contract coverage.

# 0.5.81

- Added a private browser-side PNG/JPG/WebP/BMP to SVG vector tracer.
- Added balanced, detailed, and simple-logo modes with configurable color quantization.
- Added deterministic tracing-option contracts and lazy-loaded the lightweight tracing engine.

# 0.5.82

- Added a private browser-side PDF to PowerPoint converter with one faithful slide per PDF page.
- Added balanced, high-quality, and compact rendering modes plus a 100-slide safety limit.
- Added deterministic slide-fit contracts and lazy-loaded PptxGenJS only when conversion runs.

# 0.5.83

- Added a private browser-side PDF to Excel converter for text PDFs and clear tables.
- Added one worksheet per PDF page, nearby-word cell grouping, and automatic column widths.
- Reused the existing SheetJS runtime and added deterministic row-extraction contracts.

# 0.5.84

- Added a private browser-side Excel to PDF converter for XLSX and XLS workbooks.
- Added automatic horizontal and vertical table pagination with repeated header rows.
- Added Arabic-safe Canvas rendering and deterministic pagination contracts.
