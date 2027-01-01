import './site-navigation.js?v=s7b42';
import { recordToolVisit } from './usage-tracking.js?v=s7b41';

/**
 * Dynamically imports only the single definitions file this page's own
 * tool actually lives in (see data-tool-definition-file, set at build
 * time by generate-product-pages.mjs's manifest), instead of the
 * previous static import of tool-definitions.js -- which pulled in
 * all 123 definition files (~1.7 MB combined) for every single tool
 * page, confirmed as the direct cause of a 42/100 mobile PageSpeed
 * Insights score (vs. 98/100 desktop) via a live report, with "Reduce
 * unused JavaScript -- Est savings of 255 KiB" as a specific finding.
 *
 * Each definitions file exports one or more tool-id-keyed objects
 * under varying export names (no consistent naming convention across
 * files to rely on), so this searches every exported object in the
 * imported module for the matching tool id rather than assuming a
 * specific export name.
 */
async function loadToolDefinition(id, definitionFilePath) {
    if (!definitionFilePath) return null;
    const module = await import(definitionFilePath + new URL(import.meta.url).search);
    for (const exportedValue of Object.values(module)) {
        if (exportedValue && typeof exportedValue === 'object' && id in exportedValue) {
            return exportedValue[id];
        }
    }
    return null;
}

const root = document.documentElement;
const page = document.querySelector('[data-tool-page]');
const toolId = page?.dataset.toolPage ?? '';
const definitionFilePath = page?.dataset.toolDefinitionFile ?? '';
let tool = null;
const form = document.querySelector('#tool-form');
const result = document.querySelector('#tool-result');
const languageButton = document.querySelector('#tool-language-toggle');
const currentYear = document.querySelector('#current-year');
const resultPreview = document.querySelector('#result-preview');
const resultDownload = document.querySelector('#result-download');
const progress = document.querySelector('#tool-progress');
const progressLabel = document.querySelector('#tool-progress-label');
let resultObjectUrl = '';

function translate(value, language) {
    return value?.[language] ?? value?.en ?? '';
}

function getLanguage() {
    return root.dataset.language === 'en' ? 'en' : 'ar';
}

/**
 * Site-wide number-field safety net:
 * 1. A required number field that only shows a placeholder looks filled in but
 *    blocks the form, so a numeric placeholder becomes the real starting value.
 * 2. A step whose grid is anchored on an odd `min` (e.g. min 0.000001, step 0.1)
 *    makes the browser reject round numbers such as 5 or 10; in that case the
 *    field accepts any value instead.
 */
function prepareNumberInput(element) {
    const placeholder = element.placeholder.trim();
    if (element.value === '' && placeholder !== '' && Number.isFinite(Number(placeholder))) {
        const value = Number(placeholder);
        const min = element.min === '' ? -Infinity : Number(element.min);
        const max = element.max === '' ? Infinity : Number(element.max);
        if (value >= min && value <= max) element.value = placeholder;
    }
    if (element.getAttribute('step') === 'any') return;
    // Without a step attribute the browser uses step 1, anchored on min.
    const step = element.hasAttribute('step') ? Number(element.getAttribute('step')) : 1;
    if (!(step > 0)) return;
    const base = element.min === '' ? 0 : Number(element.min);
    // `onGrid(0)` asks whether the min-anchored grid also contains whole numbers.
    const onGrid = (number) => {
        const units = (number - base) / step;
        return Math.abs(units - Math.round(units)) < 1e-7;
    };
    const minOffGrid = element.min !== '' && !onGrid(0);
    const valueOffGrid = element.value !== '' && !onGrid(Number(element.value));
    if (minOffGrid || valueOffGrid) element.setAttribute('step', 'any');
}

