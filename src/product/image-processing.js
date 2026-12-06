function decodeImage(file) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const image = new Image();
        image.onload = () => {
            URL.revokeObjectURL(url);
            resolve(image);
        };
        image.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error('Unable to decode this image.'));
        };
        image.src = url;
    });
}

/**
 * Encodes RGBA pixels as an uncompressed 24-bit BMP. Browsers cannot encode BMP
 * (canvas.toBlob silently returns a PNG for image/bmp), so the file is written
 * here. BMP has no alpha channel: translucent pixels are blended onto white.
 */
function encodeBmp(rgba, width, height) {
    const rowSize = Math.ceil((width * 3) / 4) * 4;
    const dataSize = rowSize * height;
    const bytes = new Uint8Array(54 + dataSize);
    const view = new DataView(bytes.buffer);
    bytes[0] = 0x42; bytes[1] = 0x4d; // "BM"
    view.setUint32(2, bytes.length, true);
    view.setUint32(10, 54, true); // pixel data offset
    view.setUint32(14, 40, true); // BITMAPINFOHEADER size
    view.setInt32(18, width, true);
    view.setInt32(22, height, true); // positive: rows are stored bottom-up
    view.setUint16(26, 1, true); // colour planes
    view.setUint16(28, 24, true); // bits per pixel
    view.setUint32(34, dataSize, true);
    view.setInt32(38, 2835, true); // 72 DPI
    view.setInt32(42, 2835, true);
    for (let y = 0; y < height; y += 1) {
        let target = 54 + (height - 1 - y) * rowSize;
        for (let x = 0; x < width; x += 1) {
            const source = (y * width + x) * 4;
            const alpha = rgba[source + 3];
            const blend = (channel) => (alpha === 255 ? channel : Math.round((channel * alpha + 255 * (255 - alpha)) / 255));
            bytes[target] = blend(rgba[source + 2]);
            bytes[target + 1] = blend(rgba[source + 1]);
            bytes[target + 2] = blend(rgba[source]);
            target += 3;
        }
    }
    return bytes;
}

function canvasToBlob(canvas, type, quality) {
    if (type === 'image/bmp') {
        const context = canvas.getContext('2d');
        const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
        return Promise.resolve(new Blob([encodeBmp(data, canvas.width, canvas.height)], { type: 'image/bmp' }));
    }
    return new Promise((resolve, reject) => {
        canvas.toBlob(
            (blob) => blob
                ? resolve(blob)
                : reject(new Error('Unable to create the processed image.')),
            type,
            quality,
        );
    });
}

function extensionFor(type) {
    return {
        'image/jpeg': 'jpg',
        'image/png': 'png',
        'image/webp': 'webp',
        'image/gif': 'gif',
        'image/bmp': 'bmp',
    }[type] ?? 'png';
}

function outputName(file, suffix, type) {
    const base = file.name.replace(/\.[^.]+$/, '') || 'image';
    return `${base}-${suffix}.${extensionFor(type)}`;
}

async function renderImage({
    file,
    width,
    height,
    type,
    quality = 0.9,
    background = '',
    source,
    rotation = 0,
    flipX = false,
    flipY = false,
    filter = 'none',
    watermark,
}) {
    if (!(file instanceof File) || !file.type.startsWith('image/')) {
        throw new Error('Please select a valid image file.');
    }

    const image = await decodeImage(file);
    const sourceBox = source ?? {
        x: 0,
        y: 0,
        width: image.naturalWidth,
        height: image.naturalHeight,
    };
    const targetWidth = Math.max(1, Math.round(width ?? sourceBox.width));
    const targetHeight = Math.max(1, Math.round(height ?? sourceBox.height));
    const normalizedRotation = ((Number(rotation) % 360) + 360) % 360;
    const swapsDimensions = normalizedRotation === 90 || normalizedRotation === 270;
    const canvas = document.createElement('canvas');
    canvas.width = swapsDimensions ? targetHeight : targetWidth;
    canvas.height = swapsDimensions ? targetWidth : targetHeight;
    const context = canvas.getContext('2d', { alpha: type !== 'image/jpeg' && type !== 'image/bmp' });

    if (!context) {
        throw new Error('Image processing is unavailable in this browser.');
    }

    if (background) {
        context.fillStyle = background;
        context.fillRect(0, 0, canvas.width, canvas.height);
    }

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    context.filter = filter;
    context.save();
    context.translate(canvas.width / 2, canvas.height / 2);
    context.rotate(normalizedRotation * Math.PI / 180);
    context.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    context.drawImage(
        image,
        sourceBox.x,
        sourceBox.y,
        sourceBox.width,
        sourceBox.height,
        -targetWidth / 2,
        -targetHeight / 2,
        targetWidth,
        targetHeight,
    );
    context.restore();
    context.filter = 'none';

    if (watermark?.text) {
        const fontSize = Math.max(12, Number(watermark.fontSize) || 32);
        const padding = Math.max(12, Math.round(fontSize * 0.6));
        context.save();
        context.globalAlpha = Math.min(
            1,
            Math.max(0.05, Number(watermark.opacity) || 0.7),
        );
        context.fillStyle = watermark.color || '#ffffff';
        context.font = `700 ${fontSize}px system-ui, sans-serif`;
        context.textBaseline = 'bottom';
        const textWidth = context.measureText(watermark.text).width;
        const positions = {
            'top-left': [padding, padding + fontSize],
            'top-right': [canvas.width - padding - textWidth, padding + fontSize],
            center: [
                (canvas.width - textWidth) / 2,
                (canvas.height + fontSize) / 2,
            ],
            'bottom-left': [padding, canvas.height - padding],
            'bottom-right': [
                canvas.width - padding - textWidth,
                canvas.height - padding,
            ],
        };
        const [x, y] = positions[watermark.position]
            ?? positions['bottom-right'];
        context.fillText(watermark.text, Math.max(padding, x), y);
        context.restore();
    }

    return {
        blob: await canvasToBlob(canvas, type, quality),
        width: canvas.width,
        height: canvas.height,
    };
}

async function inspectImage(file) {
    if (!(file instanceof File) || !file.type.startsWith('image/')) {
        throw new Error('Please select a valid image file.');
    }

    const image = await decodeImage(file);
    return Object.freeze({
        width: image.naturalWidth,
        height: image.naturalHeight,
    });
}

export {
    canvasToBlob,
    decodeImage,
    encodeBmp,
    inspectImage,
    outputName,
    renderImage,
};

// END OF FILE
