import {
    outputName,
    renderImage,
} from '../image-processing.js';
import {
    ACCEPT as IMAGE_CONVERTER_ACCEPT,
    SOURCE_FORMATS,
    TARGET_FORMATS,
    convertImage,
} from '../image-conversion.js';

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

function fileInput() {
    return Object.freeze({
        id: 'image',
        type: 'file',
        accept: 'image/jpeg,image/png,image/webp,image/gif,image/bmp,.jpg,.jpeg,.png,.webp,.gif,.bmp',
        label: Object.freeze({ ar: 'اختر صورة', en: 'Choose an image' }),
        unit: Object.freeze({ ar: '', en: '' }),
    });
}

function numberInput(id, ar, en, placeholder, options = {}) {
    return Object.freeze({
        id,
        type: 'number',
        min: options.min ?? 0,
        max: options.max ?? 100_000,
        step: options.step ?? 1,
        label: Object.freeze({ ar, en }),
        unit: Object.freeze(options.unit ?? { ar: '', en: '' }),
        placeholder: String(placeholder),
    });
}

function selectInput(id, ar, en, options) {
    return Object.freeze({
        id,
        type: 'select',
        label: Object.freeze({ ar, en }),
        unit: Object.freeze({ ar: '', en: '' }),
        options: Object.freeze(options.map((option) => Object.freeze(option))),
    });
}

function processedResult(blob, filename, dimensions, language, label) {
    const saved = dimensions.originalSize > 0
        ? (1 - blob.size / dimensions.originalSize) * 100
        : 0;
    return {
        value: `${dimensions.width} × ${dimensions.height}`,
        label: localized(language, label.ar, label.en),
        details: `${(blob.size / 1024).toFixed(1)} KB · ${localized(language, 'التغيير في الحجم', 'Size change')}: ${saved.toFixed(1)}%`,
        download: { blob, filename },
        preview: blob,
    };
}

const compressor = Object.freeze({
    id: 'image-compressor',
    category: 'image',
    icon: 'IMG',
    action: Object.freeze({ ar: 'اضغط الصورة', en: 'Compress image' }),
    title: Object.freeze({ ar: 'ضغط الصور أونلاين', en: 'Online Image Compressor' }),
    description: Object.freeze({ ar: 'اضغط صور JPG وWebP محليًا داخل متصفحك ثم نزّل النسخة الناتجة.', en: 'Compress JPG and WebP images locally in your browser and download the result.' }),
    note: Object.freeze({ ar: 'لا تُرفع الصورة إلى أي خادم. PNG تنسيق غير فقدي؛ استخدم محول الصور إلى WebP أو JPG لتقليل أكبر.', en: 'Your image is never uploaded. PNG is lossless; convert to WebP or JPG for larger reductions.' }),
    inputs: Object.freeze([
        fileInput(),
        numberInput('quality', 'جودة الصورة', 'Image quality', 75, { min: 1, max: 100, unit: { ar: '%', en: '%' } }),
    ]),
    async process(values, language) {
        const type = values.image.type === 'image/png'
            ? 'image/png'
            : values.image.type === 'image/webp' ? 'image/webp' : 'image/jpeg';
        const processed = await renderImage({
            file: values.image,
            type,
            quality: values.quality / 100,
        });
        return processedResult(
            processed.blob,
            outputName(values.image, 'compressed', type),
            { ...processed, originalSize: values.image.size },
            language,
            { ar: 'الصورة المضغوطة جاهزة', en: 'Compressed image is ready' },
        );
    },
});

