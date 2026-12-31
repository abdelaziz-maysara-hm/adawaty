export function guide(lang, title, description, h1, introHeading, intro, steps, examples, limits, faq) {
    const ar = lang === 'ar';
    return {
        title: title + (ar ? ' | أدواتي' : ' | Adawaty'), description, h1, introHeading, intro,
        sections: [
            { heading: ar ? 'الخطوات' : 'How to use it', ordered: true, items: steps },
            { heading: ar ? 'أمثلة عملية' : 'Worked examples', items: examples },
            { heading: ar ? 'قبل اعتماد النتيجة' : 'What to check', items: limits },
        ],
        faq: faq.map(([q, a]) => ({ q, a })),
    };
}
