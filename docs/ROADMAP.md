# Adawaty Roadmap

**This is the single source of truth for this project.** It reflects the actual current state of
the codebase, not a plan from months ago. If something here disagrees with the live code, the
live code is right and this file is stale -- fix this file, not the other way around.

Last rebuilt from scratch (replacing an outdated version last touched at `0.5.40`, itself over 100
releases behind the actual codebase): version **0.5.147**.

---

## What this project is

Adawaty (`adawaty.tools`) is a free, bilingual (Arabic/English) online-tools platform -- the same
category as iLovePDF, TinyWow, or 10015.io -- built around one non-negotiable principle:

> **Client-side first.** A tool runs entirely in the visitor's browser unless there is a genuine,
> unavoidable technical reason it cannot (a data source that must be fetched live, like currency
> rates; or a model too large to ever download reasonably in a browser). Anything that does need a
> server must be an explicit, disclosed, opt-in choice the visitor makes themselves -- never a
> silent default.

This principle has been tested against real alternatives repeatedly throughout this project's
history (Cloudflare-suggested server-side AI, third-party backend proposals) and has held up: video
processing (ffmpeg.wasm), AI background removal (ONNX models), and even AI text summarization/
grammar correction (WebLLM) all turned out to be genuinely possible entirely client-side, with no
server and no per-use cost.

## Current state, by the numbers

- **635 tools**, generated as static pages, spanning 19 categories:

  | Category | Count | Category | Count |
  |---|---|---|---|
  | developer | 135 | date-time | 17 |
  | image | 76 | color-css | 16 |
  | math | 65 | student | 14 |
  | text | 45 | home-lifestyle | 10 |
  | pdf | 48 | islamic | 10 |
  | converter | 32 | engineering | 6 |
  | finance | 31 | student-study | 4 |
  | audio | 30 | | |
  | video | 30 | | |
  | security-network | 24 | | |
  | seo | 22 | | |
  | health | 20 | | |

- **7 interactive (AI/workspace) tools**, each its own hand-authored page outside the generator:
  `background-remover`, `replace-background`, `text-summarizer`, `grammar-checker`,
  `photo-editor`, `website-builder`, `mic-test`.
- **39 automated test suites** (`npm run validate`), covering product registration, real
  cryptographic/mathematical correctness (not just "doesn't throw"), SEO fundamentals, and the
  deployment-critical safety design of the merged Worker.

## Infrastructure (as of 0.5.147)