function createInput(input, language) {
    const group = document.createElement('label');
    group.className = 'product-field';
    group.htmlFor = input.id;

    const label = document.createElement('span');
    label.className = 'product-field-label';
    label.textContent = translate(input.label, language);
    group.append(label);

    const control = document.createElement('span');
    control.className = 'product-control';
    const tagName = input.type === 'select'
        ? 'select'
        : input.type === 'textarea' ? 'textarea' : 'input';
    const element = document.createElement(tagName);
    element.id = input.id;
    element.name = input.id;
    element.required = input.required !== false;

    if (input.type === 'select') {
        // `option.group` ({ar,en} label) puts consecutive options under one <optgroup>.
        let groupElement = null;
        let groupKey = null;
        for (const option of input.options) {
            const optionElement = document.createElement('option');
            optionElement.value = option.value;
            optionElement.textContent = translate(option.label, language);
            if (option.group) {
                const key = translate(option.group, 'en');
                if (key !== groupKey) {
                    groupElement = document.createElement('optgroup');
                    groupElement.label = translate(option.group, language);
                    groupKey = key;
                    element.append(groupElement);
                }
                groupElement.append(optionElement);
            } else {
                groupKey = null;
                element.append(optionElement);
            }
        }
        // Optional default: per-language first (e.g. OCR), then defaultValue/value.
        const preferred = input.defaultByLanguage?.[language] ?? input.defaultValue ?? input.value;
        if (preferred !== undefined && input.options.some((option) => option.value === preferred)) {
            element.value = preferred;
        }
    } else if (input.type === 'textarea') {
        element.rows = input.rows ?? 8;
        if (toolId === 'text-to-handwriting') element.dir = 'auto';
        element.placeholder = resolvePlaceholder(input, language);
        if (input.value !== undefined && input.value !== '') {
            element.value = String(input.value);
        }
    } else {
        element.type = input.type;
        element.inputMode = input.type === 'number' ? 'decimal' : '';

        for (const attribute of ['min', 'max', 'step', 'accept', 'multiple', 'value']) {
            if (input[attribute] !== undefined) {
                element.setAttribute(attribute, String(input[attribute]));
            }
        }
        element.placeholder = resolvePlaceholder(input, language);
        // Honor value / defaultValue so required number fields are not empty
        // (a missing placeholder used to block submit with "Please fill out this field").
        if (input.type !== 'file') {
            const starting = input.value ?? input.defaultValue;
            if (element.value === '' && starting !== undefined && starting !== '') {
                element.value = String(starting);
            }
        }
        if (input.type === 'number') prepareNumberInput(element);
    }

    control.append(element);

    let chipList = null;
    if (input.type === 'file' && input.multiple) {
        chipList = document.createElement('ul');
        chipList.className = 'product-file-chips';

        const sameFile = (a, b) => a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

        const applyFiles = (files) => {
            if (input.reorderable) {
                clearProcessedOutput();
                result.hidden = true;
            }
            element._accumulatedFiles = files;
            const transfer = new DataTransfer();
            for (const file of files) transfer.items.add(file);
            element.files = transfer.files;
            renderChips();
        };

        const renderChips = () => {
            const files = element._accumulatedFiles ?? [];
            chipList.replaceChildren(
                ...files.map((file, index) => {
                    const item = document.createElement('li');
                    item.className = 'product-file-chip';
                    const name = document.createElement('span');
                    name.textContent = `${index + 1}. ${file.name}`;
                    item.append(name);
                    if (input.reorderable) {
                        for (const delta of [-1, 1]) {
                            const destination = index + delta;
                            const move = document.createElement('button');
                            move.type = 'button';
                            move.className = 'product-file-chip-remove file-move';
                            move.textContent = delta < 0 ? '↑' : '↓';
                            const action = language === 'ar'
                                ? (delta < 0 ? 'تقديم' : 'تأخير')
                                : (delta < 0 ? 'Move up' : 'Move down');
                            move.setAttribute('aria-label', action + ' ' + file.name);
                            move.disabled = destination < 0 || destination >= files.length;
                            move.addEventListener('click', () => {
                                const ordered = files.slice();
                                ordered.splice(destination, 0, ...ordered.splice(index, 1));
                                applyFiles(ordered);
                                chipList.children[destination].querySelector('.file-move:enabled')?.focus();
                            });
                            item.append(move);
                        }
                    }
                    const remove = document.createElement('button');
                    remove.type = 'button';
                    remove.className = 'product-file-chip-remove';
                    remove.setAttribute('aria-label', language === 'ar' ? 'حذف ' + file.name : 'Remove ' + file.name);
                    remove.textContent = '×';
                    remove.addEventListener('click', () => {
                        applyFiles(files.filter((_, i) => i !== index));
                    });
                    item.append(remove);
                    return item;
                }),
            );
        };

        element.addEventListener('change', () => {
            const previous = element._accumulatedFiles ?? [];
            const incoming = Array.from(element.files ?? []);
            const merged = [...previous];
            for (const file of incoming) {
                if (!merged.some((existing) => sameFile(existing, file))) {
                    merged.push(file);
                }
            }
            applyFiles(merged);
        });
    }

    const unit = translate(input.unit, language);

    if (unit) {
        const unitElement = document.createElement('span');
        unitElement.className = 'product-unit';
        unitElement.textContent = unit;
        control.append(unitElement);
    }

    group.append(control);
    if (chipList) group.append(chipList);
    return group;
}

