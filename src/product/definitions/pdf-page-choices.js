// Keep substitutions length-preserving so a live text field retains the caret.
export function normalizePageText(value) {
    return String(value ?? '')
        .replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x660)
        .replace(/[۰-۹]/g, d => d.charCodeAt(0) - 0x6f0)
        .replace(/[،，]/g, ',')
        .replace(/[‐-―−]/g, '-');
}

// Page numbers in the UI start at one. pdf-lib expects zero-based indices.
export function pageIndices(value, count, language = 'en', ordered = false) {
    const ar = language === 'ar';
    const input = normalizePageText(value)
        .replace(/\s*-\s*/g, '-')
        .trim().toLowerCase();
    if (['all', 'الكل', 'كل الصفحات'].includes(input)) {
        return Array.from({ length: count }, (_, i) => i);
    }
    const pages = [];
    const seen = new Set();
    for (const part of input.split(',')) {
        const match = part.trim().match(/^(\d+)(?:-(\d+))?$/);
        if (!match) throw new Error(ar ? 'اكتب أرقام الصفحات مثل ١-٣،٥.' : 'Use page numbers such as 1-3,5.');
        const start = Number(match[1]);
        const end = Number(match[2] ?? match[1]);
        if (start < 1 || end < 1 || start > count || end > count || (!ordered && end < start)) {
            throw new Error(ar ? 'استخدم أرقامًا بين 1 و' + count + (ordered ? '.' : ' ونطاقات تصاعدية.')
                : 'Page selection must be between 1 and ' + count + (ordered ? '.' : ' in ascending ranges.'));
        }
        const step = start <= end ? 1 : -1;
        if (ordered && pages.length + Math.abs(end - start) + 1 > Math.max(count, 10000)) {
            throw new Error(ar ? 'قلّل عدد الصفحات المكررة.' : 'Reduce the number of repeated pages.');
        }
        for (let n = start; n !== end + step; n += step) {
            if (ordered || !seen.has(n)) pages.push(n - 1);
            seen.add(n);
        }
    }
    return pages;
}
