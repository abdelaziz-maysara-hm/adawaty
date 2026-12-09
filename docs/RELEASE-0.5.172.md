# 0.5.172: eight file-tool guides in Arabic and English

Added distinct pages' copy for text-file line deduplication, GZIP compression and decompression, multi-file checksums, DOCX and PPTX image extraction, CSV to Excel, and image average/dominant colors. Actual fixtures verify text encoding and leading zeroes, output file names, byte-for-byte recovery, unchanged embedded PNG bytes, and the all-transparent image rejection.

Run `node scripts/tool-smoke/file-guide-smoke.mjs` to reproduce the real Chromium checks in both languages. Requirements: Playwright Chromium (or `CHROME_PATH`), curl, and Python with Pillow, python-docx, python-pptx, and openpyxl. All files are synthetic and stay local. Only two pinned public CDN assets for package processing are fetched.

577 tools remain; 151 per-language tool pages are eligible for indexing, 426 intentionally stay noindex, and the sitemap contains 372 URLs. No tool runtime, shared UX or specialist pages changed.