function resolvePlaceholder(input, language) {
    if (input.placeholder && typeof input.placeholder === 'object') {
        return translate(input.placeholder, language);
    }

    const placeholder = String(input.placeholder ?? '');
    if (language === 'en' && /[\u0600-\u06FF]/.test(placeholder)) {
        return translate(input.label, 'en');
    }
    return placeholder;
}

/**
 * Pre-fills select and number fields from the page URL (`?targetKb=50`,
 * `?format=mp3`). The Worker's 301 redirects from merged tool pages add
 * these so an old link opens the merged tool with its old settings. A value
 * that is not one of the select's options, or a number outside the field's
 * min/max, is ignored.
 */
function applyQueryPresets() {
    let params;
    try {
        params = new URLSearchParams(window.location.search);
    } catch {
        return;
    }
    for (const input of tool.inputs) {
        if (!params.has(input.id)) continue;
        const element = form.elements.namedItem(input.id);
        const wanted = params.get(input.id);
        if (!element || wanted === null) continue;
        if (input.type === 'select') {
            if (input.options.some((option) => option.value === wanted)) element.value = wanted;
        } else if (input.type === 'number') {
            const number = Number(wanted);
            const inRange = Number.isFinite(number)
                && (input.min === undefined || number >= input.min)
                && (input.max === undefined || number <= input.max);
            if (wanted.trim() !== '' && inRange) element.value = String(number);
        }
    }
}

let presetsApplied = false;

function renderForm(language) {
    form.replaceChildren(
        ...tool.inputs.map((input) => createInput(input, language)),
    );

    const submit = document.createElement('button');
    submit.className = 'button button-primary product-submit';
    submit.type = 'submit';
    submit.textContent = translate(tool.action, language)
        || (language === 'ar' ? 'احسب الآن' : 'Calculate now');
    form.append(submit);

    if (!presetsApplied) {
        presetsApplied = true;
        applyQueryPresets();
    }

    // Optional per-tool helper UI (for example a page preview to draw on).
    // It may only add elements and fill the tool's own inputs; processing
    // still reads every value from the form fields.
    if (typeof tool.enhanceForm === 'function') {
        try {
            tool.enhanceForm({ form, language });
        } catch (error) {
            console.error(error);
        }
    }
}

function showTextResult(text, language) {
    const ar = language === 'ar';
    const box = document.createElement('div');
    box.className = 'text-export';
    const preview = document.createElement('textarea');
    preview.readOnly = true;
    preview.dir = /\.(?:csv|jsonl?|html)$/i.test(resultDownload.download) ? 'ltr' : 'auto';
    preview.value = text;
    preview.setAttribute('aria-label', ar ? 'النص المستخرج' : 'Extracted text');
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'button';
    copy.textContent = ar ? 'نسخ النص' : 'Copy text';
    copy.setAttribute('aria-live', 'polite');
    copy.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(text);
            copy.textContent = ar ? 'تم النسخ' : 'Copied';
        } catch {
            preview.focus();
            preview.select();
            copy.textContent = ar ? 'انسخ النص المحدد يدويًا' : 'Copy the selected text manually';
        }
    });
    box.append(preview, copy);
    resultDownload.before(box);
}

