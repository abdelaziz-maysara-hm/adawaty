// Fills and flattens PDF form (AcroForm) fields with pdf-lib, in the browser.
// Text that the standard Helvetica font cannot show (Arabic, for example) gets
// its visible appearance from the browser's own text rendering: the value is
// drawn on a canvas, which shapes Arabic correctly, and that image becomes the
// field's appearance. The field's real value is still the typed text.
import { loadPdfLib } from '../pdf-processing.js';
import { parseCheckValue } from './forms-spec.js';

export async function readFormFields(bytes) {
    const lib = await loadPdfLib();
    const document = await lib.PDFDocument.load(bytes, { updateMetadata: false });
    const form = document.getForm();
    return form.getFields().map((field) => describeField(lib, field)).filter(Boolean);
}

function describeField(lib, field) {
    const name = field.getName();
    if (field instanceof lib.PDFTextField) return { name, type: 'text', value: field.getText() ?? '' };
    if (field instanceof lib.PDFCheckBox) return { name, type: 'checkbox', value: field.isChecked() ? 'yes' : 'no' };
    if (field instanceof lib.PDFRadioGroup) return { name, type: 'radio', value: field.getSelected() ?? '', options: field.getOptions() };
    if (field instanceof lib.PDFDropdown) return { name, type: 'dropdown', value: field.getSelected().join(' | '), options: field.getOptions() };
    if (field instanceof lib.PDFOptionList) return { name, type: 'list', value: field.getSelected().join(' | '), options: field.getOptions() };
    return null; // push buttons and signature fields have no value to fill
}

function canEncode(font, text) {
    try {
        font.encodeText(text);
        return true;
    } catch {
        return false;
    }
}

async function textAppearanceImage(text, widthPt, heightPt, multiline) {
    const scale = 3;
    const canvas = window.document.createElement('canvas');
    canvas.width = Math.max(1, Math.ceil(widthPt * scale));
    canvas.height = Math.max(1, Math.ceil(heightPt * scale));
    const context = canvas.getContext('2d');
    const rtl = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/.test(text);
    let size = Math.min(12, heightPt * 0.7) * scale;
    const family = '"Noto Sans Arabic", "Noto Sans", Tahoma, Arial, sans-serif';
    context.font = `${size}px ${family}`;
    const padding = 3 * scale;
    if (!multiline) {
        while (size > 4 * scale && context.measureText(text).width > canvas.width - padding * 2) {
            size -= scale * 0.5;
            context.font = `${size}px ${family}`;
        }
    }
    context.fillStyle = '#000000';
    context.direction = rtl ? 'rtl' : 'ltr';
    context.textAlign = rtl ? 'right' : 'left';
    context.textBaseline = 'middle';
    const x = rtl ? canvas.width - padding : padding;
    if (multiline) {
        const lines = [];
        for (const paragraph of text.split('\n')) {
            let line = '';
            for (const word of paragraph.split(' ')) {
                const next = line ? `${line} ${word}` : word;
                if (context.measureText(next).width > canvas.width - padding * 2 && line) { lines.push(line); line = word; } else line = next;
            }
            lines.push(line);
        }
        lines.forEach((line, i) => context.fillText(line, x, padding + size * (i + 0.6)));
    } else {
        context.fillText(text, x, canvas.height / 2);
    }
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    return new Uint8Array(await blob.arrayBuffer());
}

async function setImageAppearance(lib, document, field, text) {
    const multiline = field.isMultiline?.() ?? false;
    for (const widget of field.acroField.getWidgets()) {
        const rect = widget.getRectangle();
        const png = await document.embedPng(await textAppearanceImage(text, rect.width, rect.height, multiline));
        // Keep the field's own background and border (from its /MK entry) under the text image.
        const characteristics = widget.getAppearanceCharacteristics?.();
        const background = characteristics?.getBackgroundColor?.();
        const border = characteristics?.getBorderColor?.();
        const borderWidth = border ? (widget.getBorderStyle?.()?.getWidth?.() ?? 1) : 0;
        const frame = (background || border) ? lib.drawRectangle({
            x: borderWidth / 2,
            y: borderWidth / 2,
            width: rect.width - borderWidth,
            height: rect.height - borderWidth,
            borderWidth,
            color: background ? lib.componentsToColor(background) : undefined,
            borderColor: border ? lib.componentsToColor(border) : undefined,
            rotate: lib.degrees(0),
            xSkew: lib.degrees(0),
            ySkew: lib.degrees(0),
        }) : [];
        const operators = [
            ...frame,
            lib.pushGraphicsState(),
            ...lib.drawImage('Img', { x: 0, y: 0, width: rect.width, height: rect.height, rotate: lib.degrees(0), xSkew: lib.degrees(0), ySkew: lib.degrees(0) }),
            lib.popGraphicsState(),
        ];
        const stream = document.context.formXObject(operators, {
            BBox: [0, 0, rect.width, rect.height],
            Resources: { XObject: { Img: png.ref } },
        });
        widget.setNormalAppearance(document.context.register(stream));
    }
}

/**
 * pdf-lib's flatten() deletes the widget objects but leaves their references
 * in each page's /Annots array, which some readers report as a broken
 * cross-reference table. Drop those dead references (and an empty AcroForm).
 */
