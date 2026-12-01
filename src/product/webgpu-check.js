/**
 * `navigator.gpu` existing is not enough: many browsers expose the API but
 * return no adapter (no usable GPU, blocklisted driver, headless, some
 * phones). The AI tools ask for a real adapter before offering the AI mode
 * by default, and fall back to their no-GPU mode when there is none.
 */
async function hasWebGPUAdapter(timeoutMs = 4000) {
    if (typeof navigator === 'undefined' || !('gpu' in navigator) || !navigator.gpu) return false;
    try {
        const adapter = await Promise.race([
            navigator.gpu.requestAdapter(),
            new Promise((resolve) => { setTimeout(() => resolve(null), timeoutMs); }),
        ]);
        return Boolean(adapter);
    } catch {
        return false;
    }
}

export { hasWebGPUAdapter };
