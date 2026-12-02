/**
 * The opt-in "cloud" summarization path. The page's default stays in the
 * browser (the WebLLM model, or the quick extractive summary without a GPU);
 * this is only called after a visitor picks the cloud mode and confirms that
 * their text will be sent to Cloudflare Workers AI.
 *
 * Calls the same-origin /api/ai/summarize route (worker/ai-routes.js), which
 * has a daily free budget; errors carry a `fallback` flag (see ../cloud-ai.js).
 */
import { callCloudAi } from '../cloud-ai.js?v=ai1';

async function summarizeViaCloud(text, language) {
    const data = await callCloudAi('summarize', { text, language });
    if (typeof data.summary !== 'string' || !data.summary) throw new Error('empty_response');
    return data.summary;
}

export { summarizeViaCloud };

// END OF FILE