function removeDanglingAnnotations(lib, document) {
    const { PDFName, PDFArray, PDFRef } = lib;
    for (const page of document.getPages()) {
        const annots = page.node.lookup(PDFName.of('Annots'));
        if (!(annots instanceof PDFArray)) continue;
        const kept = annots.asArray().filter((entry) => !(entry instanceof PDFRef) || document.context.lookup(entry) !== undefined);
        if (kept.length === 0) page.node.delete(PDFName.of('Annots'));
        else page.node.set(PDFName.of('Annots'), document.context.obj(kept));
    }
    if (document.getForm().getFields().length === 0) document.catalog.delete(PDFName.of('AcroForm'));
}

/**
 * @param {Uint8Array} bytes
 * @param {{values: Array<{name:string,value:string,line:number}>, adds: Array}} spec
 * @param {{flatten: boolean}} options
 */
export async function fillForm(bytes, spec, { flatten }) {
    const lib = await loadPdfLib();
    const document = await lib.PDFDocument.load(bytes, { updateMetadata: false });
    const form = document.getForm();
    const helvetica = await document.embedFont(lib.StandardFonts.Helvetica);
    const problems = [];
    let added = 0;

    for (const add of spec.adds) {
        if (add.page < 1 || add.page > document.getPageCount()) {
            problems.push({ kind: 'page', line: add.line, name: add.name });
            continue;
        }
        if (form.getFieldMaybe(add.name)) {
            problems.push({ kind: 'exists', line: add.line, name: add.name });
            continue;
        }
        const page = document.getPage(add.page - 1);
        const { width, height } = page.getSize();
        const box = { x: add.x * width, y: height - (add.y + add.h) * height, width: add.w * width, height: add.h * height };
        if (add.kind === 'text') {
            const field = form.createTextField(add.name);
            field.addToPage(page, { ...box, font: helvetica, borderWidth: 1, borderColor: lib.rgb(0.4, 0.4, 0.4), backgroundColor: lib.rgb(1, 1, 1) });
        } else {
            const field = form.createCheckBox(add.name);
            field.addToPage(page, { ...box, borderWidth: 1, borderColor: lib.rgb(0.2, 0.2, 0.2), backgroundColor: lib.rgb(1, 1, 1) });
        }
        added += 1;
    }

    const imageAppearances = [];
    const filled = [];
    for (const { name, value, line } of spec.values) {
        const field = form.getFieldMaybe(name);
        if (!field) {
            problems.push({ kind: 'missing', line, name });
            continue;
        }
        try {
            if (field instanceof lib.PDFTextField) {
                const max = field.getMaxLength();
                if (max !== undefined && value.length > max) {
                    problems.push({ kind: 'too-long', line, name, max });
                    continue;
                }
                field.setText(value || undefined);
                if (value && !canEncode(helvetica, value)) imageAppearances.push({ field, value });
                else field.updateAppearances(helvetica);
            } else if (field instanceof lib.PDFCheckBox) {
                const checked = parseCheckValue(value);
                if (checked === null) {
                    problems.push({ kind: 'check', line, name });
                    continue;
                }
                if (checked) field.check(); else field.uncheck();
            } else if (field instanceof lib.PDFRadioGroup) {
                const option = field.getOptions().find((o) => o.toLowerCase() === value.toLowerCase());
                if (!value) field.clear();
                else if (!option) { problems.push({ kind: 'option', line, name }); continue; } else field.select(option);
            } else if (field instanceof lib.PDFDropdown || field instanceof lib.PDFOptionList) {
                const wanted = value.split('|').map((v) => v.trim()).filter(Boolean);
                const options = field.getOptions();
                const picked = wanted.map((v) => options.find((o) => o.toLowerCase() === v.toLowerCase()) ?? null);
                const editable = field instanceof lib.PDFDropdown && field.isEditable();
                if (picked.some((p) => p === null) && !editable) { problems.push({ kind: 'option', line, name }); continue; }
                if (!wanted.length) field.clear();
                else field.select(picked.map((p, i) => p ?? wanted[i]).slice(0, field instanceof lib.PDFOptionList ? undefined : 1));
                const shown = picked.map((p, i) => p ?? wanted[i]).join(', ');
                if (shown && !canEncode(helvetica, shown)) imageAppearances.push({ field, value: shown });
                else field.updateAppearances(helvetica);
            } else {
                problems.push({ kind: 'unsupported', line, name });
                continue;
            }
            if (value !== '') filled.push(name);
        } catch {
            problems.push({ kind: 'failed', line, name });
        }
    }
    for (const { field, value } of imageAppearances) await setImageAppearance(lib, document, field, value);

    // Fields that were never given a visible appearance (common in files from
    // some form designers) get one now, so flattening keeps their values.
    for (const field of form.getFields()) {
        const widgets = field.acroField.getWidgets();
        if (widgets.every((widget) => widget.getAppearances()?.normal)) continue;
        try {
            field.updateAppearances?.(helvetica);
        } catch {
            const value = field instanceof lib.PDFTextField ? field.getText() : null;
            if (value) await setImageAppearance(lib, document, field, value);
        }
    }

    const fieldCount = form.getFields().length;
    if (flatten) {
        form.flatten({ updateFieldAppearances: false });
        removeDanglingAnnotations(lib, document);
    }
    const out = await document.save({ updateFieldAppearances: false });
    return { bytes: out, filled, added, problems, fieldCount, flattened: Boolean(flatten) };
}

// END OF FILE
