/**
 * Permanent (301) redirects for tool pages that were merged into another tool.
 *
 * The old pages are deleted from the site, so these URLs only exist as
 * redirects done by the Worker (a static site cannot send a real 301).
 * `wrangler.jsonc` lists glob patterns for the same paths in
 * `assets.run_worker_first`, so the Worker runs for these URLs (and a few
 * look-alikes that it passes straight through to the assets) and for nothing
 * else on the site. Wrangler allows at most 100 `run_worker_first` rules and
 * rejects a rule that ends in `*` when another rule starts with it, so the
 * patterns below use mid-pattern wildcards to cover whole families; the test
 * tests/product/worker-entry.integration.mjs checks that every redirect is
 * covered, that nothing is left over, and that the 100-rule limit is kept.
 *
 * Merges:
 *  - 0.5.165 (6 Dec 2026): the 13 single-pair image converters became one
 *    any-to-any page, `image-format-converter`.
 *  - 0.5.166: five "compress to N KB" pages, two image-to-PDF pages, two
 *    PDF-to-image pages, seven audio converters, six video converters, 21
 *    single-category unit converters (into the new `unit-converter`) and four
 *    text counters (into `word-counter`).
 *
 * Every merged page can be opened with its old settings: each redirect may
 * carry preset form values (`REDIRECT_PRESETS`), appended to the query string
 * as `?format=mp3`-style parameters that the tool page reads (see
 * `applyQueryPresets` in src/product/tool-page.js).
 */
const IMAGE_CONVERTER = 'image-format-converter';
const AUDIO_CONVERTER = 'audio-format-converter';
const VIDEO_CONVERTER = 'video-format-converter';
const COMPRESS_TO_SIZE = 'compress-image-to-target-size';
const PDF_TO_IMAGES = 'pdf-to-images-converter';
const IMAGES_TO_PDF = 'images-to-pdf-converter';
const UNIT_CONVERTER = 'unit-converter';
const TEXT_COUNTER = 'word-counter';

