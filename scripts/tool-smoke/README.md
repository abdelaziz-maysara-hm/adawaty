# Tool smoke test (real browser)

Opens every published tool in headless Chromium against a local copy of the
site, fills it with real sample files or values, submits, and checks what
comes out. Results go to `.tool-smoke/results.json` (git-ignored) and feed the
per-tool table in [`docs/TOOL-STATUS.md`](../../docs/TOOL-STATUS.md).

```bash
npm ci && npx playwright install chromium
npm run prepare:media-runtime && npm run generate:product
npm run test:smoke                                   # all tools, 4 at a time
npm run test:smoke -- --only=pdf-merge,word-counter  # a few tools
npm run test:smoke -- --concurrency=6 --no-fail      # don't exit 1 on FAIL
node scripts/tool-smoke/write-status.mjs             # refresh the table in docs/TOOL-STATUS.md
npm run test:smoke:converter                         # image-format-converter: 8 inputs x 5 outputs, transparency, quality
npm run test:smoke:fixes                             # the limits fixed in 0.5.166 (nested lists, merge error, PIN filter, ...)
npm run test:smoke:merged                            # the 60 old URLs, presets and the seven tools that absorbed them
npm run test:smoke:claims                            # what the 0.5.166 copy says: sizes, timings, names, refusals
```

Needs `ffmpeg`/`ffprobe`, `pdfinfo`/`pdftotext` (poppler-utils) and `espeak-ng` (the `speech.mp3` fixture for
`speech-to-text`; `sudo apt-get install espeak-ng`) on the PATH, and Python
with `pillow pillow-heif python-docx openpyxl python-pptx` for the sample
files (`PYTHON=/path/to/python` to choose the interpreter). The CI workflow
`.github/workflows/tool-smoke.yml` installs all of this. The PDF fixtures and
checks also use the `pdf-lib` and `@neslinesli93/qpdf-wasm` dev dependencies
(installed by `npm ci`). `pdf-translate` downloads its model from Hugging Face
(about 110 MB per direction), so it needs network access; the CI workflow uses
`--timeout=400000` for it.

## What a result means

| Status | Meaning |
|---|---|
| PASS | The tool returned a result without an error, and any downloaded file has the right type and content (size, magic bytes, ZIP/Office structure, JSON parses, `pdfinfo` page count, `ffprobe` duration and streams). For the tools listed in `overrides.json` with `expect`, `expectFile`, `expectPages`, `pdfPassword`, `negative` or one of the PDF content checks below, the exact value/content was also checked. |
| PARTIAL | A result came out but something looks wrong (unexpected value, suspicious text, a page error). |
| FAIL | The tool showed an error for valid input, the download is broken, or the page crashed. |
| UNTESTED | The tool cannot run headless (for example a WebGPU-only mode). |

For most tools PASS means "works and produces a valid file", not "the number is
exactly right": exact values are only checked where `overrides.json` says so.

## Files

- `run-smoke.mjs` — the runner (`--only`, `--from`, `--limit`, `--resume`, `--concurrency`, `--timeout`, `--base`, `--out`, `--no-fail`).
- `server.mjs` — static server for the repo; `/api/*` is handed to the real `worker-entry.js`.
- `ai-mock.mjs` — local Workers AI bindings for that Worker: a mock `AI` with recognisable "Mock cloud …" output, the real `AiQuota` ledger in memory, and an always-allowing `AI_BURST`. A page opened with `?ai=exhausted` gets the "daily allocation used up" error, so the in-browser fallback is tested. `SMOKE_AI=off` removes the bindings.
- `make-fixtures.py`, `make-pdf-fixtures.mjs` — generate the sample files into `.tool-smoke/fixtures` (nothing binary is committed).
- `inputs.mjs` — picks sample files and values per tool.
- `check-output.mjs` — inspects downloaded files.
- `pdf-checks.mjs` — PDF content checks used by `overrides.json`.
- `custom-scenarios.mjs` — scripted checks for the 7 hand-made interactive pages (the summarizer and grammar checker include their cloud modes and fallback).
- `overrides.json` — per-tool inputs and exact-result checks.
- `fixes-smoke.mjs`, `merged-families-smoke.mjs`, `copy-claims-smoke.mjs`, `image-converter-matrix.mjs` — focused suites with their own fixtures (`.tool-smoke/*-fixtures`, git-ignored) that read every output back with ffprobe, Pillow or pdfinfo. Each accepts `--base=https://adawaty.tools` to run against the live site (the merged-families one then follows the real 301s).
- `write-status.mjs` — writes the per-tool table in `docs/TOOL-STATUS.md`.

`--base=https://adawaty.tools` runs the same checks against the live site.

## `overrides.json` options

Besides `files`, `values`, `expect`, `expectFile`, `expectPages`, `pdfPassword`
and `negative`:

| Option | What it does |
|---|---|
| `variants` | Extra runs of the same tool, each a full override (own files, values and checks). Their downloads are saved as `<tool>__v<n>__<name>`. |
| `query` | Appended to the page URL, for example `?ai=exhausted`. |
| `localOnly` | Skip this variant with `--base` (it needs the local AI mock). |
| `declineCloud` | Dismiss the cloud consent prompt instead of accepting it (runs with `values.engine = cloud` accept it otherwise). |
| `waitAfterFile` | A function (as a string) to wait for after the files are set, for pages that read the file before the form is ready (for example `pdf-forms` listing the fields). |
| `drag` | Drag on a canvas (`selector`, `from`, `to` as fractions of its size), for example a redaction area on the `pdf-redact` preview. |
| `expectPdfText` / `forbidPdfText` | Regex that must / must not match the `pdftotext` output of the downloaded PDF. |
| `forbidRawText` | Regex that must not match the PDF's decompressed bytes (qpdf `--qdf --decode-level=all`), so text that is hidden but still in the file is caught. |
| `expectNotEncrypted` | The PDF must open with no password. |
| `expectFormValues` / `expectNoFormFields` | Form field values read back with pdf-lib, or no fields left after flattening. |

Every downloaded PDF is also checked for poppler structure errors (such as
"Invalid XRef entry").

PDF fixtures made by `make-pdf-fixtures.mjs` include `locked.pdf` (open
password `open-1234`), `restricted.pdf`, `damaged.pdf`, `form.pdf`,
`compare-a.pdf`/`compare-b.pdf`, `redact.pdf` and `translate-en.pdf`/`translate-ar.pdf`.
`make-fixtures.py` also writes `speech.mp3`, spoken English from espeak-ng, for `speech-to-text`.
