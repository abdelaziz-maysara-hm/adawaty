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
        ar: 'صحّح النحو والإملاء في العربية والإنجليزية داخل متصفحك، أو بوضع سحابي اختياري مجاني يعمل من دون كارت شاشة بعد موافقتك.',
        en: 'Correct Arabic and English grammar in your browser, or with an optional free cloud mode that works without a GPU after you agree.',
    }),
    note: Object.freeze({
        ar: 'الوضع المحلي والفحص السريع يعملان على جهازك. الوضع السحابي اختياري ولا يعمل إلا بعد موافقتك: يرسل النص إلى Cloudflare Workers AI، ولا نخزّن النص ولا عنوان IP، وله حد مجاني يومي؛ وعند انتهائه يُستخدم الفحص السريع للنصوص الإنجليزية.',
        en: 'The on-device AI mode and the quick check run on your device. The cloud mode is optional and runs only after you confirm: it sends the text to Cloudflare Workers AI, we don\'t store the text or your IP address, and it has a free daily allowance; when that runs out, English text uses the quick check.',
    }),
    inputs: Object.freeze([]),
});

const grammarCheckerToolDefinitions = Object.freeze({
    [grammarChecker.id]: grammarChecker,
});

export { grammarCheckerToolDefinitions };

// END OF FILE
