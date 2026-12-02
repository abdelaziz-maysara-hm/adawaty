/** Chooses realistic sample inputs for a generic tool form. */
import path from 'node:path';

const PLACEHOLDER_INSTRUCTION = /^(paste|enter|type|write|add|insert|e\.g\.?$|اكتب|الصق|أدخل|ادخل)/i;

const SAMPLE_TEXT = {
    json: '{"name":"Ali","age":30,"tags":["a","b"]}',
    csv: 'name,city,score\nAli,Cairo,91\nMona,Giza,85',
    xml: '<root><item id="1">Ali</item></root>',
    yaml: 'name: Ali\nscore: 91',
    html: '<h1>Hello</h1><p>World &amp; more</p>',
    css: 'body { color: red; margin: 0 }',
    sql: 'select id, name from users where id = 1',
    url: 'https://example.com/path?q=hello world',
    email: 'test@example.com',
    base64: 'SGVsbG8gd29ybGQ=',
    jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4iLCJpYXQiOjE1MTYyMzkwMjJ9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    markdown: '# Title\n\nSome **bold** text',
    regex: '\\d+',
    hex: '#5eead4',
    color: '#5eead4',
    javascript: 'function add(a,b){return a+b}',
    js: 'function add(a,b){return a+b}',
};

const DEFAULT_TEXT = 'Hello world. This is a sample text with several words.\nSecond line here 123.';

export function pickText(toolId, input) {
    if (input.value !== undefined && input.value !== null && input.value !== '') return String(input.value);
    const placeholder = String(input.placeholderEn ?? '').trim();
    const key = input.id.toLowerCase();
    if (placeholder && !PLACEHOLDER_INSTRUCTION.test(placeholder) && placeholder.length < 400) {
        return placeholder.replace(/^e\.g\.,?\s*/i, '');
    }
    for (const [name, text] of Object.entries(SAMPLE_TEXT)) if (key.includes(name)) return text;
    for (const [name, text] of Object.entries(SAMPLE_TEXT)) if (toolId.includes(name)) return text;
    return DEFAULT_TEXT;
}

export function pickNumber(input) {
    if (input.value !== undefined && input.value !== null && input.value !== '') return String(input.value);
    if (input.defaultValue !== undefined && input.defaultValue !== null && input.defaultValue !== '') return String(input.defaultValue);
    const match = String(input.placeholderEn ?? '').match(/-?\d+(\.\d+)?/);
    let value = match ? Number(match[0]) : (input.min !== undefined && input.min !== '' ? Number(input.min) : 10);
    if (input.min !== undefined && input.min !== '' && value < Number(input.min)) value = Number(input.min);
    if (input.max !== undefined && input.max !== '' && value > Number(input.max)) value = Number(input.max);
    return String(value);
}

