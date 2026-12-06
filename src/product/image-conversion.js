import { processMedia } from './ffmpeg-processing.js';
import { renderImage } from './image-processing.js';

/**
 * Any-to-any image conversion for the Image Format Converter page.
 *
 * Input: JPG/JPEG/JFIF, PNG, WebP, GIF (first frame), BMP and AVIF are decoded
 * by the browser; TIFF (first page) is decoded by the local media engine.
 * Output: JPG, PNG and WebP are encoded by the browser canvas, BMP by our own
 * writer (image-processing.js), and GIF (one frame) by the media engine, because
 * browsers cannot encode BMP or GIF.
 *
 * This page replaces 13 single-pair converters (png-to-jpg, jpg-to-png,
 * webp-to-jpg, webp-to-png, png-to-webp, jpg-to-webp, avif-to-jpg, avif-to-png,
 * jfif-to-jpg, bmp-to-jpg, bmp-to-png, tiff-to-jpg, tiff-to-png); see
 * worker/tool-redirects.js. Every one of those pairs is a choice here.
 */
const SOURCE_FORMATS = Object.freeze({
    jpg: Object.freeze({ label: 'JPG', mime: 'image/jpeg', engine: 'canvas', extensions: ['jpg', 'jpeg', 'jfif', 'jif', 'jfi'] }),
    png: Object.freeze({ label: 'PNG', mime: 'image/png', engine: 'canvas', extensions: ['png'] }),
    webp: Object.freeze({ label: 'WebP', mime: 'image/webp', engine: 'canvas', extensions: ['webp'] }),
    gif: Object.freeze({ label: 'GIF', mime: 'image/gif', engine: 'canvas', extensions: ['gif'] }),
    bmp: Object.freeze({ label: 'BMP', mime: 'image/bmp', engine: 'canvas', extensions: ['bmp'] }),
    avif: Object.freeze({ label: 'AVIF', mime: 'image/avif', engine: 'canvas', extensions: ['avif'] }),
    tiff: Object.freeze({ label: 'TIFF', mime: 'image/tiff', engine: 'ffmpeg', extensions: ['tif', 'tiff'] }),
});

const TARGET_FORMATS = Object.freeze({
    jpg: Object.freeze({ label: 'JPG', mime: 'image/jpeg', extension: 'jpg' }),
    png: Object.freeze({ label: 'PNG', mime: 'image/png', extension: 'png' }),
    webp: Object.freeze({ label: 'WebP', mime: 'image/webp', extension: 'webp' }),
    bmp: Object.freeze({ label: 'BMP', mime: 'image/bmp', extension: 'bmp' }),
    gif: Object.freeze({ label: 'GIF', mime: 'image/gif', extension: 'gif' }),
});

/** The value of the file input's `accept` attribute: every source format and extension. */
const ACCEPT = Object.freeze([
    ...Object.values(SOURCE_FORMATS).map((format) => format.mime),
    'image/x-ms-bmp',
    ...Object.values(SOURCE_FORMATS).flatMap((format) => format.extensions.map((extension) => `.${extension}`)),
].join(','));

/** Which source format a file is: by extension first (a .jfif or .tif often has no MIME type), then by MIME type. */
function detectSourceFormat(file) {
    const extension = String(file?.name ?? '').toLowerCase().match(/\.([a-z0-9]+)$/)?.[1];
    for (const [key, format] of Object.entries(SOURCE_FORMATS)) {
        if (extension && format.extensions.includes(extension)) return key;
    }
    const mime = String(file?.type ?? '').toLowerCase().replace('image/x-ms-bmp', 'image/bmp').replace('image/pjpeg', 'image/jpeg').replace('image/tif', 'image/tiff');
    for (const [key, format] of Object.entries(SOURCE_FORMATS)) {
        if (format.mime === mime) return key;
    }
    return null;
}

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

async function toCanvasReadableFile(file, sourceKey) {
    const source = SOURCE_FORMATS[sourceKey];
    if (source.engine === 'ffmpeg') {
        // TIFF: the media engine decodes the first page to a lossless PNG.
        const png = await processMedia(file, ['-frames:v', '1', '-c:v', 'png'], 'converted.png', 'image/png');
        return new File([png], 'converted.png', { type: 'image/png' });
    }
    // A .jfif or .avif picked from some file managers has an empty or generic MIME type.
    return file.type === source.mime ? file : new File([file], file.name, { type: source.mime });
}

/**
 * Converts one image file. `quality` (1-100) only matters for JPG and WebP.
 * Returns { blob, width, height, source, target }.
 */
async function convertImage({ file, target, quality = 90, language = 'en' }) {
    if (!(file instanceof File)) {
        throw new Error(localized(language, 'اختر صورة أولًا.', 'Choose an image first.'));
    }
    const sourceKey = detectSourceFormat(file);
    if (!sourceKey) {
        throw new Error(localized(
            language,
            'صيغة الملف غير مدعومة. اختر صورة JPG أو PNG أو WebP أو GIF أو BMP أو AVIF أو JFIF أو TIFF.',
            'This file format is not supported. Choose a JPG, PNG, WebP, GIF, BMP, AVIF, JFIF or TIFF image.',
        ));
    }
    const targetFormat = TARGET_FORMATS[target];
    if (!targetFormat) {
        throw new Error(localized(language, 'اختر صيغة الإخراج.', 'Choose an output format.'));
    }

    const readable = await toCanvasReadableFile(file, sourceKey);
    const lossy = target === 'jpg' || target === 'webp';
    // JPG and BMP cannot hold transparency: transparent areas become white.
    const flatten = target === 'jpg' || target === 'bmp';

    if (target === 'gif') {
        const png = await renderImage({ file: readable, type: 'image/png', quality: 1, background: '' });
        const frame = new File([png.blob], 'frame.png', { type: 'image/png' });
        const blob = await processMedia(
            frame,
            ['-frames:v', '1', '-vf', 'split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse'],
            'converted.gif',
            'image/gif',
        );
        return { blob, width: png.width, height: png.height, source: sourceKey, target };
    }

    const processed = await renderImage({
        file: readable,
        type: targetFormat.mime,
        quality: lossy ? Math.min(100, Math.max(1, Number(quality) || 90)) / 100 : 1,
        background: flatten ? '#ffffff' : '',
    });
    return { blob: processed.blob, width: processed.width, height: processed.height, source: sourceKey, target };
}

export { ACCEPT, SOURCE_FORMATS, TARGET_FORMATS, convertImage, detectSourceFormat };

// END OF FILE