- **Hosting**: a single Cloudflare project (`adawaty`), deployed automatically from every push to
  `main` on GitHub (Cloudflare's own Git integration, not a manual step).
- **`wrangler.jsonc`** (repo root) configures both static-asset serving (`assets.directory: "."`)
  and a custom Worker script (`worker-entry.js`) for `/api/*` routes only
  (`assets.run_worker_first: ["/api/*"]`). This scoping is the whole safety guarantee: a bug in
  `/api/*` logic cannot affect normal page serving, by construction, not just by care --
  see `worker-entry.js`'s own comments and `tests/product/worker-entry.integration.mjs`.
- **`/api/currency-rates`**: proxies a free public exchange-rate API server-to-server (sidesteps an
  unresolved CORS question with the upstream), cached at Cloudflare's edge for 1 hour.
- **`/api/ai/*`** (0.5.160, `worker/ai-routes.js`): opt-in cloud AI on Cloudflare Workers AI for
  `grammar`, `summarize`, `translate`, `ocr` and `transcribe` (+ `GET /api/ai/status`); `/api/summarize` is
  the older path of the summarizer and uses the same handler. Never called without the visitor picking a
  cloud mode and confirming once per visit. Cost stays at $0: the account is on Workers Free (10,000
  Neurons/day, requests fail past that instead of billing), and the `AiQuota` Durable Object (SQLite) caps
  the site at 9,000 Neurons/day and 1,500 per visitor (reserve worst case, settle with reported usage).
  Same-origin only, `AI_BURST` rate limit (20/min per visitor), body and content caps, visitors keyed by a
  daily SHA-256 of the IPv4 address or IPv6 /64 (0.5.161) (no IP or content stored). Every "not now" error has `fallback: true` and the tools
  carry on in the browser.
- **GitHub Actions** (`.github/workflows/validate.yml`) runs `npm run validate` on every push to
  `main`. The old GitHub Pages deploy (`deploy.yml`) was retired so
  `abdelaziz-maysara-hm.github.io/adawaty/` is no longer a public copy of the site.
- **`workers_dev: false`** in `wrangler.jsonc`: the site is not served on
  `adawaty.abdelazizmaysara4.workers.dev`. The custom domain `adawaty.tools` is unchanged.
- **Cache-busting**: every JS/CSS asset referenced from a generated or hand-authored page carries a
  `?v=...` query string. Tool/category/roundup pages and `main.css`/`product.css` use a real
  SHA-256 content hash computed at build time (`scripts/generate-product-pages.mjs`); the 7
  interactive tool pages use hand-maintained short version tags (e.g. `?v=br4`) that **must be
  bumped by hand** whenever their own JS/CSS changes -- see the "Rules" section below for why this
  keeps mattering.

## Principles (binding, not suggestions)

These aren't aspirational -- they were each earned by a real bug or a real decision documented in
`CHANGELOG.md`, and violating them has caused live, user-reported breakage before.

1. **Client-side first, always attempt it before assuming a server is needed.** Search for prior
   art before concluding something "needs a backend" -- background removal and text-generation AI
   both turned out to be wrong assumptions the first time they came up.
2. **No silent server calls, ever.** Any tool or mode that sends user data off-device must be an
   explicit opt-in with visible disclosure of what's sent and where, confirmed once per visit
   before first use -- see `text-summarizer`'s cloud mode for the reference implementation.
3. **Verify claims with real tests, not review.** A model's SHA256 hash, a crypto primitive's
   output, an ONNX model's structural validity, a rate-limit's exact number -- these get checked
   against an independent source (official test vectors, a second language's standard library,
   actual inference on real data), not assumed correct because the code "looks right." Several
   real bugs in this project were caught exactly this way; several others slipped through *because*
   this step was skipped or done with the wrong tool (e.g. verifying a browser-only CORS
   requirement using curl, which doesn't enforce CORS at all -- see 0.5.147).
4. **Every new tool needs a permanent regression test that would have caught its own bugs.**
   Writing the test and then deliberately breaking the code to confirm the test fails, then
   restoring it, is the standard here -- not optional polish.
5. **Cache-busting version strings must change whenever the file's real content changes.** This has
   broken live features multiple times when forgotten (0.5.133, 0.5.141, 0.5.146) -- always
   regenerate and spot-check the actual version string in the generated HTML before considering a
   JS/CSS change done, and if the file is one of the 7 hand-authored interactive pages, bump its
   `?v=` tag by hand.
6. **Never assume a tool or feature is missing without checking the actual registered tool list
   first.** This project has, more than once, nearly duplicated work that already existed under a
   different ID than expected (`aes-encryption-tool` vs. a newly-built `aes-encryption`;
   `hash-generator` already existing when a rebuild was about to start). Check
   `getToolDefinition()`/`listToolDefinitions()` against the actual codebase, not just a plan
   document, before starting new work.
7. **Verified in a sandbox is not verified in a browser.** Node, curl, and Python don't enforce
   CORS, don't have `WebGPU`, and don't have `caches.default` -- several real bugs shipped past
   thorough non-browser verification specifically because of this gap (0.5.132's `wasmPaths`
   saga, 0.5.147's CORS bug). Disclose this limitation explicitly whenever a fix can't be
   confirmed with a real browser, and treat "needs a live smoke test" as a real, tracked next step,
   not a formality.
8. **A permanent test suite can catch what manual testing missed, even on the same feature.**
   `images-to-video`'s manual ffmpeg-CLI testing (0.5.152) confirmed the tool worked for the
   cases exercised, but writing the *permanent* test afterward exposed a case manual testing
   never happened to combine (long audio + the exact flag ordering that silently produced the
   wrong duration, exit code 0, no warning). Write the permanent test as real, independent
   verification, not a formality performed after "it already works" -- it found a bug the initial
   verification missed.
9. **This is a solo project by design.** No contribution workflow, no plugin/capability runtime,
   no speculative extensibility layer -- the previous `docs/adr/` folder describing exactly that
   kind of architecture was archived (`docs/archive/adr/`) because none of it was ever actually
   built or needed. If a future session is tempted to build "infrastructure for other
   contributors," that's a signal to stop and confirm it's actually wanted first.

## What's genuinely open right now

Ordered by how directly each is tied to something already in motion, not by arbitrary priority.

### Tool quality (browser smoke test, 0.5.156-0.5.160)
- **Done**: `npm run test:smoke` opens every published tool (636 as of 0.5.160, 623 since the 0.5.165 converter merge) in headless Chromium with real sample files and
  checks results and downloads; weekly/manual workflow `tool-smoke.yml`. First run 596 PASS / 30 FAIL /
  1 PARTIAL / 2 UNTESTED; after fixes 629/629 PASS. 13 real defects fixed in 0.5.157; no-GPU modes for
  the summarizer (extractive) and grammar checker (Harper, English) in 0.5.158. Full report:
  [`docs/TOOL-STATUS.md`](TOOL-STATUS.md).
- **Done (0.5.159)**: the iLovePDF gaps, all in the browser with no server: `pdf-unlock` (qpdf
  WebAssembly), `pdf-repair` (qpdf, then a pdf-lib rebuild), `pdf-redact` (affected pages rasterised, so the
  redacted text is gone from the file; terms, email/phone patterns, drawn areas), `pdf-compare` (word diff +
  pixel diff report), `pdf-forms` (fill, add simple fields, flatten; Arabic values drawn as images) and
  `pdf-translate` (Arabic <-> English with Transformers.js and Opus-MT models, CPU/WASM). Each has smoke
  runs that check the PDF content itself (text present or gone, raw bytes, encryption, form values).
  - **PDF/A not shipped**: real conformance needs every font embedded, an ICC OutputIntent, no
    transparency and validation with something like veraPDF. That can't be done reliably client-side, so
    there is no tool that claims to produce PDF/A. The repair page says so.
  - **Translate limits**: Arabic and English only; first 30 pages; no WebGPU (Marian models on WebGPU
    were unreliable and CI has no GPU, and WASM is fast enough at ~0.2 s per sentence); very short headings
    translate worse, and a rejected translation keeps the original text; the model download is about
    110 MB per direction, from Hugging Face.
  - **Redact limits**: pages with a redaction become images with an invisible text layer for the words that
    remain, so those pages get larger and lose vector quality. Scanned pages have no text to search; use
    drawn areas.
  - **Forms limits**: AcroForm only (no XFA); signature fields are not filled.
- **Done (0.5.162)**: FAQ and intro copy for the cloud-enabled tools (grammar, summarizer, OCR ×3,
  `pdf-translate`, `speech-to-text`) now matches the behaviour: optional, consent, free daily allowance,
  in-browser fallback, no stored content or IPs. Unknown paths serve `404.html` with HTTP 404
  (`assets.not_found_handling: "404-page"`), with a search box and popular-tool links.
- **Done (0.5.160)**: optional Workers AI modes (see Infrastructure): Arabic + English grammar without a GPU,
  the summarizer's cloud mode on Gemma 4, a cloud engine for the three OCR tools and `pdf-translate` (first 10
  pages), and one new tool, `speech-to-text` (Whisper base in the browser by default; Whisper large-v3-turbo
  in the cloud, up to 15 minutes). Smoke runs drive each cloud mode against a local Workers AI mock, plus its
  fallback when the allowance is used up.
  - **Not built, on purpose**: text-to-image (spam/abuse risk and it would eat the daily allowance quickly)
    and a separate alt-text / image-caption page (the site took a hit in the Aug 2026 spam update, so no new
    thin pages; image description could be added to an existing image tool later).
  - **Plan check**: the Cloudflare token has no `billing:read`, so the plan was confirmed indirectly: a
    paid-only Workers AI model answers "not available on the Workers Free plan" (error 5035).
- **Open**:
  - Most tools are only checked for a valid result, not an exact value. Add `expect` checks to
    `scripts/tool-smoke/overrides.json` for more of the high-traffic calculators and converters.
  - Run the suite against the live site after deploys (`--base=https://adawaty.tools`).
  - Add Firefox and WebKit runs.
  - The WebGPU AI modes are never exercised in CI (no GPU).
  - No on-device, GPU-free Arabic grammar checking yet (Harper is English-only); the cloud mode covers it
    when the visitor opts in.
  - Missing tools that competitors have (checked 2 Dec 2026):
    - From iLovePDF: PDF/A (see above). PDF translation is Arabic <-> English only.
    - From 10015.io: webcam, speaker, dead-pixel, refresh-rate and typing tests.

### SEO / indexing (actively being worked on)
- **Done in 0.5.165 (6 Dec 2026): copy for 24 tools and one image converter.**
  - Hand-written Arabic and English copy (intro, steps, use cases, limits, 5-6 FAQs) for the top
    Search Console tools and the main compressors; they are indexable and the sitemap went from 166 to
    204 URLs. `KEEP_INDEXED_WITHOUT_COPY` is empty.
  - 13 image converters merged into `/tools/image-format-converter/` (any-to-any), old URLs 301 at the
    Worker with the query kept; 623 tools published. Smoke: `npm run test:smoke:converter`.
  - **Next**: re-inspect the same 32 URLs and the 24 new ones in 4-6 weeks; look for the next
    near-duplicate families to merge (for example the `x-to-text` and unit-converter families); copy
    for the next tools by impressions; re-apply to AdSense after a couple of weeks live.
- **Done in 0.5.164 (6 Dec 2026): index policy, one language per page, site information pages.**
  Full audit and rules in [`docs/SEO-INDEX-POLICY.md`](SEO-INDEX-POLICY.md).
  - Audit: all 1,334 sitemap URLs return 200 with a self canonical and no `noindex`. URL Inspection on
    32 URLs: 19 indexed, 9 "Discovered - currently not indexed", 4 unknown to Google. None of the 9
    sampled `/en/` URLs has been crawled, and new Arabic tools aren't crawled either: Google is crawling
    the site slowly, consistent with the site-level demotion in the diagnosis below.
  - Only tools with hand-written copy (36), the 7 interactive tools and 5 tools that earned clicks are
    indexable. The other 588 tool pages are `noindex, follow` and out of the sitemap (1,334 -> 166 URLs).
    Writing an override for a tool makes it indexable again.
  - Arabic pages no longer carry a hidden English copy of the page.
  - `/about/`, `/privacy/`, `/terms/`, `/contact/` (and `/en/`), linked from every footer. These were
    missing, which matters for the AdSense review (account rejected with the generic policies message).
  - **Next**: overrides for the top-impression tools listed in the policy doc, merging near-duplicate
    converters, re-inspecting the same 32 URLs in 4-6 weeks, re-applying to AdSense after a couple of
    weeks live.
- **Search Console snapshot (3 months before 0.5.154)**: 0 clicks, 57 impressions, 624 of 660 sitemap
  URLs with no impressions although sampled pages are indexed. The only real queries were
  "split video into parts" / "break video into parts" (position ~93) and
  "ازالة الضوضاء/الضجيج من الصوت" (position ~75-80). Cause: Arabic-only titles, English only as a JS
  toggle on the Arabic URL, hreflang pointing every language at the same URL.
- **Done in 0.5.154**: English URLs under `/en/` for every page, reciprocal hreflang (`ar`, `en`,
  `x-default` -> Arabic), per-language canonicals, bilingual sitemap with git-based `<lastmod>`, tighter
  copy for `video-splitter`, `audio-noise-remover`, `text-to-handwriting` and the two Word/PDF
  converters (`scripts/seo-overrides.mjs`), breadcrumb schema with named items. **Still to confirm** in
  Search Console over the next weeks: whether `/en/` pages get indexed and whether impressions move.
  After each deploy, resubmit `https://adawaty.tools/sitemap.xml`.
- **Done in 0.5.155**: hand-written AR/EN title, description, H1, intro and FAQ for 23 more tools
  (`scripts/seo-overrides-gsc-batch2.mjs`), chosen by impressions with no clicks plus the few pages near
  page one. Search Console baseline before the change (2026-08-03 to 2026-11-30, all available data):
  data-transfer-time-calculator 281 impressions / 0 clicks / position 70.7; image-size 273/0/88.9;
  audio-volume-changer 219/0/75.3; concrete-volume-calculator 126/0/91.3; image-rotate-flip 84/0/84;
  combination-calculator 62/0/76.9; percentage-calculator 58/0/81.5; vat-calculator 47/0/72.5;
  image-to-text-ocr 39/0/81.2; pdf-merge 36/1/70.7; days-until-date-calculator 29/0/70.3;
  age-at-date-calculator 27/0/93.4; csv-delimiter-converter 27/0/81; tile-calculator 27/0/8;
  html-to-markdown-converter 25/0/79.4; image-cropper 23/0/85; scanned-pdf-to-word-ocr 23/0/84.5;
  calorie-deficit-calculator 19/0/89; json-tree-viewer 18/0/55.2; stereo-to-mono-converter 17/1/64.4;
  video-audio-remover 14/0/79.5; paint-calculator 11/0/9.3; video-watermark 7/2/10.
  Re-compare these numbers about 4-6 weeks after the deploy.
- **Impressions drop of 2026-08-22: diagnosed (2 Dec 2026)**, full evidence in
  [`docs/SEO-DIAGNOSIS-2026-08.md`](SEO-DIAGNOSIS-2026-08.md).
  - Not a technical block. Googlebot fetches fine, nothing has `noindex`, and 32 of 41 inspected URLs
    are indexed. The sitemap "0 indexed" is a field Google deprecated in 2019.
  - Most likely cause: Google's August 2026 spam update (18-21 Aug). It matches the scaled-content
    pattern of about 600 templated pages added in three days. The decline began on 18 Aug, before the
    Workers hosting move (20-21 Aug).
  - Cloudflare zone analytics begin on 21 Aug 2026, so the apex was not served through Cloudflare
    before then (see the diagnosis doc).
  - **Open**:
    - Confirm there is no manual action, and check the Pages and Crawl stats reports. All three are in
      the Search Console UI only.
    - Prefer improving existing tool pages over adding new templated ones.
    - ~~Consider `noindex` or merging for the weakest pages.~~ `noindex` done in 0.5.164; image converters merged in 0.5.165,
      other families still open.
    - The `/en/` pages are "Discovered - currently not indexed" so far.
- **`www.adawaty.tools` redirect: done (2 Dec 2026).** Zone redirect rule `c0e0bbbe950d4efbb1ae869c2cc78227`
  (ruleset `97ed98dee18445deb1604df0828f6637`, phase `http_request_dynamic_redirect`): when
  `http.host eq "www.adawaty.tools"`, 301 to `concat("https://adawaty.tools", http.request.uri.path)`
  with the query string kept. It was the only rule in that phase. Before it, `www` returned 522.
  Verified: `https://www.adawaty.tools/` -> `301 https://adawaty.tools/`,
  `.../tools/video-splitter/?x=1` -> `301 https://adawaty.tools/tools/video-splitter/?x=1`.
  Google should now consolidate the old `www` links into the apex over the next weeks.
- **Cloudflare security check (2 Dec 2026, read-only)**: Bot Fight Mode off, AI-bot and crawler
  protections disabled, no custom WAF, rate-limit or config rules, no IP/UA access rules; only
  Cloudflare's free managed ruleset and DDoS defaults, security level medium. Nothing here blocks
  Googlebot. **Not checkable on the free plan**: security/firewall events (GraphQL refuses the
  dataset) and any analytics older than 3 days at hourly detail. Details in
  [`docs/SEO-DIAGNOSIS-2026-08.md`](SEO-DIAGNOSIS-2026-08.md).
- **Duplicate hosts: retired (2 Dec 2026).** `workers_dev` is false, so
  `adawaty.abdelazizmaysara4.workers.dev` no longer serves the site. GitHub Pages was disabled and
  `.github/workflows/deploy.yml` was replaced by `validate.yml` (validate only; production stays on
  Workers Builds). `adawaty.tools` and the www 301 are unchanged.
- **Search Console domain property: added, not yet verified (2 Dec 2026).** `sc-domain:adawaty.tools`
  is on the account next to the existing URL-prefix property (which was not removed). Permission is
  `siteUnverifiedUser`. The connector can add a property but cannot issue the DNS TXT token or
  complete verification; the sitemap will be submitted after the property is verified in the
  Search Console UI.
- **Done (0.5.162)**: unknown paths serve `404.html` with HTTP 404 (`assets.not_found_handling:
  "404-page"`). The page is bilingual (formal Arabic and English), noindex, uses root-absolute
  asset paths, and has a search box plus links to popular tools. Tool URLs, `sitemap.xml`,
  `robots.txt` and the www 301 redirect are unchanged.
- Google Search Console showed 342 pages "Discovered - currently not indexed" (0.5.146's fix
  target). The root cause found -- zero static internal links to any tool page, all
  category/all-tools browsing was JS-rendered only -- is fixed. **Not yet confirmed**: whether
  Search Console's indexed-page count actually improves over the following weeks; this needs
  periodic re-checking, not a one-time fix-and-forget.
- A second contributing cause, "thin/near-duplicate content," was found and partially addressed in
  0.5.151: all 628 tool pages shared identical FAQ boilerplate (confirmed word-for-word identical
  between unrelated tools). Added a 4th, category-specific question (19 categories, one each) --
  a real improvement, but pages within the *same* category still share 3 of their 4 questions
  verbatim. Worth revisiting if the indexing metrics don't improve enough from the internal-links
  fix alone: genuinely per-tool FAQ content, or a longer per-tool description, would go further but
  needs real writing effort across up to 628 tools, not a mechanical template change.
- Site traffic is currently very low (roughly a dozen to a few dozen active users/week per GA4,
  and declining week-over-week as of the last check) -- worth a dedicated investigation into
  *why*, separate from the indexing fix, once there's been enough time post-fix to distinguish a
  real trend from small-sample noise.

### Monetization (deliberately paused)
- Currently AdSense only. Alternative/additional ad networks (Media.net, Ezoic) were researched
  and are viable options **once traffic grows meaningfully** -- at current traffic levels, no ad
  network (including AdSense) will produce meaningful revenue, and pursuing alternatives now would
  be effort spent on the wrong bottleneck. Revisit only after traffic is meaningfully higher.

### Security & Encoding tools (partially explored)
- A gap analysis against `docs/tools-master-database.txt` found ~92 planned-but-unbuilt tool IDs in
  this category. Investigation found real, existing coverage under *different* IDs than the plan
  assumed (`hash-generator` covers the MD5/SHA1/SHA256/SHA384/SHA512 group already;
  `security-encoding-extra-tools.js` already covers `hmac-generator`, `base32-encoder-decoder`,
  `crc32-calculator`, `otp-generator`, `pin-generator`, `aes-encryption-tool`, `bcrypt-generator`,
  `pbkdf2-generator`, `rsa-key-generator`, `aes-key-generator`) -- meaning the real remaining gap is
  smaller than the raw ~92 number suggests, but hasn't been re-audited against the actual current
  registry since this was discovered. **Next step, if resumed**: re-run the gap analysis against
  `listToolDefinitions()` directly (not the old master-database file, which uses IDs that don't
  match what actually got built), and only then decide what's genuinely still missing.
- Remaining categories from the original plan not yet investigated for real search demand:
  certificate/PEM tooling, JWT sub-tools beyond `jwt-inspector`, OAuth/PKCE tooling, SSH key
  tooling. Do the same "research real competitor demand first" step already applied to
  `hash-generator`/`aes-encryption-tool`/`currency-converter`/`grammar-checker` before building
  any of these -- several early guesses in this category turned out to already exist or not be
  worth building as separate tools.

### Performance (mobile Core Web Vitals -- 0.5.149 + 0.5.150)
- A live PageSpeed Insights report found a 42/100 mobile performance score (98/100 desktop) with
  the root cause being ~1.7 MB of combined JS loaded per tool page (all 628 tools' code) to render
  one tool. Fixed via a build-time per-tool manifest + scoped dynamic `import()` in
  `tool-page.js` -- a typical page now loads its own tool's definitions file only (e.g. `pdf-merge`
  went from ~1.7 MB to 12 KB). See `tests/product/dynamic-tool-definition-loading.integration.mjs`.
- **Re-measured after deploying, confirming the fix worked**: mobile performance went from 42 to
  **78** on the same URL. The largest remaining finding was "Render-blocking requests -- Est
  savings of 320ms" (separate `main.css`/`product.css` requests) -- fixed in 0.5.150 by merging
  them into a single generated `site.css` at build time. Not yet re-measured post-0.5.150 deploy.
- While fixing the JS bundle-size issue, 4 previously-hidden duplicate tool ids were found and
  resolved (`percentage-calculator`, `discount-calculator`, `age-calculator`, `bmi-calculator`) --
  worth keeping in mind that `tool-definitions.js` may still be worth a periodic audit for other
  inline-vs-file duplication, though the known inline-definition escape hatch that caused this is
  now closed (all tools live in real files under `definitions/`).

### Interactive-tool quality
- `replace-background`/`background-remover`'s "People" mode was just fixed for a real CORS bug
  (0.5.147) but has **not yet been confirmed working in a real browser** -- needs a live smoke
  test before being considered fully resolved.
- `photo-editor` and `website-builder` have not been reviewed or extended in a long time relative
  to the rest of this project's pace; no known open bugs, but also no recent deliberate check-in.

### Cleanup still pending
- `cloudflare-worker/` (the old, now-unused standalone Worker project) was deleted from the repo in
  0.5.140; the actual Cloudflare project of the same name/purpose (`adawaty-workers`) was separately
  deleted by the project owner directly in the Cloudflare dashboard. Confirm no other stray
  Cloudflare projects/resources remain from earlier experimentation (a `temp-github-fetcher` Worker
  and `temp-github-cache` KV namespace were flagged as leftover from an earlier session and may
  still need manual deletion in the dashboard).

---

## How to use this file

- **Before starting new work**: read the "Principles" section above, then check this file's "What's
  genuinely open" section for context on why something is or isn't already done.
- **When finishing a unit of work**: update this file's relevant section in the same commit/session
  as the change, the same way `CHANGELOG.md` gets a new entry -- don't let this file drift out of
  date the way the previous version did for 107 releases.
- **When genuinely unsure whether something already exists**: check the actual code
  (`getToolDefinition()`, `grep` the definitions directory, look at `tools/` on disk) before
  assuming this file's "open" list is complete or before starting to build something that might
  already exist under a different name.

// END OF FILE
