/**
 * Permanent (301) redirects for tool pages that were merged into another tool.
 *
 * The old pages are deleted from the site, so these URLs only exist as
 * redirects done by the Worker (a static site cannot send a real 301).
 * `wrangler.jsonc` lists the same paths in `assets.run_worker_first`, so the
 * Worker runs for exactly these URLs and for nothing else on the site; the
 * test tests/product/worker-entry.integration.mjs checks that the two lists
 * stay in step.
 *
 * Merged on 6 Dec 2026 (0.5.165): the 13 single-pair image converters became
 * one any-to-any page, `image-format-converter`. Every pair that existed is a
 * choice of input file and output format on that page.
 */
const IMAGE_CONVERTER = 'image-format-converter';

const TOOL_REDIRECTS = Object.freeze({
    'png-to-jpg-converter': IMAGE_CONVERTER,
    'jpg-to-png-converter': IMAGE_CONVERTER,
    'webp-to-jpg-converter': IMAGE_CONVERTER,
    'webp-to-png-converter': IMAGE_CONVERTER,
    'png-to-webp-converter': IMAGE_CONVERTER,
    'jpg-to-webp-converter': IMAGE_CONVERTER,
    'avif-to-jpg-converter': IMAGE_CONVERTER,
    'avif-to-png-converter': IMAGE_CONVERTER,
    'jfif-to-jpg-converter': IMAGE_CONVERTER,
    'bmp-to-jpg-converter': IMAGE_CONVERTER,
    'bmp-to-png-converter': IMAGE_CONVERTER,
    'tiff-to-jpg-converter': IMAGE_CONVERTER,
    'tiff-to-png-converter': IMAGE_CONVERTER,
});

const LANGUAGE_PREFIXES = Object.freeze(['', '/en']);

/**
 * The `run_worker_first` patterns for these redirects: the tool path with or
 * without a trailing slash (and anything after it, such as /index.html).
 */
function redirectRunWorkerFirstPatterns() {
    return Object.keys(TOOL_REDIRECTS).flatMap((id) => LANGUAGE_PREFIXES.map((prefix) => `${prefix}/tools/${id}*`));
}

/**
 * The URL a request for a merged tool should be sent to, or null when the
 * path is not a merged tool. The query string is kept as it was; a #fragment
 * never reaches the server and the browser carries it over by itself.
 */
function redirectLocationFor(requestUrl) {
    const url = new URL(requestUrl);
    const match = url.pathname.match(/^(\/en)?\/tools\/([a-z0-9-]+)(?:\/(?:index\.html)?)?$/);
    if (!match) return null;
    const target = TOOL_REDIRECTS[match[2]];
    if (!target) return null;
    return `${url.origin}${match[1] ?? ''}/tools/${target}/${url.search}`;
}

export { TOOL_REDIRECTS, redirectLocationFor, redirectRunWorkerFirstPatterns };

// END OF FILE