/** Maps a file input to fixture names, by tool id first, then by accept list. */
export function pickFiles(toolId, input) {
    const accept = String(input.accept ?? '').toLowerCase();
    const id = input.id.toLowerCase();
    const count = input.multiple ? 3 : 1;
    const many = (...names) => names.slice(0, Math.max(1, count));
    const rules = [
        ['speech-to-text', 'speech.mp3'], ['heic', 'photo.heic'], ['avif-to', 'photo.avif'], ['jfif', 'photo.jfif'], ['bmp-to', 'photo.bmp'],
        ['tiff-to', 'photo.tiff'], ['webp-to', 'photo.webp'], ['ico-to', 'photo.ico'], ['svg-to', 'logo.svg'],
        ['gif-to', 'anim.gif'], ['gif-', 'anim.gif'], ['png-to', 'photo.png'], ['epub-to', 'book.epub'], ['html-file', 'page.html'],
        ['markdown-to', 'doc.md'], ['txt-to', 'text.txt'], ['gzip-file-decompressor', 'text.txt.gz'], ['zip-', 'sample.zip'],
        ['excel', 'sheet.xlsx'], ['xlsx', 'sheet.xlsx'], ['powerpoint', 'deck.pptx'], ['pptx', 'deck.pptx'], ['scanned-pdf', 'scanned.pdf'],
        ['ocr', 'textimg.png'], ['wav-to', 'audio.wav'], ['m4a-to', 'audio.m4a'], ['flac-to', 'audio.flac'], ['ogg-to', 'audio.ogg'],
        ['opus-to', 'audio.opus'], ['aac-to', 'audio.aac'], ['mp3-to', 'tone.mp3'], ['mov-to', 'video.mov'], ['mkv-to', 'video.mkv'],
        ['webm-to', 'video.webm'], ['avi-to', 'video.avi'], ['flv-to', 'video.flv'], ['3gp-to', 'video.3gp'], ['ts-to', 'video.ts'],
        ['m4v-to', 'video.m4v'], ['srt', 'subs.srt'], ['vtt', 'subs.vtt'], ['subtitle', 'subs.srt'],
    ];
    const isWord = /(^|-)word-|from-word|-word$|docx/.test(toolId);
    if (/subtitle|srt|vtt/.test(id) && !/video/.test(id)) return [toolId.includes('vtt') ? 'subs.vtt' : 'subs.srt'];
    for (const [needle, file] of rules) {
        if (toolId.includes(needle) && !isWord && (!accept || accept.includes(path.extname(file)) || accept.includes('*') || accept.includes(file.split('.')[0]))) {
            return input.multiple && file.startsWith('photo') ? many(file, 'photo2.jpg', 'photo.png') : [file];
        }
    }
    if (isWord && (accept.includes('docx') || accept.includes('word') || !accept)) return ['rich.docx'];
    if (accept.includes('pdf') || (!accept && toolId.includes('pdf') && !toolId.includes('to-pdf'))) {
        return input.multiple ? many('multi.pdf', 'text.pdf', 'text2.pdf') : ['multi.pdf'];
    }
    if (accept.includes('video') || accept.includes('mp4')) {
        if (/audio|music|sound/.test(id)) return input.multiple ? many('audio.mp3', 'tone.mp3') : ['audio.mp3'];
        return input.multiple ? many('video.mp4', 'video2.mp4') : ['video.mp4'];
    }
    if (accept.includes('audio') || accept.includes('mp3') || accept.includes('wav')) {
        return input.multiple ? many('audio.mp3', 'tone.mp3') : ['audio.mp3'];
    }
    if (accept.includes('image') || /png|jpe?g|webp/.test(accept)) {
        if (/logo|overlay|watermark|sticker/.test(id)) return ['alpha.png'];
        return input.multiple ? many('photo.jpg', 'photo2.jpg', 'photo.png') : ['photo.jpg'];
    }
    if (accept.includes('csv')) return ['data.csv'];
    if (accept.includes('ndjson') || accept.includes('jsonl')) return ['data.ndjson'];
    if (accept.includes('json')) return input.multiple ? many('data.json', 'data2.json') : ['data.json'];
    if (accept.includes('xml')) return ['data.xml'];
    if (accept.includes('yaml') || accept.includes('yml')) return ['data.yaml'];
    if (accept.includes('docx') || accept.includes('word')) return ['rich.docx'];
    if (accept.includes('xls') || accept.includes('sheet')) return ['sheet.xlsx'];
    if (accept.includes('ppt')) return ['deck.pptx'];
    if (accept.includes('epub')) return ['book.epub'];
    if (accept.includes('md') || accept.includes('markdown')) return ['doc.md'];
    if (accept.includes('html')) return ['page.html'];
    if (accept.includes('css')) return ['style.css'];
    if (accept.includes('.js') || accept.includes('javascript')) return ['script.js'];
    if (accept.includes('gz')) return ['text.txt.gz'];
    if (accept.includes('zip')) return ['sample.zip'];
    if (accept.includes('srt') || accept.includes('vtt')) return ['subs.srt'];
    return input.multiple ? many('text.txt', 'text2.txt') : ['text.txt'];
}
