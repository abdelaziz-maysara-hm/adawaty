const textSummarizer = Object.freeze({
    id: 'text-summarizer',
    category: 'text',
    icon: 'AI SUMMARY',
    interactive: true,
    action: Object.freeze({
        ar: 'افتح أداة التلخيص',
        en: 'Open summarizer',
    }),
    title: Object.freeze({
        ar: 'تلخيص النصوص بالذكاء الاصطناعي',
        en: 'AI Text Summarizer',
    }),
    description: Object.freeze({
        ar: 'لخّص أي نص طويل بالذكاء الاصطناعي داخل متصفحك، أو بوضع سحابي اختياري مجاني يدعم العربية والإنجليزية.',
        en: 'Summarize long text with AI in your browser, or with an optional free cloud mode for Arabic and English.',
    }),
    note: Object.freeze({
        ar: 'الوضع المحلي والملخص السريع يعملان على جهازك. الوضع السحابي اختياري، ويرسل النص إلى Cloudflare Workers AI دون أن نخزّنه، وله حد مجاني يومي.',
        en: 'The local AI mode and the quick summary run on your device. The cloud mode is optional, sends the text to Cloudflare Workers AI without us storing it, and has a free daily limit.',
    }),
    inputs: Object.freeze([]),
});

const textSummarizerToolDefinitions = Object.freeze({
    [textSummarizer.id]: textSummarizer,
});

export { textSummarizerToolDefinitions };

// END OF FILE
