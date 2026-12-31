import { canvasToBlob } from '../image-processing.js';

export function iconBox(width, height, size, crop) {
    const ratio = size / (crop ? Math.min(width, height) : Math.max(width, height));
    const w = width * ratio;
    const h = height * ratio;
    return [(size - w) / 2, (size - h) / 2, w, h];
}

// ICO directory entries reference the PNG payloads by byte offset.
export function iconFile(images) {
    const header = new DataView(new ArrayBuffer(6 + images.length * 16));
    header.setUint16(2, 1, true);
    header.setUint16(4, images.length, true);
    let offset = header.byteLength;
    images.forEach(({ size, blob }, i) => {
        const pos = 6 + 16 * i;
        header.setUint8(pos, size);
        header.setUint8(pos + 1, size);
        header.setUint16(pos + 4, 1, true);
        header.setUint16(pos + 6, 32, true);
        header.setUint32(pos + 8, blob.size, true);
        header.setUint32(pos + 12, offset, true);
        offset += blob.size;
    });
    return new Blob([header, ...images.map(item => item.blob)], { type: 'image/x-icon' });
}

export async function addIcons(zip, image, crop) {
    const small = [];
    for (const size of [16, 32, 48, 180, 192, 512]) {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = size;
        const context = canvas.getContext('2d');
        context.imageSmoothingQuality = 'high';
        context.drawImage(image, ...iconBox(image.naturalWidth, image.naturalHeight, size, crop));
        const blob = await canvasToBlob(canvas, 'image/png');
        zip.file(`favicon-${size}x${size}.png`, blob);
        if (size <= 48) small.push({ size, blob });
    }
    zip.file('favicon.ico', iconFile(small));
}