/** old id -> [target id, preset form values] */
const MERGES = Object.freeze({
    // image converters (0.5.165)
    'png-to-jpg-converter': [IMAGE_CONVERTER, { target: 'jpg' }],
    'jpg-to-png-converter': [IMAGE_CONVERTER, { target: 'png' }],
    'webp-to-jpg-converter': [IMAGE_CONVERTER, { target: 'jpg' }],
    'webp-to-png-converter': [IMAGE_CONVERTER, { target: 'png' }],
    'png-to-webp-converter': [IMAGE_CONVERTER, { target: 'webp' }],
    'jpg-to-webp-converter': [IMAGE_CONVERTER, { target: 'webp' }],
    'avif-to-jpg-converter': [IMAGE_CONVERTER, { target: 'jpg' }],
    'avif-to-png-converter': [IMAGE_CONVERTER, { target: 'png' }],
    'jfif-to-jpg-converter': [IMAGE_CONVERTER, { target: 'jpg' }],
    'bmp-to-jpg-converter': [IMAGE_CONVERTER, { target: 'jpg' }],
    'bmp-to-png-converter': [IMAGE_CONVERTER, { target: 'png' }],
    'tiff-to-jpg-converter': [IMAGE_CONVERTER, { target: 'jpg' }],
    'tiff-to-png-converter': [IMAGE_CONVERTER, { target: 'png' }],
    // compress to a fixed size
    'compress-image-to-20kb': [COMPRESS_TO_SIZE, { targetKb: '20' }],
    'compress-image-to-50kb': [COMPRESS_TO_SIZE, { targetKb: '50' }],
    'compress-image-to-100kb': [COMPRESS_TO_SIZE, { targetKb: '100' }],
    'compress-image-to-200kb': [COMPRESS_TO_SIZE, { targetKb: '200' }],
    'compress-image-to-500kb': [COMPRESS_TO_SIZE, { targetKb: '500' }],
    // images <-> PDF
    'jpg-to-pdf-converter': [IMAGES_TO_PDF, {}],
    'png-to-pdf-converter': [IMAGES_TO_PDF, {}],
    'pdf-to-jpg-converter': [PDF_TO_IMAGES, { format: 'image/jpeg' }],
    'pdf-to-png-converter': [PDF_TO_IMAGES, { format: 'image/png' }],
    // audio
    'wav-to-mp3-converter': [AUDIO_CONVERTER, { format: 'mp3' }],
    'flac-to-mp3-converter': [AUDIO_CONVERTER, { format: 'mp3' }],
    'm4a-to-mp3-converter': [AUDIO_CONVERTER, { format: 'mp3' }],
    'ogg-to-mp3-converter': [AUDIO_CONVERTER, { format: 'mp3' }],
    'opus-to-mp3-converter': [AUDIO_CONVERTER, { format: 'mp3' }],
    'mp4-to-mp3-converter': [AUDIO_CONVERTER, { format: 'mp3' }],
    'mp3-to-wav-converter': [AUDIO_CONVERTER, { format: 'wav' }],
    // video
    'mov-to-mp4-converter': [VIDEO_CONVERTER, { format: 'mp4' }],
    'mkv-to-mp4-converter': [VIDEO_CONVERTER, { format: 'mp4' }],
    'avi-to-mp4-converter': [VIDEO_CONVERTER, { format: 'mp4' }],
    'webm-to-mp4-converter': [VIDEO_CONVERTER, { format: 'mp4' }],
    'mp4-to-webm-converter': [VIDEO_CONVERTER, { format: 'webm' }],
    'mp4-to-mov-converter': [VIDEO_CONVERTER, { format: 'mov' }],
    // unit converters: the preset is the unit pair to show first
    'length-converter': [UNIT_CONVERTER, { from: 'length:kilometre', to: 'length:mile' }],
    'weight-converter': [UNIT_CONVERTER, { from: 'mass:kilogram', to: 'mass:pound' }],
    'temperature-converter': [UNIT_CONVERTER, { from: 'temperature:celsius', to: 'temperature:fahrenheit' }],
    'area-converter': [UNIT_CONVERTER, { from: 'area:squareMetre', to: 'area:squareFoot' }],
    'volume-converter': [UNIT_CONVERTER, { from: 'volume:litre', to: 'volume:gallon' }],
    'speed-converter': [UNIT_CONVERTER, { from: 'speed:kilometreHour', to: 'speed:mileHour' }],
    'data-storage-converter': [UNIT_CONVERTER, { from: 'dataStorage:gigabyte', to: 'dataStorage:megabyte' }],
    'time-unit-converter': [UNIT_CONVERTER, { from: 'time:hour', to: 'time:minute' }],
    'angle-converter': [UNIT_CONVERTER, { from: 'angle:degree', to: 'angle:radian' }],
    'pressure-converter': [UNIT_CONVERTER, { from: 'pressure:bar', to: 'pressure:psi' }],
    'energy-converter': [UNIT_CONVERTER, { from: 'energy:kilowattHour', to: 'energy:kilojoule' }],
    'acceleration-converter': [UNIT_CONVERTER, { from: 'acceleration:metreSecondSquared', to: 'acceleration:standardGravity' }],
    'force-unit-converter': [UNIT_CONVERTER, { from: 'force:newton', to: 'force:poundForce' }],
    'power-unit-converter': [UNIT_CONVERTER, { from: 'power:kilowatt', to: 'power:horsepower' }],
    'torque-converter': [UNIT_CONVERTER, { from: 'torque:newtonMetre', to: 'torque:poundFoot' }],
    'frequency-converter': [UNIT_CONVERTER, { from: 'frequency:megahertz', to: 'frequency:kilohertz' }],
    'density-unit-converter': [UNIT_CONVERTER, { from: 'density:kilogramCubicMetre', to: 'density:gramCubicCentimetre' }],
    'flow-rate-converter': [UNIT_CONVERTER, { from: 'flowRate:litreMinute', to: 'flowRate:gallonMinute' }],
    'cooking-volume-converter': [UNIT_CONVERTER, { from: 'cooking:cup', to: 'cooking:millilitre' }],
    'data-transfer-rate-converter': [UNIT_CONVERTER, { from: 'dataRate:megabitSecond', to: 'dataRate:megabyteSecond' }],
    'illuminance-converter': [UNIT_CONVERTER, { from: 'illuminance:lux', to: 'illuminance:footCandle' }],
    // text counters
    'character-counter': [TEXT_COUNTER, {}],
    'line-counter': [TEXT_COUNTER, {}],
    'sentence-counter': [TEXT_COUNTER, {}],
    'paragraph-counter': [TEXT_COUNTER, {}],
});

