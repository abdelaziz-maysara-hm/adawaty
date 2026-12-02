import { assertPdfFile, loadPdfJs } from './pdf-processing.js';

const TESSERACT_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/+esm';
let tesseractPromise;

function loadTesseract() {
    tesseractPromise ??= import(TESSERACT_URL).catch((error) => {
        tesseractPromise = undefined;
        throw new Error(`Unable to load the OCR engine: ${error.message}`);
    });
    return tesseractPromise;
}

function assertImageFile(file) {
    if (!(file instanceof File) || !file.type.startsWith('image/')) {
        throw new Error('Please choose a valid image file.');
    }
}

async function withWorker(language, callback) {
    const { createWorker } = await loadTesseract();
    const worker = await createWorker(language);
    try {
        return await callback(worker);
    } finally {
        await worker.terminate();
    }
}

// Optional cloud OCR (Cloudflare Workers AI through /api/ai/ocr). It is only
// used when the visitor picks it; Tesseract in the browser stays the default
// and takes over for the rest of the job if the cloud is unavailable or the
// day's free allowance is used up.
const CLOUD_PDF_PAGE_LIMIT = 10;

async function cloudRecognize(source, language) {
    const { callCloudAi, imageToDataUrl } = await import('./cloud-ai.js?v=ai1');
    const image = await imageToDataUrl(source);
    const { text } = await callCloudAi('ocr', { image, language });
    return String(text ?? '').trim();
}

/**
 * @returns {Promise<{ text: string, engine: 'cloud' | 'browser', fallback: Error | null }>}
 */
async function recognizeImageWith(file, language, engine = 'browser') {
    assertImageFile(file);
    let fallback = null;
    if (engine === 'cloud') {
        try {
            return { text: await cloudRecognize(file, language), engine: 'cloud', fallback: null };
        } catch (error) {
            if (!error?.fallback) throw error;
            fallback = error;
        }
    }
    const text = await withWorker(language, async (worker) => {
        const { data } = await worker.recognize(file);
        return data.text.trim();
    });
    return { text, engine: 'browser', fallback };
}

async function recognizeImage(file, language) {
    return (await recognizeImageWith(file, language, 'browser')).text;
}

/**
 * @returns {Promise<{ pages: string[], cloudPages: number, fallback: Error | null }>}
 */
async function recognizePdfWith(file, language, engine = 'browser', scale = 1.6) {
    assertPdfFile(file);
    const pdfjs = await loadPdfJs();
    const loadingTask = pdfjs.getDocument({
        data: new Uint8Array(await file.arrayBuffer()),
    });
    const pdfDocument = await loadingTask.promise;
    const { createWorker } = engine === 'browser' ? await loadTesseract() : { createWorker: null };
    let worker = createWorker ? await createWorker(language) : null;
    let cloudPages = 0;
    let fallback = null;
    try {
        const pages = [];
        for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber += 1) {
            const page = await pdfDocument.getPage(pageNumber);
            const viewport = page.getViewport({ scale });
            const canvas = globalThis.document.createElement('canvas');
            canvas.width = Math.ceil(viewport.width);
            canvas.height = Math.ceil(viewport.height);
            const context = canvas.getContext('2d', { alpha: false });
            await page.render({ canvasContext: context, viewport }).promise;
            let text = null;
            if (engine === 'cloud' && !fallback && cloudPages < CLOUD_PDF_PAGE_LIMIT) {
                try {
                    text = await cloudRecognize(canvas, language);
                    cloudPages += 1;
                } catch (error) {
                    if (!error?.fallback) throw error;
                    fallback = error;
                }
            }
            if (text === null) {
                if (!worker) worker = await (await loadTesseract()).createWorker(language);
                const { data } = await worker.recognize(canvas);
                text = data.text.trim();
            }
            pages.push(text);
            page.cleanup();
            canvas.width = 1;
            canvas.height = 1;
        }
        return { pages, cloudPages, fallback };
    } finally {
        await worker?.terminate();
        await pdfDocument.destroy();
    }
}

async function recognizePdf(file, language, scale = 1.6) {
    return (await recognizePdfWith(file, language, 'browser', scale)).pages;
}

export {
    CLOUD_PDF_PAGE_LIMIT,
    assertImageFile,
    recognizeImage,
    recognizeImageWith,
    recognizePdf,
    recognizePdfWith,
};

// END OF FILE
