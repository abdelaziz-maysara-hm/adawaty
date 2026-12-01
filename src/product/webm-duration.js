/**
 * Chrome's MediaRecorder writes WebM files without a Duration in the Segment
 * Info, so players show 0:00 / cannot seek. This adds (or replaces) the
 * Duration element once recording ends. It only rewrites the small Info
 * element; when the file layout is not the simple live-recording layout
 * (for example it already has a SeekHead with byte offsets) the bytes are
 * returned unchanged.
 */

const ID_EBML = 0x1a45dfa3;
const ID_SEGMENT = 0x18538067;
const ID_SEEKHEAD = 0x114d9b74;
const ID_INFO = 0x1549a966;
const ID_DURATION = 0x4489;
const ID_TIMECODESCALE = 0x2ad7b1;

function readId(bytes, pos) {
    const first = bytes[pos];
    if (first === undefined || first === 0) return null;
    let length = 1;
    while (length <= 4 && !(first & (0x80 >> (length - 1)))) length += 1;
    if (length > 4 || pos + length > bytes.length) return null;
    let value = 0;
    for (let i = 0; i < length; i += 1) value = value * 256 + bytes[pos + i];
    return { value, length };
}

function readSize(bytes, pos) {
    const first = bytes[pos];
    if (first === undefined || first === 0) return null;
    let length = 1;
    while (length <= 8 && !(first & (0x80 >> (length - 1)))) length += 1;
    if (length > 8 || pos + length > bytes.length) return null;
    let value = first & (0xff >> length);
    let allOnes = value === (0xff >> length);
    for (let i = 1; i < length; i += 1) {
        value = value * 256 + bytes[pos + i];
        if (bytes[pos + i] !== 0xff) allOnes = false;
    }
    return { value, length, unknown: allOnes };
}

function encodeSize8(value) {
    const out = new Uint8Array(8);
    let rest = value;
    for (let i = 7; i >= 1; i -= 1) {
        out[i] = rest % 256;
        rest = Math.floor(rest / 256);
    }
    out[0] = 0x01;
    return out;
}

function readUint(bytes, start, length) {
    let value = 0;
    for (let i = 0; i < length; i += 1) value = value * 256 + bytes[start + i];
    return value;
}

function concat(parts) {
    const total = parts.reduce((sum, part) => sum + part.length, 0);
    const out = new Uint8Array(total);
    let offset = 0;
    for (const part of parts) {
        out.set(part, offset);
        offset += part.length;
    }
    return out;
}

/**
 * @param {Uint8Array} bytes WebM file bytes
 * @param {number} durationMs recording length in milliseconds
 * @returns {Uint8Array} patched bytes (or the input when it cannot be patched safely)
 */
export function setWebmDuration(bytes, durationMs) {
    if (!(durationMs > 0)) return bytes;
    const ebml = readId(bytes, 0);
    if (!ebml || ebml.value !== ID_EBML) return bytes;
    const ebmlSize = readSize(bytes, ebml.length);
    if (!ebmlSize || ebmlSize.unknown) return bytes;
    const segmentPos = ebml.length + ebmlSize.length + ebmlSize.value;
    const segment = readId(bytes, segmentPos);
    if (!segment || segment.value !== ID_SEGMENT) return bytes;
    const segmentSize = readSize(bytes, segmentPos + segment.length);
    if (!segmentSize) return bytes;
    const segmentDataStart = segmentPos + segment.length + segmentSize.length;

    let pos = segmentDataStart;
    while (pos < bytes.length) {
        const id = readId(bytes, pos);
        if (!id) return bytes;
        const size = readSize(bytes, pos + id.length);
        if (!size || size.unknown) return bytes;
        if (id.value === ID_SEEKHEAD) return bytes;
        const dataStart = pos + id.length + size.length;
        const dataEnd = dataStart + size.value;
        if (dataEnd > bytes.length) return bytes;
        if (id.value !== ID_INFO) {
            pos = dataEnd;
            continue;
        }

        let timecodeScale = 1000000;
        const kept = [];
        let child = dataStart;
        while (child < dataEnd) {
            const childId = readId(bytes, child);
            if (!childId) return bytes;
            const childSize = readSize(bytes, child + childId.length);
            if (!childSize || childSize.unknown) return bytes;
            const childEnd = child + childId.length + childSize.length + childSize.value;
            if (childEnd > dataEnd) return bytes;
            if (childId.value === ID_TIMECODESCALE) {
                timecodeScale = readUint(bytes, child + childId.length + childSize.length, childSize.value) || timecodeScale;
            }
            if (childId.value !== ID_DURATION) kept.push(bytes.subarray(child, childEnd));
            child = childEnd;
        }

        const durationElement = new Uint8Array(11);
        durationElement.set([0x44, 0x89, 0x88]);
        new DataView(durationElement.buffer).setFloat64(3, (durationMs * 1000000) / timecodeScale);
        const infoBody = concat([...kept, durationElement]);
        const info = concat([new Uint8Array([0x15, 0x49, 0xa9, 0x66]), encodeSize8(infoBody.length), infoBody]);
        const delta = info.length - (dataEnd - pos);

        let segmentHeader = bytes.subarray(segmentPos, segmentDataStart);
        if (!segmentSize.unknown) {
            segmentHeader = concat([
                bytes.subarray(segmentPos, segmentPos + segment.length),
                encodeSize8(segmentSize.value + delta),
            ]);
        }
        return concat([
            bytes.subarray(0, segmentPos),
            segmentHeader,
            bytes.subarray(segmentDataStart, pos),
            info,
            bytes.subarray(dataEnd),
        ]);
    }
    return bytes;
}

/**
 * Blob wrapper: returns a new Blob with the Duration set when the blob is WebM.
 * @param {Blob} blob
 * @param {number} durationMs
 */
export async function fixWebmBlobDuration(blob, durationMs) {
    if (!blob || !/webm/i.test(blob.type || '')) return blob;
    try {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        const patched = setWebmDuration(bytes, durationMs);
        return patched === bytes ? blob : new Blob([patched], { type: blob.type });
    } catch {
        return blob;
    }
}
