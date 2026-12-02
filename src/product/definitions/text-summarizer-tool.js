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
        ar: 'لخّص نصًا طويلًا بالذكاء الاصطناعي داخل متصفحك، أو بوضع سحابي اختياري مجاني للعربية والإنجليزية بعد موافقتك.',
        en: 'Summarize long text with AI in your browser, or with an optional free cloud mode for Arabic and English after you agree.',
    }),
    note: Object.freeze({
        ar: 'الوضع المحلي والملخص السريع يعملان على جهازك. الوضع السحابي اختياري ولا يعمل إلا بعد موافقتك: يرسل النص إلى Cloudflare Workers AI، ولا نخزّن النص ولا عنوان IP، وله حد مجاني يومي؛ وعند انتهائه يُنشأ ملخص سريع داخل المتصفح.',
        en: 'The on-device mode and the quick summary run on your device. The cloud mode is optional and runs only after you confirm: it sends the text to Cloudflare Workers AI, we don\'t store the text or your IP address, and it has a free daily allowance; when that runs out, a quick summary is made in your browser.',
    }),
    inputs: Object.freeze([]),
});

const textSummarizerToolDefinitions = Object.freeze({
    [textSummarizer.id]: textSummarizer,
});

export { textSummarizerToolDefinitions };

// END OF FILE