function clearProcessedOutput() {
    result.querySelector('.text-export')?.remove();
    const player = result.querySelector('audio');
    if (player) {
        player.pause();
        player.removeAttribute('src');
        player.load();
        player.remove();
    }
    if (resultObjectUrl) {
        URL.revokeObjectURL(resultObjectUrl);
        resultObjectUrl = '';
    }

    if (resultPreview) {
        resultPreview.hidden = true;
        resultPreview.removeAttribute('src');
    }

    if (resultDownload) {
        resultDownload.hidden = true;
        resultDownload.removeAttribute('href');
        resultDownload.removeAttribute('download');
    }
}

function updateCopy(language) {
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    root.dataset.language = language;
    // Each language has its own URL with a static <title>; only set one on pages without a language lock.
    if (!root.dataset.pageLanguage) {
        document.title = `${translate(tool.title, language)} | ${language === 'ar' ? 'أدواتي' : 'Adawaty'}`;
    }
    document.querySelector('#tool-icon').textContent = tool.icon;
    languageButton.textContent = language === 'ar' ? 'English' : 'العربية';
    // Title / description / note / back use data-copy spans in HTML — toggle only.
    document.querySelectorAll('[data-copy]').forEach((element) => {
        element.hidden = element.dataset.copy !== language;
    });
    clearProcessedOutput();
    result.hidden = true;
    renderForm(language);

    try {
        localStorage.setItem('adawaty-language', language);
    } catch {
        // Language switching remains available without storage.
    }
}

function readValues() {
    return Object.fromEntries(
        tool.inputs.map((input) => {
            const element = form.elements.namedItem(input.id);
            const value = input.type === 'number'
                ? Number(element.value)
                : input.type === 'file'
                    ? input.multiple
                        ? Array.from(element.files ?? [])
                        : element.files?.[0]
                    : element.value;
            return [input.id, value];
        }),
    );
}

