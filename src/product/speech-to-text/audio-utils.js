// Small, pure helpers for the speech-to-text tool (tested in Node).

/** 16-bit PCM mono WAV bytes for Float32 samples in [-1, 1]. */
export function audioToWavBytes(samples, sampleRate) {
    const bytes = new Uint8Array(44 + samples.length * 2);
    const view = new DataView(bytes.buffer);
    const text = (offset, value) => { for (let i = 0; i < value.length; i += 1) view.setUint8(offset + i, value.charCodeAt(i)); };
    text(0, 'RIFF');
    view.setUint32(4, 36 + samples.length * 2, true);
    text(8, 'WAVE');
    text(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    text(36, 'data');
    view.setUint32(40, samples.length * 2, true);
    for (let i = 0; i < samples.length; i += 1) {
        const value = Math.max(-1, Math.min(1, samples[i]));
        view.setInt16(44 + i * 2, value < 0 ? value * 0x8000 : value * 0x7fff, true);
    }
    return bytes;
}

export function bytesToBase64(bytes) {
    let binary = '';
    const step = 0x8000;
    for (let i = 0; i < bytes.length; i += step) binary += String.fromCharCode(...bytes.subarray(i, i + step));
    return btoa(binary);
}

/**
 * End index for a chunk that starts at `start` and is at most `maxLength` samples:
 * cut at the quietest 100 ms in the last 5 seconds, so words are not split.
 */
export function pickCut(samples, start, maxLength, sampleRate) {
    const hardEnd = Math.min(samples.length, start + maxLength);
    if (hardEnd === samples.length) return hardEnd;
    const window = Math.round(sampleRate / 10);
    const searchFrom = Math.max(start + window, hardEnd - 5 * sampleRate);
    let best = hardEnd;
    let bestEnergy = Infinity;
    for (let at = searchFrom; at + window <= hardEnd; at += window) {
        let energy = 0;
        for (let i = at; i < at + window; i += 1) energy += samples[i] * samples[i];
        if (energy < bestEnergy) {
            bestEnergy = energy;
            best = at + Math.round(window / 2);
        }
    }
    return best;
}

function srtTime(seconds) {
    const total = Math.max(0, Math.round(seconds * 1000));
    const ms = total % 1000;
    const s = Math.floor(total / 1000) % 60;
    const m = Math.floor(total / 60000) % 60;
    const h = Math.floor(total / 3600000);
    const pad = (value, size = 2) => String(value).padStart(size, '0');
    return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

/** SubRip subtitles from [{ start, end, text }] (seconds). */
export function toSrt(segments) {
    return segments
        .filter((segment) => segment.text)
        .map((segment, index) => {
            const end = segment.end > segment.start ? segment.end : segment.start + 2;
            return `${index + 1}\n${srtTime(segment.start)} --> ${srtTime(end)}\n${segment.text}\n`;
        })
        .join('\n');
}
