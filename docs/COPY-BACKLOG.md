# Tools still without hand-written copy

Written 6 Dec 2026 (0.5.166). Regenerate the lists below any time with `node scripts/copy-backlog.mjs`
(it reads `scripts/seo-overrides*.mjs`, the tool definitions and a Search Console snapshot).

## Why this list exists

Only a tool with its own copy is indexable (see [`SEO-INDEX-POLICY.md`](SEO-INDEX-POLICY.md)). Every
other tool page works the same but is `noindex, follow` and out of `sitemap.xml`. So this list is also
the list of pages Google is not asked to index. Writing copy is the way a tool gets into the index.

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

Tools without hand-written copy: 493 of 577 (84 have copy).

### A. Seen in Search Console (44 tools), by clicks then impressions

| # | Tool | Category | Clicks | Impressions | Avg position |
|---|---|---|---|---|---|
| 1 | `cash-zakat-calculator` | islamic (review first) | 0 | 6 | 55.5 |
| 2 | `inverse-trigonometric-calculator` | math | 0 | 5 | 49 |
| 3 | `lead-conversion-rate-calculator` | seo | 0 | 5 | 94.2 |
| 4 | `study-plan-calculator` | student | 0 | 5 | 63.2 |
| 5 | `triangle-inradius-calculator` | math | 0 | 5 | 38.8 |
| 6 | `url-normalizer` | developer | 0 | 4 | 68.5 |
| 7 | `binary-to-ip-address` | security-network | 0 | 3 | 44 |
| 8 | `email-click-rate-calculator` | seo | 0 | 3 | 4 |
| 9 | `extract-images-from-powerpoint` | converter | 0 | 3 | 76.7 |
| 10 | `json-array-deduplicator` | developer | 0 | 3 | 64.7 |
| 11 | `list-randomizer` | text | 0 | 3 | 66.3 |
| 12 | `text-file-duplicate-line-remover` | developer | 0 | 3 | 9 |
| 13 | `twitter-card-generator` | seo | 0 | 3 | 60 |
| 14 | `business-zakat-calculator` | islamic (review first) | 0 | 2 | 4 |
| 15 | `hreflang-tag-generator` | seo | 0 | 2 | 40 |
| 16 | `html-to-text-converter` | developer | 0 | 2 | 93.5 |
| 17 | `ideal-gas-pressure-calculator` | engineering | 0 | 2 | 67.5 |
| 18 | `powerpoint-compressor` | converter | 0 | 2 | 61 |
| 19 | `time-addition-calculator` | date-time | 0 | 2 | 5 |
| 20 | `acronym-generator` | text | 0 | 1 | 56 |
| 21 | `audio-looper` | audio | 0 | 1 | 81 |
| 22 | `css-clamp-calculator` | color-css | 0 | 1 | 2 |
| 23 | `csv-column-remover` | developer | 0 | 1 | 4 |
| 24 | `csv-to-excel-converter` | developer | 0 | 1 | 76 |
| 25 | `ecommerce-conversion-rate-calculator` | finance | 0 | 1 | 2 |
| 26 | `expected-value-calculator` | math | 0 | 1 | 11 |
| 27 | `extract-images-from-word` | converter | 0 | 1 | 93 |
| 28 | `fuel-economy-calculator` | home-lifestyle | 0 | 1 | 76 |
| 29 | `gif-to-mp4-converter` | video | 0 | 1 | 90 |
| 30 | `gzip-file-compressor` | developer | 0 | 1 | 7 |
| 31 | `image-average-color-picker` | image | 0 | 1 | 75 |
| 32 | `meta-tag-generator` | seo | 0 | 1 | 84 |
| 33 | `multi-file-sha256-manifest` | developer | 0 | 1 | 7 |
| 34 | `noise-detector` | image | 0 | 1 | 5 |
| 35 | `one-rep-max-calculator` | health (review first) | 0 | 1 | 8 |
| 36 | `password-generator` | security-network | 0 | 1 | 7 |
| 37 | `pbkdf2-generator` | security-network | 0 | 1 | 2 |
| 38 | `query-string-builder` | developer | 0 | 1 | 78 |
| 39 | `required-final-grade-calculator` | student | 0 | 1 | 7 |
| 40 | `standard-error-calculator` | math | 0 | 1 | 92 |
| 41 | `subtitle-burn-in` | video | 0 | 1 | 7 |
| 42 | `text-word-wrapper` | text | 0 | 1 | 5 |
| 43 | `time-duration-calculator` | date-time | 0 | 1 | 1 |
| 44 | `triangle-circumradius-calculator` | math | 0 | 1 | 8 |

