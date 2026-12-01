/** Writes text PDFs (real selectable text) into the fixtures dir using headless Chromium. */
import path from 'node:path';
import { chromium } from 'playwright';

export async function makePdfFixtures(outDir) {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    const pages = (n, label) => Array.from({ length: n }, (_, i) => (
        `<section style="page-break-after:always;font:20px sans-serif;padding:40px">`
        + `<h1>${label} page ${i + 1}</h1><p>Hello world. This is page ${i + 1} of a sample PDF with selectable text.</p>`
        + `<table border="1" cellpadding="6"><tr><th>name</th><th>score</th></tr><tr><td>Ali</td><td>9${i}</td></tr><tr><td>Mona</td><td>8${i}</td></tr></table>`
        + `<p dir="rtl" lang="ar">هذا نص عربي للتجربة.</p></section>`
    )).join('');
    for (const [name, count, label] of [['multi.pdf', 3, 'Sample'], ['text.pdf', 2, 'Text'], ['text2.pdf', 1, 'Second']]) {
        await page.setContent(`<!doctype html><html><body style="margin:0">${pages(count, label)}</body></html>`);
        await page.pdf({ path: path.join(outDir, name), format: 'A4' });
    }
    await browser.close();
}