const TOOL_REDIRECTS = Object.freeze(Object.fromEntries(Object.entries(MERGES).map(([id, [target]]) => [id, target])));
const REDIRECT_PRESETS = Object.freeze(Object.fromEntries(Object.entries(MERGES).map(([id, [, preset]]) => [id, preset])));

const LANGUAGE_PREFIXES = Object.freeze(['', '/en']);

/**
 * Path patterns (after `/tools/`) for `run_worker_first`. `*` matches any
 * run of characters. A few patterns also match pages that stay online
 * (for example heic-to-jpg-converter); the Worker hands those to the assets
 * untouched. Unit converters and counters are listed one by one because
 * their ids share nothing.
 */
const RUN_WORKER_FIRST_TOOL_GLOBS = Object.freeze([
    '*-to-jpg-converter*',
    '*-to-png-converter*',
    '*-to-webp-converter*',
    'compress-image-to-*',
    'jpg-to-pdf-converter*',
    'png-to-pdf-converter*',
    '*-to-mp3-converter*',
    'mp3-to-wav-converter*',
    '*-to-mp4-converter*',
    'mp4-to-*-converter*',
    ...[
        'length-converter', 'weight-converter', 'temperature-converter', 'area-converter', 'volume-converter',
        'speed-converter', 'data-storage-converter', 'time-unit-converter', 'angle-converter', 'pressure-converter',
        'energy-converter', 'acceleration-converter', 'force-unit-converter', 'power-unit-converter',
        'torque-converter', 'frequency-converter', 'density-unit-converter', 'flow-rate-converter',
        'cooking-volume-converter', 'data-transfer-rate-converter', 'illuminance-converter',
        'character-counter', 'line-counter', 'sentence-counter', 'paragraph-counter',
    ].map((id) => `${id}*`),
]);

/** The `run_worker_first` patterns for these redirects, in both languages. */
function redirectRunWorkerFirstPatterns() {
    return LANGUAGE_PREFIXES.flatMap((prefix) => RUN_WORKER_FIRST_TOOL_GLOBS.map((glob) => `${prefix}/tools/${glob}`));
}

/**
 * The URL a request for a merged tool should be sent to, or null when the
 * path is not a merged tool. The query string is kept as it was and the
 * tool's preset values are added after it (a value the visitor already put
 * in the link wins); a #fragment never reaches the server and the browser
 * carries it over by itself.
 */
function redirectLocationFor(requestUrl) {
    const url = new URL(requestUrl);
    const match = url.pathname.match(/^(\/en)?\/tools\/([a-z0-9-]+)(?:\/(?:index\.html)?)?$/);
    if (!match) return null;
    const target = TOOL_REDIRECTS[match[2]];
    if (!target) return null;
    const extra = Object.entries(REDIRECT_PRESETS[match[2]])
        .filter(([key]) => !url.searchParams.has(key))
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
        .join('&');
    const search = extra ? `${url.search ? `${url.search}&` : '?'}${extra}` : url.search;
    return `${url.origin}${match[1] ?? ''}/tools/${target}/${search}`;
}

export { REDIRECT_PRESETS, TOOL_REDIRECTS, redirectLocationFor, redirectRunWorkerFirstPatterns };

// END OF FILE
