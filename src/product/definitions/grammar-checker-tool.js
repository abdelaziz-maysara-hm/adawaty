const grammarChecker = Object.freeze({
    id: 'grammar-checker',
    category: 'text',
    icon: 'AI GRAMMAR',
    interactive: true,
    action: Object.freeze({
        ar: 'افتح أداة التصحيح',
        en: 'Open grammar checker',
    }),
    title: Object.freeze({
        ar: 'تصحيح نحوي وإملائي بالذكاء الاصطناعي',
        en: 'AI Grammar Checker',
    }),
    description: Object.freeze({
        ar: 'صحّح الأخطاء النحوية والإملائية في النصوص العربية والإنجليزية بالذكاء الاصطناعي، داخل متصفحك أو بوضع سحابي اختياري مجاني.',
        en: 'Correct grammar and spelling in Arabic and English text with AI, in your browser or with an optional free cloud mode.',
    }),
    note: Object.freeze({
        ar: 'الوضع المحلي والفحص السريع يعملان على جهازك. الوضع السحابي اختياري، ويرسل النص إلى Cloudflare Workers AI دون أن نخزّنه، وله حد مجاني يومي.',
        en: 'The local AI mode and the quick check run on your device. The cloud mode is optional, sends the text to Cloudflare Workers AI without us storing it, and has a free daily limit.',
    }),
    inputs: Object.freeze([]),
});

const grammarCheckerToolDefinitions = Object.freeze({
    [grammarChecker.id]: grammarChecker,
});

export { grammarCheckerToolDefinitions };

// END OF FILE