const resizer = Object.freeze({
    id: 'image-resizer',
    category: 'image',
    icon: 'SIZE',
    action: Object.freeze({ ar: 'غيّر المقاس', en: 'Resize image' }),
    title: Object.freeze({ ar: 'تغيير مقاس الصورة', en: 'Image Resizer' }),
    description: Object.freeze({ ar: 'غيّر عرض الصورة مع الحفاظ تلقائيًا على نسبة الأبعاد.', en: 'Resize image width while automatically preserving its aspect ratio.' }),
    note: Object.freeze({ ar: 'تتم المعالجة على جهازك ولا تُرفع الصورة إلى الإنترنت.', en: 'Processing happens on your device and the image is not uploaded.' }),
    inputs: Object.freeze([
        fileInput(),
        numberInput('width', 'العرض الجديد', 'New width', 1200, { min: 1, unit: { ar: 'بكسل', en: 'px' } }),
        numberInput('quality', 'جودة الإخراج', 'Output quality', 90, { min: 1, max: 100, unit: { ar: '%', en: '%' } }),
    ]),
    async process(values, language) {
        const probe = await createImageBitmap(values.image);
        const height = values.width * probe.height / probe.width;
        probe.close();
        const type = values.image.type === 'image/png'
            ? 'image/png'
            : values.image.type === 'image/webp' ? 'image/webp' : 'image/jpeg';
        const processed = await renderImage({
            file: values.image,
            width: values.width,
            height,
            type,
            quality: values.quality / 100,
        });
        return processedResult(
            processed.blob,
            outputName(values.image, 'resized', type),
            { ...processed, originalSize: values.image.size },
            language,
            { ar: 'الصورة بالمقاس الجديد جاهزة', en: 'Resized image is ready' },
        );
    },
});

const converter = Object.freeze({
    id: 'image-format-converter',
    category: 'image',
    icon: '↔',
    action: Object.freeze({ ar: 'حوّل الصورة', en: 'Convert image' }),
    title: Object.freeze({ ar: 'تحويل صيغ الصور', en: 'Image Format Converter' }),
    description: Object.freeze({
        ar: 'حوّل أي صورة JPG أو PNG أو WebP أو GIF أو BMP أو AVIF أو JFIF أو TIFF إلى JPG أو PNG أو WebP أو BMP أو GIF داخل المتصفح دون رفع الملف.',
        en: 'Convert any JPG, PNG, WebP, GIF, BMP, AVIF, JFIF or TIFF image to JPG, PNG, WebP, BMP or GIF in your browser, without uploading the file.',
    }),
    note: Object.freeze({
        ar: 'عند التحويل إلى JPG أو BMP تصبح المناطق الشفافة بيضاء. GIF وTIFF يُقرأ منهما الإطار أو الصفحة الأولى فقط. الجودة تؤثر على JPG وWebP فقط.',
        en: 'Transparent areas turn white when converting to JPG or BMP. Only the first frame or page of a GIF or TIFF is read. Quality affects JPG and WebP only.',
    }),
    inputs: Object.freeze([
        Object.freeze({
            id: 'image',
            type: 'file',
            accept: IMAGE_CONVERTER_ACCEPT,
            label: Object.freeze({ ar: 'اختر صورة', en: 'Choose an image' }),
            unit: Object.freeze({ ar: '', en: '' }),
        }),
        selectInput('target', 'صيغة الإخراج', 'Output format', [
            { value: 'jpg', label: { ar: 'JPG', en: 'JPG' } },
            { value: 'png', label: { ar: 'PNG', en: 'PNG' } },
            { value: 'webp', label: { ar: 'WebP', en: 'WebP' } },
            { value: 'bmp', label: { ar: 'BMP', en: 'BMP' } },
            { value: 'gif', label: { ar: 'GIF (إطار واحد)', en: 'GIF (single frame)' } },
        ]),
        numberInput('quality', 'جودة JPG وWebP', 'JPG and WebP quality', 90, { min: 1, max: 100, unit: { ar: '%', en: '%' } }),
    ]),
    async process(values, language) {
        const converted = await convertImage({
            file: values.image,
            target: values.target,
            quality: values.quality,
            language,
        });
        const targetFormat = TARGET_FORMATS[converted.target];
        const base = values.image.name.replace(/\.[^.]+$/, '') || 'image';
        return {
            value: `${converted.width} × ${converted.height}`,
            label: localized(language, `صورة ${targetFormat.label} جاهزة`, `${targetFormat.label} image is ready`),
            details: `${SOURCE_FORMATS[converted.source].label} → ${targetFormat.label} · ${(converted.blob.size / 1024).toFixed(1)} KB`,
            download: { blob: converted.blob, filename: `${base}-converted.${targetFormat.extension}` },
            preview: converted.blob,
        };
    },
});

const imageFileToolDefinitions = Object.freeze({
    [compressor.id]: compressor,
    [resizer.id]: resizer,
    [converter.id]: converter,
});

export { imageFileToolDefinitions };

// END OF FILE