### B. Everyday searches, no impressions yet (36 tools, judgement)

`age-calculator`, `audio-merger`, `audio-trimmer`, `base64-encoder-decoder`, `bmi-calculator`, `css-box-shadow-generator`, `csv-to-json-converter`, `currency-converter`, `date-difference-calculator`, `favicon-generator`, `gpa-calculator`, `heic-to-jpg-converter`, `hex-to-rgb-converter`, `image-resizer`, `ipv4-subnet-calculator`, `json-formatter`, `json-to-csv-converter`, `jwt-decoder`, `loan-calculator`, `lorem-ipsum-generator`, `mortgage-calculator`, `open-graph-generator`, `password-strength-checker`, `pdf-protect`, `pdf-splitter`, `pdf-to-excel-converter`, `qr-code-generator`, `robots-txt-generator`, `svg-to-png-converter`, `text-case-converter`, `tip-calculator`, `unix-timestamp-converter`, `uuid-generator`, `video-to-gif-converter`, `video-trimmer`, `wcag-contrast-checker`

### C. Everything else (413 tools), by category

- **developer** (109): `api-key-generator`, `base58-encoder-decoder`, `base64-to-file-converter`, `binary-file-to-hex-converter`, `binary-text-converter`, `cron-expression-builder`, `cron-expression-parser`, `css-beautifier`, `css-gradient-generator`, `css-minifier`, `css-prefixer`, `css-px-rem-converter`, `css-specificity-calculator`, `css-validator`, `csv-column-extractor`, `csv-deduplicator`, `csv-header-renamer`, `csv-row-filter`, `csv-row-sorter`, `csv-to-html-table`, `csv-to-json-lines`, `csv-to-markdown-table`, `csv-to-sql-insert`, `csv-transposer`, `curl-command-generator`, `data-uri-decoder`, `data-uri-encoder`, `dummy-csv-generator`, `dummy-json-generator`, `dummy-sql-generator`, `excel-to-csv-converter`, `excel-to-html-table`, `excel-to-json-converter`, `file-metadata-exporter`, `file-parts-merger`, `file-sha1-checksum`, `file-sha256-checksum`, `file-splitter-to-zip`, `file-to-base64-converter`, `guid-generator`, `gzip-file-decompressor`, `html-beautifier`, `html-class-extractor`, `html-comment-remover`, `html-data-attribute-extractor`, `html-entity-encoder-decoder`, `html-form-field-extractor`, `html-heading-extractor`, `html-id-extractor`, `html-image-source-extractor`, `html-inline-event-remover`, `html-link-extractor`, `html-meta-tag-extractor`, `html-script-remover`, `html-style-remover`, `html-table-to-csv-converter`, `html-tag-counter`, `http-status-code-lookup`, `iban-validator`, `javascript-formatter`, `javascript-minifier`, `javascript-string-escape-tool`, `json-array-sorter`, `json-diff`, `json-file-to-csv-converter`, `json-flattener`, `json-key-sorter`, `json-merge`, `json-minifier`, `json-path-extractor`, `json-property-remover`, `json-schema-validator`, `json-string-escaper`, `json-to-xml-converter`, `json-unflattener`, `json-validator`, `jwt-encoder`, `jwt-inspector`, `markdown-image-extractor`, `markdown-link-extractor`, `mime-type-lookup`, `nanoid-generator`, `ndjson-to-json-converter`, `query-string-parser`, `random-string-generator`, `regex-escape-tool`, `regex-generator`, `regex-tester`, `semver-calculator`, `sql-formatter`, `text-diff-checker`, `text-file-encoding-normalizer`, `text-file-line-sorter`, `text-file-merger`, `ulid-generator`, `unicode-code-point-converter`, `url-domain-extractor`, `url-list-deduplicator`, `url-parser`, `url-query-parameter-remover`, `website-builder`, `xml-compare`, `xml-formatter`, `xml-minifier`, `xml-to-json-converter`, `xml-validator`, `zip-entry-list`, `zip-files-creator`, `zip-single-file-extractor`
- **math** (58): `arc-length-calculator`, `arithmetic-sequence-calculator`, `arithmetic-series-sum-calculator`, `average-rate-of-change-calculator`, `binomial-probability-calculator`, `chord-length-calculator`, `circular-segment-area-calculator`, `coefficient-of-variation-calculator`, `confidence-interval-calculator`, `covariance-calculator`, `decimal-degrees-dms-converter`, `exponential-function-derivative-calculator`, `geometric-mean-calculator`, `geometric-sequence-calculator`, `geometric-series-sum-calculator`, `harmonic-mean-calculator`, `herons-formula-calculator`, `law-of-cosines-angle-calculator`, `law-of-cosines-side-calculator`, `law-of-sines-side-calculator`, `line-equation-two-points-calculator`, `linear-equation-solver`, `linear-regression-calculator`, `logarithm-calculator`, `mean-absolute-deviation-calculator`, `number-base-converter`, `numerical-derivative-calculator`, `odds-probability-converter`, `pearson-correlation-calculator`, `percentage-error-calculator`, `percentile-calculator`, `permutation-calculator`, `point-to-line-distance-calculator`, `polynomial-definite-integral-calculator`, `polynomial-derivative-calculator`, `polynomial-evaluator`, `polynomial-limit-calculator`, `polynomial-tangent-line-calculator`, `power-rule-derivative-calculator`, `probability-calculator`, `pythagorean-theorem-calculator`, `quadratic-equation-calculator`, `quadratic-partial-derivative-calculator`, `quartile-iqr-calculator`, `regular-polygon-calculator`, `riemann-sum-calculator`, `sample-size-calculator`, `scientific-notation-converter`, `sector-area-calculator`, `standard-deviation-calculator`, `three-dimensional-distance-calculator`, `triangle-area-coordinates-calculator`, `triangle-centroid-calculator`, `trigonometric-functions-calculator`, `two-by-two-matrix-calculator`, `two-variable-equation-solver`, `variance-calculator`, `z-score-calculator`
- **image** (38): `add-gradient-background`, `add-image-background`, `add-solid-background`, `auto-crop-image`, `auto-rotate-image`, `background-remover`, `base64-to-image`, `blur-detector`, `color-blindness-simulator`, `compression-analysis`, `dominant-color`, `edit-exif`, `gif-resizer`, `heic-to-png-converter`, `histogram`, `image-collage-maker`, `image-color-inverter`, `image-color-picker`, `image-contact-sheet`, `image-grayscale-converter`, `image-metadata-remover`, `image-sepia-filter`, `image-slider`, `image-svg-tracer`, `image-to-base64`, `image-validator`, `image-watermark-tool`, `meme-generator`, `photo-censor`, `photo-editor`, `photo-strip`, `powerpoint-to-jpg-converter`, `replace-background`, `sharpness-detector`, `social-media-image-pack`, `social-media-image-resizer`, `text-watermark`, `view-exif`
- **text** (32): `anagram-checker`, `bionic-reading-converter`, `caesar-cipher`, `duplicate-line-remover`, `email-address-extractor`, `epub-to-txt-converter`, `grammar-checker`, `initials-generator`, `line-number-adder`, `line-prefix-adder`, `line-sorter`, `line-suffix-adder`, `list-chunker`, `list-difference`, `list-frequency-table`, `list-intersection`, `list-numberer`, `list-reverser`, `list-union`, `morse-code-translator`, `nato-phonetic-alphabet-converter`, `palindrome-checker`, `powerpoint-to-txt-converter`, `reading-time-calculator`, `rot13-converter`, `slug-generator`, `text-reverser`, `text-summarizer`, `url-extractor`, `whitespace-cleaner`, `word-frequency-analyzer`, `word-to-txt-converter`
- **pdf** (26): `epub-to-pdf-converter`, `excel-to-pdf-converter`, `extract-images-pdf`, `grayscale-pdf`, `html-file-to-pdf`, `markdown-to-pdf`, `pdf-blank-page-remover`, `pdf-editor`, `pdf-metadata-cleaner`, `pdf-page-crop`, `pdf-page-extractor`, `pdf-page-interleaver`, `pdf-page-number-adder`, `pdf-page-remover`, `pdf-page-reorderer`, `pdf-page-reverser`, `pdf-page-rotator`, `pdf-page-size-normalizer`, `pdf-sign`, `pdf-text-extractor`, `pdf-to-markdown`, `pdf-to-powerpoint-converter`, `pdf-watermark`, `pdf-workflow`, `powerpoint-to-pdf-converter`, `txt-to-pdf`
- **finance** (24): `break-even-calculator`, `cagr-calculator`, `cart-abandonment-rate-calculator`, `credit-card-payoff-calculator`, `customer-acquisition-cost-calculator`, `customer-lifetime-value-calculator`, `customer-retention-rate-calculator`, `debt-to-income-calculator`, `discount-calculator`, `dividend-yield-calculator`, `emergency-fund-calculator`, `hourly-salary-calculator`, `inflation-calculator`, `inventory-reorder-point-calculator`, `inventory-turnover-calculator`, `investment-fee-calculator`, `loan-affordability-calculator`, `marketplace-fee-profit-calculator`, `net-worth-calculator`, `payback-period-calculator`, `profit-margin-calculator`, `return-on-ad-spend-calculator`, `roi-calculator`, `savings-goal-calculator`
- **health** (17) - formulas and medical wording: state the formula, its source and that it is not advice: `bmr-calculator`, `body-fat-calculator`, `cooper-test-vo2-max-calculator`, `ideal-weight-calculator`, `lean-body-mass-calculator`, `macro-calculator`, `met-calorie-burn-calculator`, `pregnancy-due-date-calculator`, `protein-intake-calculator`, `race-time-predictor`, `running-pace-calculator`, `sleep-cycle-calculator`, `target-heart-rate-calculator`, `tdee-calculator`, `waist-to-height-ratio-calculator`, `waist-to-hip-ratio-calculator`, `water-intake-calculator`
- **security-network** (15): `base32-encoder-decoder`, `bcrypt-generator`, `cidr-range-calculator`, `crc32-calculator`, `csp-header-generator`, `file-signature-viewer`, `hmac-generator`, `ip-address-to-binary`, `mac-address-formatter`, `network-port-lookup`, `otp-generator`, `password-breach-checker`, `password-entropy-calculator`, `rsa-key-generator`, `sri-hash-generator`
- **seo** (14): `advertising-frequency-calculator`, `break-even-roas-calculator`, `canonical-tag-generator`, `click-through-rate-calculator`, `cost-per-click-calculator`, `cost-per-thousand-impressions-calculator`, `email-open-rate-calculator`, `email-unsubscribe-rate-calculator`, `keyword-density-checker`, `seo-checker`, `serp-snippet-preview`, `sitemap-entry-generator`, `social-media-engagement-rate-calculator`, `url-slug-generator`
- **video** (13): `add-audio-to-video`, `images-to-video`, `screen-recorder`, `video-audio-extractor`, `video-crop`, `video-frame-sequence-extractor`, `video-loop`, `video-merge`, `video-resizer`, `video-reverse`, `video-rotate`, `video-speed-changer`, `video-thumbnail-extractor`
- **student** (11): `allowable-absences-calculator`, `attendance-calculator`, `attendance-goal-calculator`, `class-rank-percentile-calculator`, `cumulative-gpa-calculator`, `grade-calculator`, `percentage-to-gpa-calculator`, `pomodoro-session-planner`, `quiz-average-calculator`, `weighted-average-calculator`, `weighted-course-grade-calculator`
- **audio** (11): `audio-equalizer`, `audio-fade-in-out-editor`, `audio-limiter`, `audio-noise-gate`, `audio-normalizer`, `audio-silence-detector`, `audio-splitter`, `audio-waveform-viewer`, `mic-test`, `sound-recorder`, `vocal-remover`
- **date-time** (10): `birthday-countdown-calculator`, `date-add-subtract-calculator`, `decimal-hours-to-time-calculator`, `inclusive-date-range-calculator`, `julian-day-number-calculator`, `months-between-dates-calculator`, `timezone-converter`, `week-number-calculator`, `weekend-days-between-dates-calculator`, `work-hours-calculator`
- **color-css** (10): `color-blender`, `color-tint-shade-generator`, `css-border-radius-generator`, `css-glassmorphism-generator`, `css-loader-generator`, `image-color-extractor`, `rgb-to-hex-converter`, `rgb-to-hsl-converter`, `svg-blob-generator`, `svg-pattern-generator`
- **islamic** (7) - rulings and amounts: check with a qualified source before writing anything: `fasting-days-tracker`, `gold-zakat-calculator`, `qibla-direction-calculator`, `quran-khatma-plan-calculator`, `quran-reading-plan-calculator`, `silver-zakat-calculator`, `tasbeeh-progress-calculator`
- **converter** (6): `excel-compressor`, `json-to-excel-converter`, `pdf-to-csv-converter`, `pdf-to-epub-converter`, `word-compressor`, `word-to-html-converter`
- **engineering** (5): `electrical-power-calculator`, `ohms-law-calculator`, `resistor-combination-calculator`, `voltage-divider-calculator`, `wavelength-frequency-calculator`
- **student-study** (4): `earned-value-management-calculator`, `freelance-hourly-rate-calculator`, `meeting-cost-calculator`, `pert-estimate-calculator`
- **home-lifestyle** (3): `recipe-scaler`, `rent-affordability-calculator`, `wallpaper-roll-calculator`

