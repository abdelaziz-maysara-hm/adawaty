/**
 * Checks a downloaded tool output: real file type from magic bytes, the
 * extension it claims, a sane size, and (when the CLI tools exist) a deep
 * check with ffprobe / pdfinfo so a broken media or PDF file is caught.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';

function has(cmd) {
    try { execFileSync('which', [cmd], { stdio: 'pipe' }); return true; } catch { return false; }
}
const HAS_FFPROBE = has('ffprobe');
const HAS_PDFINFO = has('pdfinfo');

export function sniff(buffer) {
    const b = buffer;
    const ascii = (start, end) => b.subarray(start, end).toString('latin1');
    if (b.length < 4) return 'tiny';
    if (b[0] === 0x89 && ascii(1, 4) === 'PNG') return 'png';
    if (b[0] === 0xff && b[1] === 0xd8) return 'jpg';
    if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'webp';
    if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WAVE') return 'wav';
    if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'AVI ') return 'avi';
    if (ascii(0, 3) === 'GIF') return 'gif';
    if (ascii(0, 2) === 'BM') return 'bmp';
    if (ascii(0, 4) === 'II*\0' || ascii(0, 4) === 'MM\0*') return 'tiff';
    if (b[0] === 0 && b[1] === 0 && b[2] === 1 && b[3] === 0) return 'ico';
    if (ascii(0, 5) === '%PDF-') return 'pdf';
    if (ascii(0, 4) === 'PK\x03\x04' || ascii(0, 4) === 'PK\x05\x06') return 'zip';
    if (b[0] === 0x1f && b[1] === 0x8b) return 'gz';
    if (ascii(0, 3) === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0 && (b[1] & 0x06) !== 0)) return 'mp3';
    if (ascii(0, 4) === 'fLaC') return 'flac';
    if (ascii(0, 4) === 'OggS') return 'ogg';
    if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return 'webm';
    if (ascii(4, 8) === 'ftyp') {
        const brand = ascii(8, 12);
        if (/heic|heix|mif1|heis/.test(brand)) return 'heic';
        if (/avif|avis/.test(brand)) return 'avif';
        if (/M4A /.test(brand)) return 'm4a';
        if (/qt {2}/.test(brand)) return 'mov';
        if (/3gp/.test(brand)) return '3gp';
        return 'mp4';
    }
    if (ascii(0, 3) === 'FLV') return 'flv';
    if (b[0] === 0x47 && b.length > 188 && b[188] === 0x47) return 'ts';
    if ((b[0] === 0xff && (b[1] & 0xf6) === 0xf0)) return 'aac';
    const head = ascii(0, 400).trimStart().toLowerCase();
    if (head.startsWith('<svg') || (head.startsWith('<?xml') && head.includes('<svg'))) return 'svg';
    if (head.startsWith('<!doctype html') || head.startsWith('<html')) return 'html';
    if (head.startsWith('<?xml') || head.startsWith('<')) return 'xml';
    if (head.startsWith('{') || head.startsWith('[')) return 'json';
    if (head.startsWith('webvtt')) return 'vtt';
    if (head.startsWith('begin:vcalendar')) return 'ics';
    if (head.startsWith('begin:vcard')) return 'vcf';
    // Plain text if mostly printable UTF-8
    const text = b.subarray(0, 2000).toString('utf8');
    const bad = (text.match(/[\u0000-\u0008\u000e-\u001f\ufffd]/g) || []).length;
    if (bad / Math.max(1, text.length) < 0.02) return 'text';
    return 'binary';
}

/** Lists entry names in a zip (central directory) without extracting. */
export function zipEntries(buffer) {
    const names = [];
    let eocd = -1;
    for (let i = buffer.length - 22; i >= Math.max(0, buffer.length - 66000); i -= 1) {
        if (buffer.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) return null;
    const count = buffer.readUInt16LE(eocd + 10);
    let offset = buffer.readUInt32LE(eocd + 16);
    for (let n = 0; n < count && offset + 46 <= buffer.length; n += 1) {
        if (buffer.readUInt32LE(offset) !== 0x02014b50) return null;
        const nameLength = buffer.readUInt16LE(offset + 28);
        const extraLength = buffer.readUInt16LE(offset + 30);
        const commentLength = buffer.readUInt16LE(offset + 32);
        names.push(buffer.subarray(offset + 46, offset + 46 + nameLength).toString('utf8'));
        offset += 46 + nameLength + extraLength + commentLength;
    }
    return names;
}

// Families that an extension may legitimately map to.
const EXT_FAMILY = {
    jpg: ['jpg'], jpeg: ['jpg'], jfif: ['jpg'], png: ['png'], webp: ['webp'], gif: ['gif'], bmp: ['bmp'], tif: ['tiff'], tiff: ['tiff'],
    ico: ['ico', 'png'], svg: ['svg', 'xml'], avif: ['avif', 'mp4'], heic: ['heic'], pdf: ['pdf'],
    zip: ['zip'], docx: ['zip'], xlsx: ['zip'], pptx: ['zip'], epub: ['zip'], odt: ['zip'], gz: ['gz'],
    mp3: ['mp3'], wav: ['wav'], flac: ['flac'], ogg: ['ogg'], oga: ['ogg'], opus: ['ogg', 'webm'], m4a: ['m4a', 'mp4'], aac: ['aac', 'm4a', 'mp4'],
    mp4: ['mp4', 'mov'], m4v: ['mp4'], mov: ['mov', 'mp4'], webm: ['webm'], mkv: ['webm'], avi: ['avi'], flv: ['flv'], ts: ['ts'], '3gp': ['3gp', 'mp4'],
    json: ['json', 'text'], geojson: ['json', 'text'], csv: ['text'], tsv: ['text'], txt: ['text', 'json', 'xml', 'html'], md: ['text', 'html', 'xml'],
    html: ['html', 'text', 'xml'], htm: ['html', 'text'], xml: ['xml', 'html', 'text'], srt: ['text'], vtt: ['vtt', 'text'], css: ['text'],
    js: ['text'], ics: ['ics', 'text'], vcf: ['vcf', 'text'], yaml: ['text'], yml: ['text'], sql: ['text'], ndjson: ['text', 'json'], jsonl: ['text', 'json'],
};

const MEDIA = new Set(['mp3', 'wav', 'flac', 'ogg', 'm4a', 'aac', 'mp4', 'mov', 'webm', 'avi', 'flv', 'ts', '3gp', 'gif']);
const OOXML_MAIN = { docx: 'word/document.xml', xlsx: 'xl/workbook.xml', pptx: 'ppt/presentation.xml', epub: 'mimetype' };

export function checkOutput(filePath, { pdfPassword } = {}) {
    const buffer = readFileSync(filePath);
    const size = statSync(filePath).size;
    const ext = path.extname(filePath).slice(1).toLowerCase();
    const kind = sniff(buffer);
    const problems = [];
    const info = {};
    if (size === 0) problems.push('empty file');
    const family = EXT_FAMILY[ext];
    if (family && !family.includes(kind)) problems.push(`extension .${ext} but content looks like ${kind}`);
    if (kind === 'zip') {
        const entries = zipEntries(buffer);
        if (!entries) problems.push('zip central directory unreadable');
        else {
            info.entries = entries.length;
            if (entries.length === 0) problems.push('zip has no entries');
            if (OOXML_MAIN[ext] && !entries.includes(OOXML_MAIN[ext])) problems.push(`${ext} is missing ${OOXML_MAIN[ext]}`);
        }
    }
    if (kind === 'gz') {
        try { info.unzipped = gunzipSync(buffer).length; } catch (error) { problems.push('gzip does not decompress: ' + error.message); }
    }
    if (kind === 'json' && (ext === 'json' || ext === 'geojson')) {
        try { JSON.parse(buffer.toString('utf8')); } catch (error) { problems.push('invalid JSON: ' + error.message.slice(0, 80)); }
    }
    if (kind === 'pdf' && HAS_PDFINFO) {
        try {
            const out = execFileSync('pdfinfo', pdfPassword ? ['-upw', pdfPassword, filePath] : [filePath], { stdio: 'pipe', encoding: 'utf8' });
            info.pages = Number(out.match(/Pages:\s+(\d+)/)?.[1] ?? 0);
            info.encrypted = /Encrypted:\s+yes/.test(out);
            if (!info.pages) problems.push('PDF has no pages');
        } catch (error) { problems.push('pdfinfo failed: ' + String(error.stderr || error.message).slice(0, 120)); }
    }
    if (MEDIA.has(kind) && HAS_FFPROBE) {
        try {
            const out = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_type,codec_name,width,height', '-of', 'json', filePath], { stdio: 'pipe', encoding: 'utf8' });
            const probe = JSON.parse(out);
            info.duration = Number(probe.format?.duration ?? 0);
            info.streams = (probe.streams ?? []).map((s) => `${s.codec_type}:${s.codec_name}${s.width ? `:${s.width}x${s.height}` : ''}`);
            if (!info.streams.length) problems.push('media file has no streams');
            if (kind !== 'gif' && !(info.duration > 0)) problems.push('media duration is 0');
        } catch (error) { problems.push('ffprobe failed: ' + String(error.stderr || error.message).slice(0, 120)); }
    }
    if (['png', 'jpg', 'webp', 'gif', 'bmp'].includes(kind) && size < 100) problems.push('image is suspiciously small');
    return { size, ext, kind, info, problems };
}
