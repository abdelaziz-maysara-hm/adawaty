// Measure the whole package. A smaller embedded JPEG can still produce a larger ZIP.
export function officeSizeResult(source, candidate, changed, language) {
    const ar = language === 'ar';
    const saved = source.size - candidate.size;
    const improved = saved > 0;
    const blob = improved ? candidate : source;
    const ext = source.name.split('.').pop().toLowerCase();
    const type = { docx: 'Word', xlsx: 'Excel', pptx: 'PowerPoint' }[ext];
    const size = bytes => (bytes / 1024).toFixed(1) + ' KiB';
    const percent = (saved / source.size * 100).toFixed(1);
    const reduction = percent === '0.0' ? '<0.1%' : percent + '%';
    return {
        value: improved ? (ar ? 'أصغر بنسبة ' + reduction : reduction + ' smaller')
            : (ar ? 'لم ينخفض الحجم' : 'No size reduction'),
        label: improved ? (ar ? 'نسخة ' + type + ' المضغوطة جاهزة' : 'Compressed ' + type + ' file ready')
            : (ar ? 'احتفظنا بالملف الأصلي' : 'Original file kept'),
        details: ar
            ? `قبل الضغط ${size(source.size)} · بعده ${size(blob.size)} · الصور المضغوطة ${improved ? changed : 0}`
            : `Before ${size(source.size)} · After ${size(blob.size)} · Images compressed ${improved ? changed : 0}`,
        download: { blob, filename: improved ? source.name.slice(0, -5) + '-compressed.' + ext : source.name },
    };
}
