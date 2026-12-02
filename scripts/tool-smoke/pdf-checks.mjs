/**
 * Deeper checks on downloaded PDFs for the overrides that ask for them:
 *   expectPdfText / forbidPdfText  regex on the text pdftotext extracts
 *   forbidRawText                  regex on the uncompressed file (qpdf --qdf), so text hidden in
 *                                  any object (content streams, metadata, annotations) is caught
 *   expectNotEncrypted             pdfinfo must report "Encrypted: no"
 *   expectFormValues               {field: value} read back with pdf-lib
 *   expectNoFormFields             the form was flattened
 * Any of these also fails the tool when poppler reports structure errors in the file.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { PDFDocument, PDFCheckBox, PDFDropdown, PDFRadioGroup, PDFTextField } from 'pdf-lib';
import createQpdf from '@neslinesli93/qpdf-wasm';

const require = createRequire(import.meta.url);

function pdfText(file) {
    return execFileSync('pdftotext', ['-enc', 'UTF-8', file, '-'], { stdio: 'pipe', encoding: 'utf8' });
}

async function rawUncompressed(file) {
    const wasmDir = path.dirname(require.resolve('@neslinesli93/qpdf-wasm'));
    const module = await createQpdf({ noInitialRun: true, locateFile: (name) => path.join(wasmDir, name) });
    module.FS.writeFile('/in.pdf', readFileSync(file));
    module.callMain(['--qdf', '--object-streams=disable', '--decode-level=all', '/in.pdf', '/out.pdf']);
    return Buffer.from(module.FS.readFile('/out.pdf')).toString('latin1');
}

async function formValues(file) {
    const document = await PDFDocument.load(readFileSync(file), { updateMetadata: false });
    const values = {};
    for (const field of document.getForm().getFields()) {
        const name = field.getName();
        if (field instanceof PDFTextField) values[name] = field.getText() ?? '';
        else if (field instanceof PDFCheckBox) values[name] = field.isChecked() ? 'yes' : 'no';
        else if (field instanceof PDFDropdown) values[name] = field.getSelected().join('|');
        else if (field instanceof PDFRadioGroup) values[name] = field.getSelected() ?? '';
    }
    return values;
}

export async function checkPdfOverride(file, override) {
    const problems = [];
    // Readers such as poppler repair broken files silently; their warnings show real structure errors.
    const strict = spawnSync('pdftotext', ['-enc', 'UTF-8', file, '-'], { encoding: 'utf8' });
    const structureError = (strict.stderr || '').split('\n').find((line) => /Syntax Error|Internal Error|xref/i.test(line));
    if (structureError) problems.push(`PDF structure error reported by poppler: ${structureError.slice(0, 120)}`);
    if (override.expectPdfText || override.forbidPdfText) {
        const text = pdfText(file);
        if (override.expectPdfText && !new RegExp(override.expectPdfText, 'i').test(text)) problems.push(`expected PDF text /${override.expectPdfText}/ not found`);
        if (override.forbidPdfText && new RegExp(override.forbidPdfText, 'i').test(text)) problems.push(`redacted text /${override.forbidPdfText}/ is still in the PDF text`);
    }
    if (override.forbidRawText) {
        const raw = await rawUncompressed(file);
        if (new RegExp(override.forbidRawText, 'i').test(raw)) problems.push(`redacted text /${override.forbidRawText}/ is still inside the PDF objects`);
    }
    if (override.expectNotEncrypted) {
        const info = execFileSync('pdfinfo', [file], { stdio: 'pipe', encoding: 'utf8' });
        if (!/Encrypted:\s+no/.test(info)) problems.push('output PDF is still encrypted');
    }
    if (override.expectFormValues || override.expectNoFormFields) {
        const values = await formValues(file);
        for (const [name, value] of Object.entries(override.expectFormValues ?? {})) {
            if (values[name] !== value) problems.push(`form field "${name}" is "${values[name]}", expected "${value}"`);
        }
        if (override.expectNoFormFields && Object.keys(values).length) problems.push(`form still has ${Object.keys(values).length} fields after flattening`);
    }
    return problems;
}
