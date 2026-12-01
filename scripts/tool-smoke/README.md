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
```

Needs `ffmpeg`/`ffprobe` and `pdfinfo` (poppler-utils) on the PATH, and Python
with `pillow pillow-heif python-docx openpyxl python-pptx` for the sample
files (`PYTHON=/path/to/python` to choose the interpreter). The CI workflow
`.github/workflows/tool-smoke.yml` installs all of this.

## What a result means

| Status | Meaning |
|---|---|
| PASS | The tool returned a result without an error, and any downloaded file has the right type and content (size, magic bytes, ZIP/Office structure, JSON parses, `pdfinfo` page count, `ffprobe` duration and streams). For the tools listed in `overrides.json` with `expect`, `expectFile`, `expectPages`, `pdfPassword` or `negative`, the exact value/content was also checked. |
| PARTIAL | A result came out but something looks wrong (unexpected value, suspicious text, a page error). |
| FAIL | The tool showed an error for valid input, the download is broken, or the page crashed. |
| UNTESTED | The tool cannot run headless (for example a WebGPU-only mode). |

For most tools PASS means "works and produces a valid file", not "the number is
exactly right": exact values are only checked where `overrides.json` says so.

## Files

- `run-smoke.mjs` — the runner (`--only`, `--from`, `--limit`, `--resume`, `--concurrency`, `--timeout`, `--base`, `--out`, `--no-fail`).
- `server.mjs` — static server for the repo; `/api/*` is handed to the real `worker-entry.js`.
- `make-fixtures.py`, `make-pdf-fixtures.mjs` — generate the sample files into `.tool-smoke/fixtures` (nothing binary is committed).
- `inputs.mjs` — picks sample files and values per tool.
- `check-output.mjs` — inspects downloaded files.
- `custom-scenarios.mjs` — scripted checks for the 7 hand-made interactive pages.
- `overrides.json` — per-tool inputs and exact-result checks.
- `write-status.mjs` — writes the per-tool table in `docs/TOOL-STATUS.md`.

`--base=https://adawaty.tools` runs the same checks against the live site.
