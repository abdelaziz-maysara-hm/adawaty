// The generator renders the same controls that the client updates after a filter change.
import { categoryLabels as categories } from './category-labels.js?v=s7b37';
import { getSubcategories } from './subcategories.js?v=s7b48';

export function filterMarkup(tools, language, activeCategory, labels, escapeHtml) {
    // High-traffic categories first for better user attraction
    const categoryPriority = ['pdf', 'image', 'video', 'audio', 'developer', 'text', 'seo', 'color-css'];
    const availableCategories = [...new Set(tools.map((tool) => tool.category))]
        .sort((first, second) => {
            const firstPriority = categoryPriority.indexOf(first);
            const secondPriority = categoryPriority.indexOf(second);
            if (firstPriority >= 0 || secondPriority >= 0) {
                return (firstPriority < 0 ? 99 : firstPriority)
                    - (secondPriority < 0 ? 99 : secondPriority);
            }
            return (categories[first]?.en ?? first).localeCompare(
                categories[second]?.en ?? second,
            );
        });
    return [
        `<button class="catalogue-filter${activeCategory ? '' : ' is-active'}" data-category="" type="button">${labels.all}</button>`,
        `<button class="catalogue-filter${activeCategory === 'processing' ? ' is-active' : ''}" data-category="processing" type="button">${labels.processing}</button>`,
        `<button class="catalogue-filter${activeCategory === 'calculators' ? ' is-active' : ''}" data-category="calculators" type="button">${labels.calculators}</button>`,
        ...availableCategories.map((category) => (
            `<button class="catalogue-filter${activeCategory === category ? ' is-active' : ''}" data-category="${escapeHtml(category)}" type="button">${escapeHtml(categories[category]?.[language] ?? category)}</button>`
        )),
    ].join('');
}

export function subfilterMarkup(activeCategory, language, activeSubcategory, allLabel, escapeHtml) {
    const groups = activeCategory ? getSubcategories(activeCategory) : [];
    if (groups.length === 0) {
        return '';
    }
    return [
        `<button class="catalogue-subfilter${activeSubcategory ? '' : ' is-active'}" data-subcategory="" type="button">${allLabel}</button>`,
        ...groups.map(([subcategoryId, label]) => (
            `<button class="catalogue-subfilter${activeSubcategory === subcategoryId ? ' is-active' : ''}" data-subcategory="${escapeHtml(subcategoryId)}" type="button">${escapeHtml(label[language])}</button>`
        )),
    ].join('');
}
