import { canvasToBlob } from '../image-processing.js';

export const framingInput = Object.freeze({
    id: 'framing', type: 'select',
    label: { ar: 'ملاءمة الصورة', en: 'Image framing' },
    options: [
        { value: 'cover', label: { ar: 'ملء الإطار بقص المنتصف', en: 'Fill and crop center' } },
        { value: 'contain', label: { ar: 'إظهار الصورة كاملة', en: 'Fit entire image' } },
    ],
});

export function frameBox(sw, sh, w, h, mode) {
    const scale = mode === 'contain' ? Math.min(w / sw, h / sh) : Math.max(w / sw, h / sh);
    const width = sw * scale;
    const height = sh * scale;
    return [(w - width) / 2, (h - height) / 2, width, height];
}

export function drawFramed(ctx, image, x, y, w, h, mode) {
    const [dx, dy, width, height] = frameBox(image.naturalWidth || image.width, image.naturalHeight || image.height, w, h, mode);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.drawImage(image, x + dx, y + dy, width, height);
    ctx.restore();
}

export function socialImage(image, width, height, mode, type, quality) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (type === 'image/jpeg') {
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, width, height);
    }
    ctx.imageSmoothingQuality = 'high';
    drawFramed(ctx, image, 0, 0, width, height, mode);
    return canvasToBlob(canvas, type, quality);
}