async function init() {
    tool = await loadToolDefinition(toolId, definitionFilePath);

    if (!tool || !form || !result) {
        throw new Error(`Unable to initialize tool page "${toolId}".`);
    }

    // A previously generated download can belong to a different worksheet or file.
    if (['excel-to-csv-converter', 'excel-to-html-table', 'excel-to-json-converter', 'json-to-excel-converter'].includes(tool.id)) {
        form.addEventListener('change', () => {
            clearProcessedOutput();
            result.hidden = true;
        });
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        const submit = form.querySelector('[type="submit"]');
        const language = getLanguage();
        const originalCopy = submit.textContent;
        submit.disabled = true;
        submit.textContent = language === 'ar' ? 'جارٍ المعالجة…' : 'Processing…';
        clearProcessedOutput();

        let progressTimer;
        if (progress) {
            progressLabel.textContent = language === 'ar' ? 'جارٍ المعالجة، برجاء الانتظار…' : 'Processing, please wait…';
            // Delay the reveal slightly so fast operations (most tools) never flash a progress bar.
            progressTimer = setTimeout(() => { progress.hidden = false; }, 400);
        }

        try {
            const handler = tool.process ?? tool.calculate;
            const output = await handler(readValues(), language);
            document.querySelector('#result-value').textContent = output.value;
            document.querySelector('#result-label').textContent = output.label;
            const smallText = output.extractedText && output.download.blob.size < 1024;
            document.querySelector('#result-details').textContent = smallText
                ? output.details.replace(/^\d+(?:\.\d+)? KB/, output.download.blob.size + (language === 'ar' ? ' بايت' : ' bytes'))
                : output.details;

            if (output.download?.blob && resultDownload) {
                resultObjectUrl = URL.createObjectURL(output.download.blob);
                resultDownload.href = resultObjectUrl;
                resultDownload.download = output.download.filename;
                resultDownload.textContent = language === 'ar'
                    ? 'تنزيل الملف'
                    : 'Download file';
                resultDownload.hidden = false;
                if (output.extractedText) showTextResult(output.extractedText, language);
                if (output.download.blob.type === 'audio/wav') {
                    const player = document.createElement('audio');
                    player.controls = true;
                    player.preload = 'metadata';
                    player.src = resultObjectUrl;
                    player.setAttribute('aria-label', language === 'ar' ? 'استمع إلى النتيجة' : 'Listen to the result');
                    resultDownload.before(player);
                }
            }

            if (output.preview && resultPreview) {
                const previewUrl = resultObjectUrl || URL.createObjectURL(output.preview);
                resultObjectUrl = previewUrl;
                resultPreview.src = previewUrl;
                resultPreview.alt = output.label;
                resultPreview.hidden = false;
            }

            result.classList.remove('is-error');
            result.hidden = false;
            result.focus();
        } catch (error) {
            const message = error.message || '';
            const hasArabicScript = /[\u0600-\u06FF]/.test(message);
            const looksUnlocalized = message.length > 0 && (
                (language === 'ar' && !hasArabicScript)
                || (language === 'en' && hasArabicScript)
            );

            document.querySelector('#result-value').textContent = language === 'ar' ? 'خطأ' : 'Error';
            document.querySelector('#result-label').textContent = looksUnlocalized
                ? (language === 'ar' ? 'حدث خطأ غير متوقع أثناء المعالجة' : 'An unexpected error occurred')
                : (message || (language === 'ar' ? 'حدث خطأ غير متوقع أثناء المعالجة' : 'An unexpected error occurred'));
            document.querySelector('#result-details').textContent = looksUnlocalized ? message : '';
            result.classList.add('is-error');
            result.hidden = false;
            result.focus();
        } finally {
            clearTimeout(progressTimer);
            if (progress) progress.hidden = true;
            submit.disabled = false;
            submit.textContent = originalCopy;
        }
    });

    const demo = document.querySelector('[data-try-example]');
    if (demo) {
        const sample = JSON.parse(demo.dataset.tryExample);
        const restore = document.createElement('button');
        restore.type = 'button';
        restore.className = 'button';
        restore.hidden = true;
        restore.textContent = getLanguage() === 'ar' ? 'استرجع مدخلاتي' : 'Restore my inputs';
        form.after(restore);
        let previous;
        const fill = values => {
            for (const input of tool.inputs) form.elements.namedItem(input.id).value = values[input.id];
            clearProcessedOutput();
            result.hidden = true;
        };
        demo.hidden = false;
        demo.addEventListener('click', () => {
            if (form.querySelector('[type="submit"]').disabled) return;
            if (restore.hidden) {
                previous = Object.fromEntries(tool.inputs.map(({ id }) => [id, form.elements.namedItem(id).value]));
            }
            restore.hidden = false;
            fill(sample);
            form.requestSubmit();
        });
        restore.addEventListener('click', () => {
            fill(previous);
            restore.hidden = true;
            previous = undefined;
            form.elements[0].focus();
        });
    }

    languageButton.addEventListener('click', () => {
        updateCopy(getLanguage() === 'ar' ? 'en' : 'ar');
    });

    if (currentYear) {
        currentYear.textContent = String(new Date().getFullYear());
    }

    let initialLanguage = navigator.language.toLowerCase().startsWith('ar')
        ? 'ar'
        : 'en';

    try {
        initialLanguage = localStorage.getItem('adawaty-language')
            ?? initialLanguage;
    } catch {
        // Browser language remains the fallback.
    }

    updateCopy(initialLanguage === 'en' ? 'en' : 'ar');
    recordToolVisit(toolId);
}

init();

// END OF FILE
