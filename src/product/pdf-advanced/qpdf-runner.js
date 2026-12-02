// Runs the qpdf command-line program (compiled to WebAssembly) inside the browser.
// The PDF never leaves the device: the engine is downloaded from the CDN, the
// file is written to qpdf's in-memory file system and read back from it.
const QPDF_URL = 'https://cdn.jsdelivr.net/npm/@neslinesli93/qpdf-wasm@0.3.1/+esm';
const QPDF_WASM_URL = 'https://cdn.jsdelivr.net/npm/@neslinesli93/qpdf-wasm@0.3.1/dist/qpdf.wasm';

let enginePromise;

function loadQpdfEngine() {
    enginePromise ??= import(QPDF_URL)
        .then((module) => ({ createModule: module.default }))
        .catch((error) => {
            enginePromise = undefined;
            throw new Error(`Unable to load the qpdf engine: ${error.message}`);
        });
    return enginePromise;
}

/**
 * @param {string[]} args qpdf arguments; input files are referenced by the names in `files`.
 * @param {Record<string, Uint8Array>} files files to place in the virtual file system.
 * @param {string[]} outputs paths to read back after the run.
 * @returns {Promise<{code: number, stdout: string[], stderr: string[], outputs: Record<string, Uint8Array|null>}>}
 */
async function runQpdf(args, files = {}, outputs = []) {
    const { createModule } = await loadQpdfEngine();
    const stdout = [];
    const stderr = [];
    // This build binds console.log / console.error when an instance is created
    // and writes qpdf's own output there (Emscripten's print hooks are ignored),
    // so the console is redirected from instance creation until the run ends.
    const { log, error: logError } = console;
    console.log = (...parts) => stdout.push(parts.join(' '));
    console.error = (...parts) => stderr.push(parts.join(' '));
    let instance;
    let code;
    try {
        try {
            instance = await createModule({ noInitialRun: true, locateFile: () => QPDF_WASM_URL });
        } catch (error) {
            enginePromise = undefined;
            throw new Error(`Unable to load the qpdf engine: ${error.message}`);
        }
        for (const [name, bytes] of Object.entries(files)) instance.FS.writeFile(name, bytes);
        try {
            code = instance.callMain(args);
        } catch (error) {
            code = typeof error?.status === 'number' ? error.status : 2;
            if (typeof error?.status !== 'number') stderr.push(String(error?.message ?? error));
        }
    } finally {
        console.log = log;
        console.error = logError;
    }
    const read = {};
    for (const name of outputs) {
        try {
            read[name] = instance.FS.readFile(name);
        } catch {
            read[name] = null;
        }
    }
    return { code: Number(code ?? 0), stdout, stderr, outputs: read };
}

export { loadQpdfEngine, runQpdf };

// END OF FILE
