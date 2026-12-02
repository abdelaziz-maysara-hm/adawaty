/**
 * Writes the PDF sample files into the fixtures dir. Nothing binary is committed:
 * text PDFs are printed by headless Chromium, the rest is derived from them with
 * pdf-lib (forms, damaged structure) and qpdf (encryption).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { chromium } from 'playwright';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import createQpdf from '@neslinesli93/qpdf-wasm';

const require = createRequire(import.meta.url);

async function qpdf(args, input) {
    const wasmDir = path.dirname(require.resolve('@neslinesli93/qpdf-wasm'));
    const module = await createQpdf({ noInitialRun: true, locateFile: (file) => path.join(wasmDir, file) });
    module.FS.writeFile('/in.pdf', input);
    const code = module.callMain([...args.map((a) => (a === 'IN' ? '/in.pdf' : a === 'OUT' ? '/out.pdf' : a))]);
    if (code !== 0) throw new Error(`qpdf ${args.join(' ')} exited with ${code}`);
    return module.FS.readFile('/out.pdf');
}

const html = (body) => `<!doctype html><html><body style="margin:0;font:18px sans-serif">${body}</body></html>`;
const section = (inner) => `<section style="page-break-after:always;padding:40px">${inner}</section>`;

export async function makePdfFixtures(outDir) {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    const pages = (n, label) => Array.from({ length: n }, (_, i) => (
        `<section style="page-break-after:always;font:20px sans-serif;padding:40px">`
        + `<h1>${label} page ${i + 1}</h1><p>Hello world. This is page ${i + 1} of a sample PDF with selectable text.</p>`
        + `<table border="1" cellpadding="6"><tr><th>name</th><th>score</th></tr><tr><td>Ali</td><td>9${i}</td></tr><tr><td>Mona</td><td>8${i}</td></tr></table>`
        + `<p dir="rtl" lang="ar">هذا نص عربي للتجربة.</p></section>`
    )).join('');
    const print = async (name, body) => {
        await page.setContent(html(body));
        await page.pdf({ path: path.join(outDir, name), format: 'A4' });
    };
    for (const [name, count, label] of [['multi.pdf', 3, 'Sample'], ['text.pdf', 2, 'Text'], ['text2.pdf', 1, 'Second']]) {
        await print(name, pages(count, label));
    }
    // Comparison pair: one word changed and one sentence added on page 2.
    const contract = (price, extra) => section('<h1>Service agreement</h1><p>The client pays the agreed fee every month.</p><p>The monthly fee is ' + price + ' dollars.</p>')
        + section(`<h2>Terms</h2><p>Either party may end this agreement with thirty days notice.</p>${extra}`);
    await print('compare-a.pdf', contract('500', ''));
    await print('compare-b.pdf', contract('650', '<p>Late payments carry a five percent charge.</p>'));
    // Redaction sample: personal data on page 1, nothing sensitive on page 2.
    await print('redact.pdf', section('<h1>Customer record</h1><p>Customer: Mona Ali</p><p>Card number 4111-2222-3333</p><p>Email mona.ali@example.com</p><p>Phone +20 100 123 4567</p><p>Status: active</p>')
        + section('<h1>Public summary</h1><p>This page has no personal data.</p>'));
    // Translation sample (English).
    await print('translate-en.pdf', section('<h1>Meeting notice</h1><p>The meeting has been moved to Thursday at ten in the morning.</p><p>Please submit the invoice before the end of the month.</p>'));
    await print('translate-ar.pdf', section('<div dir="rtl" lang="ar"><h1>إشعار اجتماع</h1><p>تم نقل الاجتماع إلى يوم الخميس الساعة العاشرة صباحًا.</p><p>يرجى تقديم الفاتورة قبل نهاية الشهر.</p></div>'));
    await browser.close();

    const text = readFileSync(path.join(outDir, 'text.pdf'));
    // Password-protected (AES-256) and restrictions-only copies.
    writeFileSync(path.join(outDir, 'locked.pdf'), await qpdf(['IN', '--encrypt', 'open-1234', 'owner-5678', '256', '--', 'OUT'], text));
    writeFileSync(path.join(outDir, 'restricted.pdf'), await qpdf(['IN', '--encrypt', '', 'owner-5678', '256', '--print=none', '--extract=n', '--modify=none', '--', 'OUT'], text));

    // Damaged copy: classic xref table whose offsets no longer match (bytes inserted after the header) and a wrong startxref.
    const plain = await (await PDFDocument.load(text)).save({ useObjectStreams: false });
    let damaged = Buffer.from(plain).toString('latin1');
    damaged = damaged.replace(/^(%PDF-\d\.\d\r?\n)/, '$1%this line shifts every object offset\n');
    damaged = damaged.replace(/startxref\s+\d+/, 'startxref\n123');
    writeFileSync(path.join(outDir, 'damaged.pdf'), Buffer.from(damaged, 'latin1'));

    // AcroForm sample with text, checkbox, dropdown and radio fields.
    const formDoc = await PDFDocument.create();
    const font = await formDoc.embedFont(StandardFonts.Helvetica);
    const formPage = formDoc.addPage([595, 842]);
    const form = formDoc.getForm();
    formPage.drawText('Registration form', { x: 50, y: 780, size: 20, font });
    const label = (textValue, y) => formPage.drawText(textValue, { x: 50, y, size: 12, font });
    label('Full name', 720);
    form.createTextField('Full name').addToPage(formPage, { x: 150, y: 712, width: 300, height: 22, font });
    label('Email', 680);
    form.createTextField('Email').addToPage(formPage, { x: 150, y: 672, width: 300, height: 22, font });
    label('Agree', 640);
    form.createCheckBox('Agree').addToPage(formPage, { x: 150, y: 636, width: 16, height: 16 });
    label('Country', 600);
    const country = form.createDropdown('Country');
    country.addOptions(['Egypt', 'Saudi Arabia', 'UAE']);
    country.addToPage(formPage, { x: 150, y: 592, width: 200, height: 22, font });
    label('Plan', 560);
    const plan = form.createRadioGroup('Plan');
    plan.addOptionToPage('Basic', formPage, { x: 150, y: 556, width: 14, height: 14 });
    plan.addOptionToPage('Pro', formPage, { x: 220, y: 556, width: 14, height: 14 });
    writeFileSync(path.join(outDir, 'form.pdf'), await formDoc.save());
}
