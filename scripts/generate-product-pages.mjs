import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { listToolDefinitions } from '../src/product/tool-definitions.js';
import { destinations, navLabels } from '../src/product/site-navigation.js';
import { filterMarkup, subfilterMarkup } from '../src/product/catalogue-controls.js';
import { buildRelatedTools } from './lib/related-tools.mjs';
import { getSubcategoryForTool } from '../src/product/subcategories.js';
import { retiredToolIds } from '../src/product/retired-tool-ids.js';
import { ROUNDUP_CONTENT } from '../src/product/definitions/roundup-content.js';
import { SEO_OVERRIDES } from './seo-overrides.mjs';
import {
    alternateRelative,
    assetPrefix,
    baseUrl,
    bootstrapScript,
    breadcrumbJson,
    englishDescription,
    englishTitle,
    escapeHtml,
    fitDescription,
    hreflangLinks,
    htmlOpenTag,
    linkPrefix,
    pageFile,
    pageUrl,
    safeJson,
    stripLanguageSpans,
} from './lib/site-i18n.mjs';
import { localizeHandPage } from './lib/hand-pages.mjs';
import { INFO_PAGES } from './lib/info-pages.mjs';
import { KEEP_INDEXED_WITHOUT_COPY } from './lib/index-policy.mjs';
import { readGitFileDates } from './lib/sitemap-lastmod.mjs';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Content-hash-based cache-busting, replacing the previous scheme of
 * hand-maintained version strings (e.g. `const assetVersion = 's7b46'`).
 *
 * A real, live bug this fixes: that hand-maintained string had to be
 * manually bumped after *any* change to tool-definitions.js or
 * anything it pulls in (all 121+ files under src/product/definitions/)
 * for the change to actually reach visitors -- Cloudflare's CDN cache
 * (and browsers) would otherwise keep serving the old cached file
 * under its unchanged URL indefinitely. This was missed for an
 * extended stretch of this project's history (confirmed directly: the
 * string was unchanged across many prior commits that DID touch tool
 * logic), and was the direct, confirmed cause of a live bug report --
 * currency-converter's fix to call a new same-origin API path never
 * reached the browser, because the JS file containing that fix kept
 * being served from cache under its old, unbumped version string.
 *
 * Hashing the actual file contents removes the human "don't forget to
 * bump this" step entirely: any real change to any of these files
 * changes the hash automatically, and an unrelated change changes
 * nothing (avoiding needless cache invalidation for pages that didn't
 * actually change).
 */
async function hashFiles(filePaths) {
    const hash = createHash('sha256');
    for (const filePath of filePaths) {
        // eslint-disable-next-line no-await-in-loop -- a handful of files, and hash order must be deterministic
        const content = await readFile(filePath);
        hash.update(content);
    }
    return hash.digest('hex').slice(0, 10);
}

async function listDefinitionFiles() {
    const definitionsDir = path.join(projectRoot, 'src/product/definitions');
    const entries = await readdir(definitionsDir, { withFileTypes: true });
    return entries
        .filter((entry) => entry.isFile() && entry.name.endsWith('.js'))
        .map((entry) => path.join(definitionsDir, entry.name))
        .sort(); // deterministic hash regardless of directory listing order
}

const definitionFiles = await listDefinitionFiles();

const assetVersion = await hashFiles([
    path.join(projectRoot, 'src/product/tool-definitions.js'),
    path.join(projectRoot, 'src/product/tool-page.js'),
    path.join(projectRoot, 'src/product/handwriting.js'),
    path.join(projectRoot, 'src/product/site-navigation.js'),
    path.join(projectRoot, 'src/product/usage-tracking.js'),
    ...definitionFiles,
]);
const catalogueAssetVersion = await hashFiles([
    path.join(projectRoot, 'src/product/tool-definitions.js'),
    path.join(projectRoot, 'src/product/catalogue-page.js'),
    path.join(projectRoot, 'src/product/catalogue-controls.js'),
    path.join(projectRoot, 'src/product/smart-search.js'),
    path.join(projectRoot, 'src/product/site-navigation.js'),
    ...definitionFiles,
]);
const roundupAssetVersion = await hashFiles([
    path.join(projectRoot, 'src/product/roundup-page.js'),
    path.join(projectRoot, 'src/product/definitions/roundup-content.js'),
    path.join(projectRoot, 'src/product/site-navigation.js'),
]);
// main.css and product.css are loaded on every page type (tool,
// category, roundup) with no version string at all before this fix --
// a real, wide-reaching gap found while investigating why a CSS change
// for the new static-links section (added the same session) might not
// have reached visitors: Cloudflare's edge cache could keep serving a
// stale copy of either file under its never-changing URL indefinitely,
// the exact same class of bug already hit and fixed once for JS files.
const cssVersion = await hashFiles([
    path.join(projectRoot, 'src/css/main.css'),
    path.join(projectRoot, 'src/css/product.css'),
]);

// Merged into a single generated site.css at build time -- source
// files stay separate (main.css for site-wide base styles, product.css
// for tool-page-specific styles) for maintainability, but every page
// loads one combined file instead of two separate <link> tags. Found
// via a live PageSpeed Insights report, taken after the JS bundle-size
// fix (0.5.149, which brought mobile performance from 42 to 78):
// "Render-blocking requests -- Est savings of 320ms" was the largest
// remaining finding, specifically these two separate stylesheet
// requests. The tradeoff was deliberately weighed, not assumed free:
// homepage/category pages (which don't need product.css's styles) now
// download ~2.3 KiB more gzipped than before; the ~628 tool pages
// (the large majority of the site) save a full extra network
// round-trip, which matters more than a few KiB on a slow connection.
const mainCssContent = await readFile(path.join(projectRoot, 'src/css/main.css'), 'utf8');
const productCssContent = await readFile(path.join(projectRoot, 'src/css/product.css'), 'utf8');
await writeFile(
    path.join(projectRoot, 'src/css/site.css'),
    `${mainCssContent}\n\n${productCssContent}\n`,
    'utf8',
);

const tools = listToolDefinitions();

/**
 * Maps each tool id to the relative path (from src/product/) of the
 * single definitions file that actually exports it -- built by
 * inspecting each file's real exports directly, not guessed from
 * naming conventions, since export names vary across files
 * (converterDefinitions, dateTimeDefinitions, etc. -- no consistent
 * pattern to infer from a filename alone).
 *
 * This exists to fix a real, measured performance problem: every tool
 * page previously imported tool-definitions.js, which statically
 * imports all 123 definition files (~1.7 MB combined) just to look up
 * one tool's definition -- confirmed via a live PageSpeed Insights
 * report showing a 42/100 mobile performance score (vs. 98/100 on
 * desktop) with "Reduce unused JavaScript -- Est savings of 255 KiB"
 * as a specific finding. Each generated tool page now gets told,
 * at build time, exactly which single definitions file contains its
 * own tool -- see TOOL_DEFINITION_FILE_MANIFEST below and how it's
 * embedded per-page, and tool-page.js's use of a scoped dynamic
 * import() instead of the aggregated static import.
 */
async function buildToolDefinitionFileManifest() {
    const manifest = {};
    for (const fileName of definitionFiles.map((filePath) => path.relative(path.join(projectRoot, 'src/product/definitions'), filePath))) {
        // eslint-disable-next-line no-await-in-loop -- must run sequentially; each import needs the previous one's module cache warm, and this only runs once at build time (123 fast local imports)
        const moduleExports = await import(path.join(projectRoot, 'src/product/definitions', fileName));
        for (const exportedValue of Object.values(moduleExports)) {
            if (exportedValue && typeof exportedValue === 'object' && !Array.isArray(exportedValue)) {
                for (const toolId of Object.keys(exportedValue)) {
                    manifest[toolId] = `./definitions/${fileName}`;
                }
            }
        }
    }
    return manifest;
}

const toolDefinitionFileManifest = await buildToolDefinitionFileManifest();
const categories = Object.freeze({
    health: Object.freeze({ ar: 'أدوات الصحة', en: 'Health Tools' }),
    finance: Object.freeze({ ar: 'الأدوات المالية', en: 'Finance Tools' }),
    student: Object.freeze({ ar: 'أدوات الطلاب', en: 'Student Tools' }),
    'student-study': Object.freeze({ ar: 'أدوات الدراسة والعمل', en: 'Study & Work Tools' }),
    math: Object.freeze({ ar: 'أدوات الرياضيات', en: 'Math Tools' }),
    'date-time': Object.freeze({ ar: 'أدوات التاريخ والوقت', en: 'Date & Time Tools' }),
    converter: Object.freeze({ ar: 'أدوات التحويل', en: 'Converters' }),
    developer: Object.freeze({ ar: 'أدوات المطورين', en: 'Developer Tools' }),
    text: Object.freeze({ ar: 'أدوات النصوص', en: 'Text Tools' }),
    engineering: Object.freeze({ ar: 'أدوات الهندسة والعلوم', en: 'Engineering Tools' }),
    'security-network': Object.freeze({ ar: 'أدوات الأمان والشبكات', en: 'Security & Network Tools' }),
    seo: Object.freeze({ ar: 'أدوات تحسين محركات البحث', en: 'SEO Tools' }),
    'color-css': Object.freeze({ ar: 'أدوات الألوان وCSS', en: 'Color & CSS Tools' }),
    'home-lifestyle': Object.freeze({ ar: 'أدوات المنزل والحياة', en: 'Home & Lifestyle Tools' }),
    islamic: Object.freeze({ ar: 'الأدوات الإسلامية', en: 'Islamic Tools' }),
    image: Object.freeze({ ar: 'أدوات الصور والوسائط', en: 'Image & Media Tools' }),
    video: Object.freeze({ ar: 'أدوات الفيديو', en: 'Video Tools' }),
    audio: Object.freeze({ ar: 'أدوات الصوت والبودكاست', en: 'Audio & Podcast Tools' }),
    pdf: Object.freeze({ ar: 'أدوات PDF', en: 'PDF Tools' }),
});

/**
 * Generates 3 genuinely true, tool-specific FAQ items reflecting this
 * site's actual, verified architecture (100% client-side, no account, no
 * server upload) rather than generic filler. FAQPage rich results (the
 * visible expandable dropdown in Google Search) were deprecated by
 * Google on 2026-05-07 across all sites, so this is NOT expected to
 * produce a search-result rich snippet -- the value here is genuine page
 * content depth (a real ranking-relevant signal, unlike a thin form-only
 * page) and answering real first-time-visitor questions, not a rich-
 * result bet. The JSON-LD is still included since it's a harmless, valid
 * schema.org type that costs nothing and may still help automated
 * content understanding (including AI-search summarization), even
 * without a visible SERP feature.
 */
// A 4th, category-specific question added to break a real content-
// depth problem: the previous 3 questions were the exact same
// boilerplate on every single one of the 628 tool pages (confirmed
// directly -- even the second question's answer was word-for-word
// identical between two entirely unrelated tools, xml-formatter and
// binary-to-ip-address), which is documented as a contributing cause
// of Google Search Console's "thin/near-duplicate content" indexing
// signal. Written per-category rather than per-tool (628 genuinely
// unique questions isn't realistic to write with real care), so pages
// within the same category still share this question, but the site
// now has 19 genuinely different questions instead of 1.
const CATEGORY_FAQ_QUESTION = Object.freeze({
    pdf: {
        questionAr: 'هل يتغيّر تنسيق أو جودة ملف PDF الأصلي؟',
        questionEn: 'Does the original PDF\'s formatting or quality change?',
        answerAr: 'يعتمد على الأداة. أدوات الدمج والتقسيم وإعادة الترتيب والتدوير وحذف الصفحات تحافظ على محتوى الصفحات كما هو. أما أدوات الضغط ومظهر المسح الضوئي والتحويل إلى صور أو شرائح فتعيد رسم الصفحات كصور، فلا يمكن تحديد النص أو البحث فيه بعدها. وأدوات التحويل التي تنشئ PDF جديدًا (من Word أو Excel مثلًا) تعيد بناء التنسيق، فقد لا يطابق الأصل تمامًا. راجع الناتج قبل مشاركته.',
        answerEn: 'It depends on the tool. Merging, splitting, reordering, rotating and removing pages keep the page content as it is. Compression, the scanned look and converting pages to images or slides re-render pages as images, so the text can no longer be selected or searched. Converters that create a new PDF (for example from Word or Excel) rebuild the layout, so it may not match the original exactly. Check the result before sharing it.',
    },
    image: {
        questionAr: 'هل تقل جودة الصورة بعد المعالجة؟',
        questionEn: 'Does image quality decrease after processing?',
        answerAr: 'يعتمد على الأداة والإعدادات؛ أدوات الضغط تقلل الحجم بأقل تأثير ملحوظ على الجودة، وأدوات القص أو التحويل تحافظ على الجودة الأصلية.',
        answerEn: 'It depends on the tool and settings; compression tools minimize size with the least noticeable quality impact, while crop or convert tools preserve the original quality.',
    },
    video: {
        questionAr: 'هل يوجد حد أقصى لحجم أو مدة الفيديو؟',
        questionEn: 'Is there a maximum video size or duration?',
        answerAr: 'الحد العملي يعتمد على ذاكرة جهازك وقوة معالجه، بما أن المعالجة تتم بالكامل على جهازك دون رفعه لأي خادم.',
        answerEn: 'The practical limit depends on your device\'s memory and processing power, since processing happens entirely on your device without uploading anything.',
    },
    audio: {
        questionAr: 'هل تدعم الأداة كل صيغ الصوت الشائعة؟',
        questionEn: 'Does the tool support all common audio formats?',
        answerAr: 'تدعم أغلب الصيغ الشائعة مثل MP3 وWAV وOGG وM4A، ويمكنك مراجعة الصيغ المدعومة تحديدًا عند رفع ملفك.',
        answerEn: 'It supports most common formats such as MP3, WAV, OGG, and M4A; you can check exactly which formats are accepted when you upload your file.',
    },
    developer: {
        questionAr: 'هل الأداة تدعم النصوص أو الملفات الطويلة؟',
        questionEn: 'Does the tool handle long text or large files?',
        answerAr: 'تختلف الحدود حسب الأداة وذاكرة الجهاز. اختبر عينة صغيرة وراجع حدود الحقول قبل معالجة ملف كبير.',
        answerEn: 'Limits depend on the tool and available memory. Test a small sample and check field limits before processing larger files.',
    },
    text: {
        questionAr: 'هل الأداة تدعم النصوص باللغة العربية؟',
        questionEn: 'Does the tool support Arabic-language text?',
        answerAr: 'نعم، تدعم الأداة النصوص بالعربية والإنجليزية وأي لغة تستخدم ترميز Unicode القياسي.',
        answerEn: 'Yes, the tool supports Arabic, English, and any language using standard Unicode encoding.',
    },
    math: {
        questionAr: 'هل نتائج الحاسبة دقيقة تمامًا؟',
        questionEn: 'Are the calculator\'s results perfectly accurate?',
        answerAr: 'قد تُقرّب النتائج المعروضة. استخدم القيم الأصلية في الخطوات اللاحقة وتحقّق من الوحدات.',
        answerEn: 'Displayed results may be rounded. Keep original values for later steps and verify units.',
    },
    finance: {
        questionAr: 'هل تُعتبر النتائج استشارة مالية رسمية؟',
        questionEn: 'Are the results official financial advice?',
        answerAr: 'لا، النتائج تقديرية لأغراض التخطيط الشخصي فقط وليست بديلًا عن استشارة مالية أو محاسبية متخصصة.',
        answerEn: 'No, the results are estimates for personal planning purposes only, not a substitute for professional financial or accounting advice.',
    },
    converter: {
        questionAr: 'هل التحويل يحافظ على دقة البيانات الأصلية؟',
        questionEn: 'Does the conversion preserve the original data\'s accuracy?',
        answerAr: 'تختلف الدقة حسب صيغة المصدر والتقريب. راجع القيم والتنسيق بعد التحويل.',
        answerEn: 'Accuracy depends on source format and rounding. Check values and formatting after conversion.',
    },
    'date-time': {
        questionAr: 'هل الأداة تأخذ فروق التوقيت الصيفي أو المناطق الزمنية في الاعتبار؟',
        questionEn: 'Does the tool account for daylight saving time or time zones?',
        answerAr: 'نعم، الحسابات المرتبطة بالمناطق الزمنية تأخذ التوقيت المحلي والتوقيت الصيفي في الاعتبار عند الحاجة.',
        answerEn: 'Yes, time-zone-related calculations account for local time and daylight saving time where relevant.',
    },
    'color-css': {
        questionAr: 'هل الأداة تدعم كل صيغ الألوان الشائعة؟',
        questionEn: 'Does the tool support all common color formats?',
        answerAr: 'نعم، تدعم الأداة الصيغ الشائعة مثل HEX وRGB وHSL، مع إمكانية النسخ المباشر للكود الناتج.',
        answerEn: 'Yes, the tool supports common formats like HEX, RGB, and HSL, with the resulting code ready to copy directly.',
    },
    seo: {
        questionAr: 'هل الأداة تحلل موقعي مباشرة أم أدخل البيانات يدويًا؟',
        questionEn: 'Does the tool analyze my site directly, or do I enter data manually?',
        answerAr: 'يعتمد على الأداة؛ بعض الأدوات تحلل رابطًا تدخله مباشرة، وأخرى تعمل على نص أو بيانات تُدخلها يدويًا.',
        answerEn: 'It depends on the specific tool; some analyze a URL you enter directly, while others work on text or data you enter manually.',
    },
    health: {
        questionAr: 'هل نتائج الأداة تُعتبر استشارة طبية؟',
        questionEn: 'Are the tool\'s results medical advice?',
        answerAr: 'لا، النتائج تقديرية لأغراض معلوماتية عامة فقط، ولا تغني عن استشارة طبيب أو أخصائي مختص.',
        answerEn: 'No, the results are estimates for general informational purposes only, and don\'t replace consulting a doctor or qualified specialist.',
    },
    student: {
        questionAr: 'هل الأداة مناسبة لكل المراحل الدراسية؟',
        questionEn: 'Is the tool suitable for all education levels?',
        answerAr: 'نعم، الأداة عامة الاستخدام ومناسبة للطلاب في مختلف المراحل الدراسية والجامعية.',
        answerEn: 'Yes, the tool is general-purpose and suitable for students at various school and university levels.',
    },
    'student-study': {
        questionAr: 'هل الأداة مناسبة لكل المراحل الدراسية؟',
        questionEn: 'Is the tool suitable for all education levels?',
        answerAr: 'نعم، الأداة عامة الاستخدام ومناسبة للطلاب في مختلف المراحل الدراسية والجامعية.',
        answerEn: 'Yes, the tool is general-purpose and suitable for students at various school and university levels.',
    },
    'home-lifestyle': {
        questionAr: 'هل الأداة مناسبة للاستخدام اليومي غير المتخصص؟',
        questionEn: 'Is the tool suitable for everyday, non-specialist use?',
        answerAr: 'نعم، صُممت الأداة لتكون بسيطة وسهلة الاستخدام لأي شخص دون الحاجة لخبرة تقنية.',
        answerEn: 'Yes, the tool is designed to be simple and easy for anyone to use without needing technical expertise.',
    },
    islamic: {
        questionAr: 'ما مصدر البيانات والحسابات الدينية في الأداة؟',
        questionEn: 'What is the source of the tool\'s religious data and calculations?',
        answerAr: 'تعرض الصفحة افتراضات الحساب أو التخطيط. راجع جهة إفتاء معتمدة لمعرفة الحكم الشرعي والنصاب المناسب لحالتك.',
        answerEn: 'See the assumptions on this page. Consult a qualified authority for religious rulings and applicable thresholds.',
    },
    'security-network': {
        questionAr: 'هل البيانات أو المفاتيح التي أدخلها آمنة؟',
        questionEn: 'Is the data or keys I enter kept secure?',
        answerAr: 'استخدم بيانات تجريبية عند الفحص وراجع شرح الخصوصية الخاص بالأداة قبل إدخال أي قيمة حساسة.',
        answerEn: 'Use disposable test data. Review the privacy details for this tool before entering sensitive information.',
    },
    engineering: {
        questionAr: 'هل الحسابات الهندسية معتمدة على معايير موثقة؟',
        questionEn: 'Are the engineering calculations based on documented standards?',
        answerAr: 'نعم، تعتمد الحسابات على معادلات ومعايير هندسية قياسية؛ راجع دائمًا مهندسًا مختصًا للاستخدامات الرسمية أو الإنشائية.',
        answerEn: 'Yes, calculations use standard engineering formulas and references; always consult a qualified engineer for official or structural applications.',
    },
});

function hasCloudEngine(tool) {
    return (tool.inputs ?? []).some((input) => (input.options ?? []).some((option) => option.value === 'cloud'));
}

// An override that already explains the optional cloud path should replace the
// generic "nothing leaves the device" answer, which would be false for those tools.
function overrideCoversPrivacy(overrideAr) {
    return overrideAr.some((item) => /رفع|خادم|سحاب|يُرسل|يرسل|نخزّن|uploaded|server|cloud|sent to|store/i.test(`${item.q} ${item.a}`));
}

function defaultPrivacyFaq(tool) {
    if (tool.id === 'seo-checker') return {
        questionAr: 'كيف يجري فحص عنوان الصفحة؟', questionEn: 'How is the page retrieved?',
        answerAr: 'يطلب المتصفح الرابط مباشرة، وعند تعذر القراءة يمكن لخادم أدواتي جلب الصفحة. استخدم روابط عامة فقط.',
        answerEn: 'The browser requests the page directly. If necessary the Adawaty server retrieves it. Only enter public URLs.',
    };
    if (tool.id === 'currency-converter') return {
        questionAr: 'هل يحتاج التحويل إلى الإنترنت؟', questionEn: 'Does conversion require internet access?',
        answerAr: 'تُجلب أسعار الصرف عبر الشبكة ثم يُحسب المبلغ داخل المتصفح.',
        answerEn: 'Exchange rates are fetched over the network. The browser calculates the amount locally.',
    };
    if (tool.id === 'password-breach-checker') return {
        questionAr: 'ما الذي يُرسل إلى خدمة الفحص؟', questionEn: 'What does the lookup service receive?',
        answerAr: 'يتلقى Pwned Passwords أول خمسة رموز من بصمة SHA-1. تتم مقارنة البصمة الكاملة في المتصفح وتبقى كلمة المرور على جهازك.',
        answerEn: 'Pwned Passwords receives the first five characters of a SHA-1 digest. The full comparison happens locally and the password stays on your device.',
    };
    const isFileTool = tool.inputs.some((input) => input.type === 'file');
    const nameAr = tool.title.ar;
    const nameEn = tool.title.en;
    if (hasCloudEngine(tool)) {
        return isFileTool
            ? {
                questionAr: 'هل يتم رفع ملفي إلى خادم خارجي؟',
                questionEn: 'Is my file uploaded to an external server?',
                answerAr: `افتراضيًا لا. تعمل أداة ${nameAr} على جهازك. إذا اخترت المحرك السحابي ووافقت في نافذة التأكيد، يُرسل المحتوى عبر خادم الموقع إلى Cloudflare Workers AI. لا نخزّن المحتوى ولا عنوان بروتوكول الإنترنت (IP)، وتذكر Cloudflare أنها لا تحتفظ بالمدخلات ولا تستخدمها في التدريب. لهذا الوضع حد مجاني يومي، وعند انتهائه تُكمل الأداة العمل على جهازك وتظهر رسالة بذلك.`,
                answerEn: `Not by default. ${nameEn} runs on your device. If you pick the cloud engine and confirm, the content is sent through the site's server to Cloudflare Workers AI. We don't store the content or your IP address, and Cloudflare says it neither keeps the inputs nor trains on them. This mode has a free daily allowance; when it runs out, the tool finishes the job on your device and the result says so.`,
            }
            : {
                questionAr: 'هل يتم إرسال بياناتي إلى خادم خارجي؟',
                questionEn: 'Is my data sent to an external server?',
                answerAr: `افتراضيًا لا. تعمل أداة ${nameAr} على جهازك. إذا اخترت الوضع السحابي ووافقت في نافذة التأكيد، تُرسل البيانات عبر خادم الموقع إلى Cloudflare Workers AI. لا نخزّن البيانات ولا عنوان بروتوكول الإنترنت (IP)، وتذكر Cloudflare أنها لا تحتفظ بالمدخلات ولا تستخدمها في التدريب.`,
                answerEn: `Not by default. ${nameEn} runs on your device. If you pick the cloud mode and confirm, the data is sent through the site's server to Cloudflare Workers AI. We don't store the data or your IP address, and Cloudflare says it neither keeps the inputs nor trains on them.`,
            };
    }
    return isFileTool
        ? {
            questionAr: 'هل يتم رفع ملفي إلى خادم خارجي؟',
            questionEn: 'Is my file uploaded to an external server?',
            answerAr: `لا، تعمل أداة ${nameAr} بالكامل داخل متصفحك؛ ملفك لا يغادر جهازك أبدًا ولا يُرسل لأي خادم.`,
            answerEn: `No, ${nameEn} runs entirely inside your browser; your file never leaves your device or gets sent to any server.`,
        }
        : {
            questionAr: 'هل يتم إرسال بياناتي إلى خادم خارجي؟',
            questionEn: 'Is my data sent to an external server?',
            answerAr: `لا، تعمل أداة ${nameAr} بالكامل داخل متصفحك، ولا تُرسل أي بيانات تدخلها إلى أي خادم.`,
            answerEn: `No, ${nameEn} runs entirely inside your browser, and nothing you enter is sent to any server.`,
        };
}

function buildFaqItems(tool) {
    const nameAr = tool.title.ar;
    const nameEn = tool.title.en;
    const overrideAr = SEO_OVERRIDES[tool.id]?.ar?.faq ?? [];
    const items = [
        {
            questionAr: `هل استخدام ${nameAr} مجاني بالكامل؟`,
            questionEn: `Is ${nameEn} completely free?`,
            answerAr: 'نعم، بدون أي رسوم مخفية أو حاجة لإنشاء حساب أو تثبيت أي برنامج.',
            answerEn: 'Yes, with no hidden fees, no account required, and nothing to install.',
        },
        ...(overrideCoversPrivacy(overrideAr) ? [] : [defaultPrivacyFaq(tool)]),
        {
            questionAr: `هل أحتاج إلى تثبيت برنامج لاستخدام ${nameAr}؟`,
            questionEn: `Do I need to install anything to use ${nameEn}?`,
            answerAr: 'لا، تعمل الأداة مباشرة من داخل متصفحك على الكمبيوتر أو الهاتف، بدون أي تثبيت.',
            answerEn: 'No, it runs directly in your browser on desktop or mobile, with nothing to install.',
        },
    ];

    // Real-query FAQ items written for the tools that already rank (scripts/seo-overrides.mjs).
    const overrideEn = SEO_OVERRIDES[tool.id]?.en?.faq ?? [];
    if (overrideAr.length !== overrideEn.length) {
        throw new Error(`SEO override FAQ lists for ${tool.id} must have the same length in both languages.`);
    }
    items.unshift(...overrideAr.map((item, index) => ({
        questionAr: item.q,
        answerAr: item.a,
        questionEn: overrideEn[index].q,
        answerEn: overrideEn[index].a,
    })));

    const categoryQuestion = CATEGORY_FAQ_QUESTION[tool.category];
    if (categoryQuestion) {
        items.push(categoryQuestion);
    }
    // Optional tool-specific questions (e.g. what a converter keeps and its limits).
    if (Array.isArray(tool.faq)) {
        items.push(...tool.faq);
    }

    return items;
}

function buildFaqSection(faqItems) {
    const itemsHtml = faqItems.map((item) => `
    <details class="faq-item">
      <summary><span data-copy="ar">${escapeHtml(item.questionAr)}</span><span data-copy="en">${escapeHtml(item.questionEn)}</span></summary>
      <p><span data-copy="ar">${escapeHtml(item.answerAr)}</span><span data-copy="en">${escapeHtml(item.answerEn)}</span></p>
    </details>`).join('');

    return `<section class="product-faq">
    <h2><span data-copy="ar">الأسئلة الشائعة</span><span data-copy="en">Frequently Asked Questions</span></h2>${itemsHtml}
  </section>`;
}

function buildFaqStructuredData(faqItems, lang) {
    const key = lang === 'ar' ? 'Ar' : 'En';
    return safeJson({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item[`question${key}`],
            acceptedAnswer: {
                '@type': 'Answer',
                text: item[`answer${key}`],
            },
        })),
    });
}

const SITE_NAME = Object.freeze({ ar: 'أدواتي', en: 'Adawaty' });
const OG_LOCALE = Object.freeze({ ar: 'ar_AR', en: 'en_US' });
const TOGGLE_LABEL = Object.freeze({ ar: 'English', en: 'العربية' });
const PRIMARY_NAV_LABEL = Object.freeze({ ar: 'التنقل الرئيسي', en: 'Main navigation' });
const OG_IMAGE_ALT = Object.freeze({ ar: 'أدواتي — أدوات مجانية أونلاين', en: 'Adawaty — free online tools' });

/** Title, description and heading for one tool in one language (SEO overrides win). */
function toolText(tool, lang) {
    const override = SEO_OVERRIDES[tool.id]?.[lang];
    const name = tool.title[lang];
    return {
        name,
        override,
        h1: override?.h1 ?? name,
        title: override?.title ?? (lang === 'ar' ? `${name} | ${SITE_NAME.ar}` : englishTitle(name)),
        description: override?.description ?? (lang === 'ar' ? tool.description.ar : englishDescription(tool.description.en)),
    };
}

function languageSpans(ar, en) {
    return `<span data-copy="ar">${ar}</span><span data-copy="en">${en}</span>`;
}

function buildAboutSection(tool) {
    const arText = SEO_OVERRIDES[tool.id]?.ar;
    const enText = SEO_OVERRIDES[tool.id]?.en;
    if (!arText || !enText) return '';
    const paragraphs = (texts) => texts.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n                ');
    // Optional extra sections (steps, use cases, limits): { heading, ordered?, items[] } and/or { heading, paragraphs[] }.
    const sections = (list = []) => list.map((section) => {
        const tag = section.ordered ? 'ol' : 'ul';
        const items = (section.items ?? []).map((item) => `<li>${escapeHtml(item)}</li>`).join('');
        return `
                <h3>${escapeHtml(section.heading)}</h3>
                ${section.paragraphs ? paragraphs(section.paragraphs) : ''}${items ? `<${tag}>${items}</${tag}>` : ''}`;
    }).join('');
    return `<section class="product-about">
            <h2>${languageSpans(escapeHtml(arText.introHeading), escapeHtml(enText.introHeading))}</h2>
            <div data-copy="ar">
                ${paragraphs(arText.intro)}${sections(arText.sections)}
            </div>
            <div data-copy="en">
                ${paragraphs(enText.intro)}${sections(enText.sections)}
            </div>
            ${arText.example ? `<button hidden type="button" class="button" data-try-example="${escapeHtml(JSON.stringify(arText.example))}">${languageSpans('جرّب المثال في الأداة', 'Try this example')}</button>` : ''}
        </section>`;
}

/**
 * Index policy (see docs/SEO-INDEX-POLICY.md): a tool page is indexable only when
 * it has hand-written copy (an entry in scripts/seo-overrides*.mjs) or is a
 * hand-authored interactive page, or already earned clicks (scripts/lib/index-policy.mjs).
 * Template-only pages stay online and linked,
 * but carry `noindex, follow` and are left out of sitemap.xml, so Google is not
 * asked to index hundreds of near-identical pages. Writing an override for a
 * tool makes it indexable again on the next generator run.
 */
function isIndexableTool(tool) {
    return Boolean(SEO_OVERRIDES[tool.id]) || Boolean(tool.interactive) || KEEP_INDEXED_WITHOUT_COPY.includes(tool.id);
}

/** Shared footer for generated pages: brand, year, and the site information pages. */
function siteFooter(links, lang) {
    const infoLinks = INFO_PAGES.map((page) => `<a href="${links}${page.slug}/">${languageSpans(escapeHtml(page.footer.ar), escapeHtml(page.footer.en))}</a>`).join('');
    return `<footer class="site-footer"><div class="footer-row shell"><p>Adawaty</p><nav class="footer-info-links" aria-label="${lang === 'ar' ? 'معلومات الموقع' : 'Site information'}">${infoLinks}</nav><p>© <span id="current-year"></span></p></div></footer>`;
}

const relatedById = buildRelatedTools(tools, isIndexableTool, getSubcategoryForTool);

function createToolPage(tool, lang) {
    const pagePath = `tools/${tool.id}/`;
    const text = toolText(tool, lang);
    const arText = toolText(tool, 'ar');
    const enText = toolText(tool, 'en');
    const canonical = pageUrl(pagePath, lang);
    const links = linkPrefix(pagePath);
    const assets = assetPrefix(pagePath, lang);
    const categoryLabel = categories[tool.category]?.[lang] ?? tool.category;
    const scannedPdfAlternative = tool.id === 'pdf-text-extractor'
        ? tools.find((candidate) => candidate.id === 'scanned-pdf-ocr')
        : null;
    const selectablePdfAlternative = tool.id === 'scanned-pdf-ocr'
        ? tools.find((candidate) => candidate.id === 'pdf-text-extractor')
        : null;
    const relatedTools = relatedById.get(tool.id);
    const toolNote = scannedPdfAlternative
        ? languageSpans(
            'لو تقدر تحدد النص في ملف PDF، استخدم الأداة دي. للملفات المصورة استخدم',
            'Use this tool for PDFs with selectable text. For image-only scans, use',
        ) + ` <a href="${links}tools/${scannedPdfAlternative.id}/" data-scanned-pdf-alternative>${languageSpans(
            'استخراج النص من PDF مصور (OCR)',
            'Scanned PDF OCR',
        )}</a>.`
        : languageSpans(escapeHtml(tool.note.ar), escapeHtml(tool.note.en ?? '')) + (selectablePdfAlternative
            ? ' ' + languageSpans(
                'لو تقدر تحدد النص في الملف، مش محتاج OCR. استخدم',
                'If you can select text in the PDF, skip OCR and use',
            ) + ` <a href="${links}tools/${selectablePdfAlternative.id}/" data-selectable-pdf-alternative>${languageSpans(
                'استخراج النص الموجود داخل PDF',
                'PDF Text Extractor',
            )}</a>.`
            : '');
    const structuredData = safeJson({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: text.h1,
        alternateName: tool.title[lang === 'ar' ? 'en' : 'ar'],
        description: text.description,
        url: canonical,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
        },
        isAccessibleForFree: true,
        inLanguage: lang,
    });
    const breadcrumbData = safeJson(breadcrumbJson([
        { name: SITE_NAME[lang], url: pageUrl('', lang) },
        { name: categoryLabel, url: pageUrl(`categories/${tool.category}/`, lang) },
        { name: text.h1, url: canonical },
    ]));
    const relatedData = relatedTools.length ? safeJson({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: lang === 'ar' ? 'أدوات ذات صلة' : 'Related tools',
        itemListElement: relatedTools.map((related, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: pageUrl(`tools/${related.id}/`, lang),
            name: related.title[lang],
        })),
    }) : '';
    const faqItems = buildFaqItems(tool);
    const faqSectionHtml = buildFaqSection(faqItems);
    const faqData = buildFaqStructuredData(faqItems, lang);
    const title = escapeHtml(text.title);
    const description = escapeHtml(text.description);

    return `<!doctype html>
${htmlOpenTag(lang)}
<head>
    <meta charset="UTF-8">
    ${bootstrapScript({ lang, pagePath })}
    <link rel="icon" href="${assets}favicon.svg" type="image/svg+xml"><link rel="shortcut icon" href="${assets}favicon.ico">
    <meta http-equiv="Cache-Control" content="no-cache">
    <meta name="referrer" content="strict-origin-when-cross-origin">
    <meta http-equiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=(), payment=(), usb=()">
    <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
    <link rel="preconnect" href="https://cdn.sheetjs.com" crossorigin>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#07111f">
    <meta name="description" content="${description}">
${isIndexableTool(tool) ? '' : '    <meta name="robots" content="noindex, follow">'}
    <title>${title}</title>
    <link rel="canonical" href="${canonical}">
    ${hreflangLinks(pagePath).join('\n    ')}
    <meta property="og:type" content="website">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${baseUrl}/og-image.svg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${OG_IMAGE_ALT[lang]}">
    <meta property="og:locale" content="${OG_LOCALE[lang]}">
    <meta property="og:locale:alternate" content="${OG_LOCALE[lang === 'ar' ? 'en' : 'ar']}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${baseUrl}/og-image.svg">
    <script type="application/ld+json">${structuredData}</script>
    <script type="application/ld+json">${breadcrumbData}</script>
    ${relatedData ? `<script type="application/ld+json">${relatedData}</script>` : ''}
    <script type="application/ld+json">${faqData}</script>
    <link rel="stylesheet" href="${assets}src/css/site.css?v=${cssVersion}">
    <script type="module" src="${assets}src/product/tool-page.js?v=${assetVersion}"></script>
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9572691438076734" crossorigin="anonymous"></script>
</head>
<body>
    <header class="site-header">
        <nav class="navigation shell" aria-label="${PRIMARY_NAV_LABEL[lang]}">
            <a class="brand" href="${links}">
                <span class="brand-mark">أ</span>
                <span class="brand-copy"><strong><span data-copy="ar">&#1571;&#1583;&#1608;&#1575;&#1578;&#1610;</span><span data-copy="en">Adawaty</span></strong><span><span data-copy="ar">Adawaty</span><span data-copy="en">Tools Platform</span></span></span>
            </a>
            <button class="button" id="tool-language-toggle" type="button">${TOGGLE_LABEL[lang]}</button>
        </nav>
    </header>
    <main class="product-page shell" data-tool-page="${escapeHtml(tool.id)}" data-tool-definition-file="${escapeHtml(toolDefinitionFileManifest[tool.id] ?? '')}">
        <a class="product-back" href="${links}all-tools/"><span aria-hidden="true">←</span><span data-copy="ar">كل الأدوات</span><span data-copy="en">All tools</span></a>
        <div class="product-grid">
            <section class="product-intro">
                <span class="product-icon" id="tool-icon" aria-hidden="true"></span>
                <h1 id="tool-title">${languageSpans(escapeHtml(arText.h1), escapeHtml(enText.h1))}</h1>
                <p class="product-description" id="tool-description">${languageSpans(escapeHtml(tool.description.ar), escapeHtml(tool.description.en))}</p>
                <p class="product-note" id="tool-note">${toolNote}</p>
            </section>
            <section class="product-calculator" aria-label="${escapeHtml(tool.title[lang])}">
                <form class="product-form" id="tool-form"></form>
                <div class="product-progress" id="tool-progress" role="status" aria-live="polite" hidden>
                    <div class="product-progress-bar"></div>
                    <span class="product-progress-label" id="tool-progress-label"></span>
                </div>
                <output class="product-result" id="tool-result" tabindex="-1" hidden>
                    <strong class="product-result-value" id="result-value"${tool.id === 'csv-to-json-converter' ? ' dir="ltr"' : ''}></strong>
                    <span class="product-result-label" id="result-label"></span>
                    <span class="product-result-details" id="result-details"></span>
                    <img class="product-result-preview" id="result-preview" alt="" hidden>
                    <a class="button button-primary product-download" id="result-download" hidden></a>
                </output>
            </section>
        </div>
        ${buildAboutSection(tool)}
        ${relatedTools.length ? `<section class="product-related">
            <h2><span data-copy="ar">أدوات ذات صلة</span><span data-copy="en">Related tools</span></h2>
            <div class="product-related-grid">
                ${relatedTools.map((related) => `<a class="product-related-card" href="${links}tools/${related.id}/">
                    <span class="product-related-icon" aria-hidden="true">${escapeHtml(related.icon ?? '')}</span>
                    <span class="product-related-title"><span data-copy="ar">${escapeHtml(related.title.ar)}</span><span data-copy="en">${escapeHtml(related.title.en)}</span></span>
                </a>`).join('\n                ')}
            </div>
        </section>` : ''}
        ${faqSectionHtml}
    </main>
    ${siteFooter(links, lang)}
</body>
</html>
`;
}

/**
 * Final HTML for a generated page in one language: each page carries only its own
 * language. The language button navigates to the other page (bootstrapScript),
 * so the Arabic page no longer needs a hidden English copy, which duplicated the
 * English page's text.
 */
function finishPage(html, lang) {
    return stripLanguageSpans(html, lang === 'en' ? 'ar' : 'en').replace(/^[ \t]+$/gm, '');
}

// ---------------------------------------------------------------------------
// Pages registry: one entry per page path, rendered once per language.
// ---------------------------------------------------------------------------

const pageRegistry = [
    { pagePath: '', priority: '1.0', frequency: 'weekly' },
    { pagePath: 'all-tools/', priority: '0.9', frequency: 'weekly' },
    ...Object.keys(categories).map((category) => ({ pagePath: `categories/${category}/`, priority: '0.8', frequency: 'weekly' })),
    ...tools.filter(isIndexableTool).map((tool) => ({ pagePath: `tools/${tool.id}/`, priority: '0.9', frequency: 'monthly' })),
    ...ROUNDUP_CONTENT.map((entry) => ({ pagePath: `best/${entry.slug}/`, priority: '0.85', frequency: 'monthly' })),
    ...INFO_PAGES.map((page) => ({ pagePath: `${page.slug}/`, priority: '0.3', frequency: 'yearly' })),
];

function createSitemap(fileDates) {
    const entries = pageRegistry.map((entry) => {
        const arUrl = pageUrl(entry.pagePath, 'ar');
        const enUrl = pageUrl(entry.pagePath, 'en');
        const alternates = [
            `        <xhtml:link rel="alternate" hreflang="ar" href="${arUrl}"/>`,
            `        <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>`,
            `        <xhtml:link rel="alternate" hreflang="x-default" href="${arUrl}"/>`,
        ].join('\n');
        return ['ar', 'en'].map((lang) => {
            const lastmod = fileDates.get(pageFile(entry.pagePath, lang));
            return `    <url>
        <loc>${pageUrl(entry.pagePath, lang)}</loc>${lastmod ? `\n        <lastmod>${lastmod}</lastmod>` : ''}
        <changefreq>${entry.frequency}</changefreq>
        <priority>${entry.priority}</priority>
${alternates}
    </url>`;
        }).join('\n');
    });

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

// ---------------------------------------------------------------------------
// Catalogue (all-tools and category) pages
// ---------------------------------------------------------------------------

function toolsInScope(category) {
    return category ? tools.filter((tool) => tool.category === category) : tools;
}

/** Up to three recognisable tools of a scope: roundup picks first, then catalogue order. */
function featuredTools(category) {
    const scoped = toolsInScope(category);
    const picked = [];
    for (const entry of ROUNDUP_CONTENT) {
        for (const id of entry.toolIds) {
            const tool = scoped.find((candidate) => candidate.id === id);
            if (tool && !picked.includes(tool)) picked.push(tool);
        }
    }
    for (const tool of scoped) if (!picked.includes(tool)) picked.push(tool);
    return picked.slice(0, 3);
}

function catalogueText(category, lang) {
    const count = toolsInScope(category).length;
    const [first, second, third] = featuredTools(category).map((tool) => tool.title[lang]);
    if (lang === 'ar') {
        const noun = count > 10 ? 'أداة' : 'أدوات';
        return category
            ? {
                title: `${categories[category].ar} | ${SITE_NAME.ar}`,
                h1: categories[category].ar,
                description: `تصفح ${count} ${noun} مجانية في ${categories[category].ar}، منها ${first} و${second} و${third}. بدون تسجيل حساب.`,
            }
            : {
                title: `كل الأدوات المجانية | ${SITE_NAME.ar}`,
                h1: 'كل الأدوات المجانية',
                description: `ابحث وتصفح جميع أدواتنا المجانية (${count} أداة) باللغة العربية والإنجليزية: PDF والصور والفيديو والصوت والنصوص والحسابات.`,
            };
    }
    return category
        ? {
            title: `${categories[category].en} – ${count} Free Online Tools | Adawaty`,
            h1: categories[category].en,
            description: fitDescription(`Browse ${count} free online tools in ${categories[category].en}, including ${first}, ${second} and ${third}. No sign-up needed.`),
        }
        : {
            title: `All ${count} Free Online Tools | Adawaty`,
            h1: 'All Free Online Tools',
            description: `Search and browse all ${count} free tools on Adawaty: PDF, image, video, audio, text, developer, finance and health tools. No sign-up needed.`,
        };
}

function createCataloguePage({ pagePath, lang, category = '' }) {
    const text = catalogueText(category, lang);
    const arText = catalogueText(category, 'ar');
    const enText = catalogueText(category, 'en');
    const canonical = pageUrl(pagePath, lang);
    const links = linkPrefix(pagePath);
    const assets = assetPrefix(pagePath, lang);
    const title = escapeHtml(text.title);
    const description = escapeHtml(text.description);
    const structuredData = safeJson({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: text.h1,
        description: text.description,
        url: canonical,
        isPartOf: {
            '@type': 'WebSite',
            name: 'Adawaty',
            url: pageUrl('', lang),
        },
        inLanguage: lang,
    });
    const breadcrumbData = safeJson(breadcrumbJson([
        { name: SITE_NAME[lang], url: pageUrl('', lang) },
        { name: text.h1, url: canonical },
    ]));
    const categoryRoundups = category ? ROUNDUP_CONTENT.filter((entry) => entry.category === category) : [];
    const roundupLinksHtml = categoryRoundups.length ? `<div class="catalogue-roundup-links">
            ${categoryRoundups.map((entry) => `<a href="${links}best/${entry.slug}/"><span data-copy="ar">${escapeHtml(entry.titleAr)}</span><span data-copy="en">${escapeHtml(entry.titleEn)}</span></a>`).join('\n            ')}
        </div>` : '';

    // Keep the interactive filters; these separate navigation links work even without JavaScript.
    const staticCategoryLinksHtml = category ? '' : `<section class="catalogue-static-links">
            <h2>${lang === 'ar' ? 'تصفح حسب الفئة' : 'Browse tools by category'}</h2>
            <ul>
                ${Object.entries(categories).map(([slug, label]) => `<li><a href="${links}categories/${slug}/">${escapeHtml(label[lang])}</a></li>`).join('\n                ')}
            </ul>
        </section>`;
    // A native disclosure gives visitors access to the complete tool list; it is
    // open in the raw HTML (including without JS) and collapsed once the
    // interactive catalogue successfully renders.
    const scopedTools = toolsInScope(category);
    const filterLabels = lang === 'ar'
        ? { all: 'كل الأدوات', processing: 'أدوات المعالجة', calculators: 'الحاسبات والمولدات' }
        : { all: 'All tools', processing: 'Processing tools', calculators: 'Calculators &amp; generators' };
    const filters = category ? '' : filterMarkup(tools, lang, '', filterLabels, escapeHtml);
    const subfilters = subfilterMarkup(category, lang, '', lang === 'ar' ? 'الكل' : 'All', escapeHtml);
    const searchLabel = lang === 'ar' ? 'ابحث بالاسم أو المهمة أو نوع الملف' : 'Search tools — name, type, or task';
    const staticToolLinksHtml = scopedTools.length ? `<details class="catalogue-static-links" data-catalogue-static-tools open>
            <summary><span data-copy="ar">قائمة روابط كل الأدوات${category ? ` في ${escapeHtml(categories[category]?.ar ?? category)}` : ''}</span><span data-copy="en">All tool links${category ? ` in ${escapeHtml(categories[category]?.en ?? category)}` : ''}</span></summary>
            <ul>
                ${scopedTools.map((tool) => `<li><a href="${links}tools/${tool.id}/"><span data-copy="ar">${escapeHtml(tool.title.ar)}</span><span data-copy="en">${escapeHtml(tool.title.en)}</span></a></li>`).join('\n                ')}
            </ul>
        </details>` : '';

    return `<!doctype html>
${htmlOpenTag(lang)}
<head>
    <meta charset="UTF-8">
    ${bootstrapScript({ lang, pagePath, catalogue: true })}
    <link rel="icon" href="${assets}favicon.svg" type="image/svg+xml"><link rel="shortcut icon" href="${assets}favicon.ico">
    <meta http-equiv="Cache-Control" content="no-cache">
    <meta name="referrer" content="strict-origin-when-cross-origin">
    <meta http-equiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=(), payment=(), usb=()">
    <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
    <link rel="preconnect" href="https://cdn.sheetjs.com" crossorigin>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#07111f">
    <meta name="description" content="${description}">
    <title>${title}</title>
    <link rel="canonical" href="${canonical}">
    ${hreflangLinks(pagePath).join('\n    ')}
    <meta property="og:type" content="website">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${baseUrl}/og-image.svg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${OG_IMAGE_ALT[lang]}">
    <meta property="og:locale" content="${OG_LOCALE[lang]}">
    <meta property="og:locale:alternate" content="${OG_LOCALE[lang === 'ar' ? 'en' : 'ar']}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${baseUrl}/og-image.svg">
    <script type="application/ld+json">${structuredData}</script>
    <script type="application/ld+json">${breadcrumbData}</script>
    <link rel="stylesheet" href="${assets}src/css/site.css?v=${cssVersion}">
    <script type="module" src="${assets}src/product/catalogue-page.js?v=${catalogueAssetVersion}"></script>
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9572691438076734" crossorigin="anonymous"></script>
</head>
<body>
    <header class="site-header">
        <nav class="navigation shell has-site-nav" aria-label="${PRIMARY_NAV_LABEL[lang]}">
            <a class="brand" href="${links}">
                <span class="brand-mark">أ</span>
                <span class="brand-copy"><strong><span data-copy="ar">&#1571;&#1583;&#1608;&#1575;&#1578;&#1610;</span><span data-copy="en">Adawaty</span></strong><span><span data-copy="ar">Adawaty</span><span data-copy="en">Tools Platform</span></span></span>
            </a>
            <div class="primary-nav site-nav-links">
                ${destinations.map(([key, suffix]) => `<a href="${links}${suffix}">${navLabels[lang][key]}</a>`).join('')}
            </div>
            <button class="button" id="catalogue-language-toggle" type="button">${TOGGLE_LABEL[lang]}</button>
        </nav>
    </header>
    <main class="catalogue-page shell" data-catalogue-page data-base-path="${links}" data-category="${category}">
        <header class="catalogue-header">
            <p class="eyebrow"><span data-copy="ar">دليل الأدوات</span><span data-copy="en">Tools directory</span></p>
            <h1>${languageSpans(escapeHtml(arText.h1), escapeHtml(enText.h1))}</h1>
            <p>${languageSpans(escapeHtml(arText.description), escapeHtml(enText.description))}</p>
            ${roundupLinksHtml}
        </header>
        <section class="catalogue-controls" aria-label="${lang === 'ar' ? 'البحث والتصفية' : 'Search and filters'}">
            <input id="catalogue-search" type="search" aria-label="${searchLabel}" placeholder="${searchLabel}" autocomplete="off">
            <div class="catalogue-filters" id="catalogue-filters" inert${filters ? '' : ' hidden'}>${filters}</div>
            <div class="catalogue-subfilters" id="catalogue-subfilters" inert${subfilters ? '' : ' hidden'}>${subfilters}</div>
            <p id="catalogue-count" aria-live="polite">${scopedTools.length} ${lang === 'ar' ? 'أداة متاحة' : 'tools available'}</p>
        </section>
        <div class="catalogue-grid" id="catalogue-grid"></div>
        <p class="catalogue-empty" id="catalogue-empty" hidden></p>
        <button class="catalogue-load-more" id="catalogue-load-more" type="button" hidden></button>
        ${staticCategoryLinksHtml ? `${staticCategoryLinksHtml}\n        ` : ''}${staticToolLinksHtml}
    </main>
    ${siteFooter(links, lang)}
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Roundup ("best …") pages
// ---------------------------------------------------------------------------

function createRoundupPage(entry, lang) {
    const pagePath = `best/${entry.slug}/`;
    const canonical = pageUrl(pagePath, lang);
    const links = linkPrefix(pagePath);
    const assets = assetPrefix(pagePath, lang);
    const titleText = lang === 'ar' ? entry.titleAr : entry.titleEn;
    const title = escapeHtml(lang === 'ar' ? `${entry.titleAr} | ${SITE_NAME.ar}` : `${entry.titleEn} | Adawaty`);
    const description = escapeHtml(lang === 'ar' ? entry.introAr[0] : fitDescription(entry.introEn[0]));
    const items = entry.toolIds
        .map((id) => tools.find((tool) => tool.id === id))
        .filter(Boolean);
    const categoryLabel = categories[entry.category]?.[lang] ?? entry.category;

    const structuredData = safeJson({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: titleText,
        description: lang === 'ar' ? entry.introAr[0] : entry.introEn[0],
        url: canonical,
        itemListElement: items.map((tool, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: pageUrl(`tools/${tool.id}/`, lang),
            name: tool.title[lang],
        })),
    });
    const breadcrumbData = safeJson(breadcrumbJson([
        { name: SITE_NAME[lang], url: pageUrl('', lang) },
        { name: categoryLabel, url: pageUrl(`categories/${entry.category}/`, lang) },
        { name: titleText, url: canonical },
    ]));

    return `<!doctype html>
${htmlOpenTag(lang)}
<head>
    <meta charset="UTF-8">
    ${bootstrapScript({ lang, pagePath })}
    <link rel="icon" href="${assets}favicon.svg" type="image/svg+xml"><link rel="shortcut icon" href="${assets}favicon.ico">
    <meta http-equiv="Cache-Control" content="no-cache">
    <meta name="referrer" content="strict-origin-when-cross-origin">
    <meta http-equiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=(), payment=(), usb=()">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#07111f">
    <meta name="description" content="${description}">
    <title>${title}</title>
    <link rel="canonical" href="${canonical}">
    ${hreflangLinks(pagePath).join('\n    ')}
    <meta property="og:type" content="website">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${baseUrl}/og-image.svg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${OG_IMAGE_ALT[lang]}">
    <meta property="og:locale" content="${OG_LOCALE[lang]}">
    <meta property="og:locale:alternate" content="${OG_LOCALE[lang === 'ar' ? 'en' : 'ar']}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${baseUrl}/og-image.svg">
    <script type="application/ld+json">${structuredData}</script>
    <script type="application/ld+json">${breadcrumbData}</script>
    <link rel="stylesheet" href="${assets}src/css/site.css?v=${cssVersion}">
    <script type="module" src="${assets}src/product/roundup-page.js?v=${roundupAssetVersion}"></script>
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9572691438076734" crossorigin="anonymous"></script>
</head>
<body>
    <header class="site-header">
        <nav class="navigation shell" aria-label="${PRIMARY_NAV_LABEL[lang]}">
            <a class="brand" href="${links}">
                <span class="brand-mark">أ</span>
                <span class="brand-copy"><strong><span data-copy="ar">أدواتي</span><span data-copy="en">Adawaty</span></strong><span><span data-copy="ar">Adawaty</span><span data-copy="en">Tools Platform</span></span></span>
            </a>
            <button class="button" id="roundup-language-toggle" type="button">${TOGGLE_LABEL[lang]}</button>
        </nav>
    </header>
    <main class="product-page shell">
        <a class="product-back" href="${links}all-tools/"><span aria-hidden="true">←</span><span data-copy="ar">كل الأدوات</span><span data-copy="en">All tools</span></a>
        <article class="roundup-page">
            <h1>${languageSpans(escapeHtml(entry.titleAr), escapeHtml(entry.titleEn))}</h1>
            <div data-copy="ar">${entry.introAr.map((paragraph) => `<p class="roundup-intro">${escapeHtml(paragraph)}</p>`).join('\n            ')}</div>
            <div data-copy="en">${entry.introEn.map((paragraph) => `<p class="roundup-intro">${escapeHtml(paragraph)}</p>`).join('\n            ')}</div>
            <section class="product-related">
                <h2><span data-copy="ar">الأدوات</span><span data-copy="en">Tools</span></h2>
                <div class="product-related-grid">
                    ${items.map((tool) => `<a class="product-related-card" href="${links}tools/${tool.id}/">
                        <span class="product-related-icon" aria-hidden="true">${escapeHtml(tool.icon ?? '')}</span>
                        <span class="product-related-title"><span data-copy="ar">${escapeHtml(tool.title.ar)}</span><span data-copy="en">${escapeHtml(tool.title.en)}</span></span>
                    </a>`).join('\n                    ')}
                </div>
            </section>
        </article>
    </main>
    ${siteFooter(links, lang)}
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Writing the pages
// ---------------------------------------------------------------------------

/** About, privacy, terms and contact pages (content in scripts/lib/info-pages.mjs). */
function createInfoPage(page, lang) {
    const pagePath = `${page.slug}/`;
    const canonical = pageUrl(pagePath, lang);
    const links = linkPrefix(pagePath);
    const assets = assetPrefix(pagePath, lang);
    const text = page[lang];
    const title = escapeHtml(text.title);
    const description = escapeHtml(text.description);
    const structuredData = safeJson({
        '@context': 'https://schema.org',
        '@type': page.slug === 'about' ? 'AboutPage' : page.slug === 'contact' ? 'ContactPage' : 'WebPage',
        name: text.h1,
        description: text.description,
        url: canonical,
        inLanguage: lang,
        isPartOf: { '@type': 'WebSite', name: SITE_NAME[lang], url: pageUrl('', lang) },
    });
    const breadcrumbData = safeJson(breadcrumbJson([
        { name: SITE_NAME[lang], url: pageUrl('', lang) },
        { name: text.h1, url: canonical },
    ]));

    return `<!doctype html>
${htmlOpenTag(lang)}
<head>
    <meta charset="UTF-8">
    ${bootstrapScript({ lang, pagePath })}
    <link rel="icon" href="${assets}favicon.svg" type="image/svg+xml"><link rel="shortcut icon" href="${assets}favicon.ico">
    <meta name="referrer" content="strict-origin-when-cross-origin">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#07111f">
    <meta name="description" content="${description}">
    <title>${title}</title>
    <link rel="canonical" href="${canonical}">
    ${hreflangLinks(pagePath).join('\n    ')}
    <meta property="og:type" content="website">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${baseUrl}/og-image.svg">
    <meta property="og:locale" content="${OG_LOCALE[lang]}">
    <meta name="twitter:card" content="summary">
    <script type="application/ld+json">${structuredData}</script>
    <script type="application/ld+json">${breadcrumbData}</script>
    <link rel="stylesheet" href="${assets}src/css/site.css?v=${cssVersion}">
    <script type="module" src="${assets}src/product/roundup-page.js?v=${roundupAssetVersion}"></script>
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9572691438076734" crossorigin="anonymous"></script>
</head>
<body>
    <header class="site-header">
        <nav class="navigation shell" aria-label="${PRIMARY_NAV_LABEL[lang]}">
            <a class="brand" href="${links}">
                <span class="brand-mark">أ</span>
                <span class="brand-copy"><strong>${lang === 'ar' ? 'أدواتي' : 'Adawaty'}</strong><span>${lang === 'ar' ? 'Adawaty' : 'Tools Platform'}</span></span>
            </a>
            <button class="button" id="roundup-language-toggle" type="button">${TOGGLE_LABEL[lang]}</button>
        </nav>
    </header>
    <main class="product-page shell">
        <a class="product-back" href="${links}all-tools/"><span aria-hidden="true">←</span>${lang === 'ar' ? 'كل الأدوات' : 'All tools'}</a>
        <article class="roundup-page info-page">
            <h1>${escapeHtml(text.h1)}</h1>
            ${text.body.trim()}
        </article>
    </main>
    ${siteFooter(links, lang)}
</body>
</html>
`;
}

/**
 * Hand-authored pages keep their own footer markup; this adds the links to the
 * site information pages (idempotent: a footer that already has them is left alone).
 */
function withInfoFooterLinks(html, links) {
    if (html.includes('footer-info-links')) return html;
    const infoLinks = INFO_PAGES.map((page) => `<a href="${links}${page.slug}/">${languageSpans(escapeHtml(page.footer.ar), escapeHtml(page.footer.en))}</a>`).join('');
    const simple = '<footer class="site-footer"><div class="footer-row shell"><p>Adawaty</p><p>© <span id="current-year"></span></p></div></footer>';
    if (html.includes(simple)) {
        return html.replace(simple, `<footer class="site-footer"><div class="footer-row shell"><p>Adawaty</p><nav class="footer-info-links">${infoLinks}</nav><p>© <span id="current-year"></span></p></div></footer>`);
    }
    // Home page: a third column in the footer link grid.
    return html.replace(
        /(<div class="footer-links">[\s\S]*?)(\n\s*<\/div>\n\s*<\/div>\n\s*<div class="footer-bottom)/,
        `$1\n                <div class="footer-info-links"><strong><span data-copy="ar">عن الموقع</span><span data-copy="en">About the site</span></strong>${infoLinks}</div>$2`,
    );
}

async function writePage(pagePath, lang, html) {
    const target = path.join(projectRoot, pageFile(pagePath, lang));
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, finishPage(html, lang), 'utf8');
}

// Rebuild the English tree from scratch so removed tools never leave stale pages behind.
await rm(path.join(projectRoot, 'en'), { recursive: true, force: true });

for (const retiredToolId of retiredToolIds) {
    await rm(path.join(projectRoot, 'tools', retiredToolId), {
        recursive: true,
        force: true,
    });
}

for (const lang of ['ar', 'en']) {
    for (const tool of tools) {
        // Hand-authored interactive tool pages are localised at the end of this script.
        if (tool.interactive) continue;
        // eslint-disable-next-line no-await-in-loop -- sequential writes keep failures attributable to one page
        await writePage(`tools/${tool.id}/`, lang, createToolPage(tool, lang));
    }

    // eslint-disable-next-line no-await-in-loop
    await writePage('all-tools/', lang, createCataloguePage({ pagePath: 'all-tools/', lang }));

    for (const category of Object.keys(categories)) {
        // eslint-disable-next-line no-await-in-loop
        await writePage(`categories/${category}/`, lang, createCataloguePage({
            pagePath: `categories/${category}/`,
            lang,
            category,
        }));
    }

    for (const entry of ROUNDUP_CONTENT) {
        // eslint-disable-next-line no-await-in-loop
        await writePage(`best/${entry.slug}/`, lang, createRoundupPage(entry, lang));
    }

    for (const page of INFO_PAGES) {
        // eslint-disable-next-line no-await-in-loop
        await writePage(`${page.slug}/`, lang, createInfoPage(page, lang));
    }
}

await writeFile(
    path.join(projectRoot, 'src', 'data', 'tool-index.json'),
    JSON.stringify(
        Object.fromEntries(tools.map((tool) => [
            tool.id,
            { ar: tool.title.ar, en: tool.title.en, icon: tool.icon, category: tool.category },
        ])),
    ),
    'utf8',
);

// index.html and src/pages/home.js are hand-authored, static files
// (not generated by this script), but their own cache-busting version
// strings suffered from the exact same "must remember to bump this by
// hand" problem the rest of this script's versioning did -- fixed the
// same way, with a real content hash rather than a manually-maintained
// string.
{
    const usageTrackingVersion = await hashFiles([
        path.join(projectRoot, 'src/product/usage-tracking.js'),
    ]);

    let homeJsContent = await readFile(path.join(projectRoot, 'src/pages/home.js'), 'utf8');
    homeJsContent = homeJsContent.replace(
        /usage-tracking\.js\?v=[a-z0-9]+/,
        `usage-tracking.js?v=${usageTrackingVersion}`,
    );
    await writeFile(path.join(projectRoot, 'src/pages/home.js'), homeJsContent, 'utf8');

    // Hashed AFTER the replace above and from the in-memory string that
    // was actually written to disk (not re-read from disk, and not
    // hashed before the replace) -- hashing the pre-replace content
    // here would make each run's hash depend on the *previous* run's
    // already-substituted version string, producing a different hash
    // every single run even with zero real logic changes (confirmed
    // this exact failure mode directly: two back-to-back runs with no
    // source changes produced different hashes before this fix).
    const homeAssetVersion = createHash('sha256').update(homeJsContent).digest('hex').slice(0, 10);

    let indexHtmlContent = await readFile(path.join(projectRoot, 'index.html'), 'utf8');
    indexHtmlContent = indexHtmlContent.replace(
        /home\.js\?v=[a-z0-9]+/,
        `home.js?v=${homeAssetVersion}`,
    );
    indexHtmlContent = indexHtmlContent.replace(
        /(data-catalog-count>)\d+(?=<)/g,
        (_, marker) => marker + tools.length,
    );
    await writeFile(path.join(projectRoot, 'index.html'), indexHtmlContent, 'utf8');
}

// site.css version marker on the homepage and every hand-authored
// interactive tool page -- these pages aren't produced by the
// templates above, so they need the same fix applied separately.
// Also collapses each page's separate main.css + product.css <link>
// tags into the single merged site.css reference (all of these pages
// were already loading both files together, so this is a pure win: no
// tradeoff like the general category/tool template pages have).
{
    const interactiveToolPages = [
        'index.html',
        'tools/background-remover/index.html',
        'tools/text-summarizer/index.html',
        'tools/photo-editor/index.html',
        'tools/website-builder/index.html',
        'tools/mic-test/index.html',
        'tools/grammar-checker/index.html',
        'tools/replace-background/index.html',
    ];
    for (const relativePath of interactiveToolPages) {
        const fullPath = path.join(projectRoot, relativePath);
        // eslint-disable-next-line no-await-in-loop -- a handful of small file rewrites, sequential keeps failures attributable to one exact file
        let pageContent = await readFile(fullPath, 'utf8');
        pageContent = pageContent.replace(
            /<link rel="stylesheet" href="([^"]*)main\.css(?:\?v=[a-z0-9]+)?">\s*<link rel="stylesheet" href="[^"]*product\.css(?:\?v=[a-z0-9]+)?">/,
            `<link rel="stylesheet" href="$1site.css?v=${cssVersion}">`,
        );
        // Existing pages already use the merged bundle, so refresh its key too.
        pageContent = pageContent.replace(/src\/css\/site\.css(?:\?v=[a-z0-9]+)?/g, `src/css/site.css?v=${cssVersion}`);
        pageContent = withInfoFooterLinks(pageContent, linkPrefix(path.dirname(relativePath) === '.' ? '' : `${path.dirname(relativePath)}/`));
        // eslint-disable-next-line no-await-in-loop
        await writeFile(fullPath, pageContent, 'utf8');
    }

    const notFoundPath = path.join(projectRoot, '404.html');
    let notFound = await readFile(notFoundPath, 'utf8');
    notFound = notFound.replace(/\/src\/css\/site\.css(?:\?v=[a-z0-9]+)?/, `/src/css/site.css?v=${cssVersion}`);
    await writeFile(notFoundPath, notFound, 'utf8');
}

// ---------------------------------------------------------------------------
// Hand-authored pages (home page + the interactive tool pages): the Arabic file
// is updated in place, the English file under en/ is derived from it. This runs
// after every other edit of those files so the English copy is always current.
// ---------------------------------------------------------------------------
{
    const HOME_TEXT = Object.freeze({
        ar: {
            title: 'أدواتي | أدوات مجانية للصور وPDF والفيديو والنصوص',
            description: `أدواتي: ${tools.length} أداة مجانية للصور وPDF والفيديو والصوت والنصوص والحسابات، بالعربية والإنجليزية.`,
        },
        en: {
            title: `Adawaty | ${tools.length} Free Online Tools for PDF, Images, Video`,
            description: 'Free online tools for PDF, images, video, audio and text: compress images, merge and edit PDFs, split and trim video, and more. No sign-up needed.',
        },
    });

    const handPages = [
        { pagePath: '', file: 'index.html', analytics: true },
        ...tools.filter((tool) => tool.interactive).map((tool) => ({
            pagePath: `tools/${tool.id}/`,
            file: `tools/${tool.id}/index.html`,
            analytics: false,
            tool,
        })),
    ];

    for (const page of handPages) {
        const sourcePath = path.join(projectRoot, page.file);
        // eslint-disable-next-line no-await-in-loop -- a handful of files, sequential keeps failures attributable
        const source = await readFile(sourcePath, 'utf8');
        for (const lang of ['ar', 'en']) {
            const textFor = page.tool
                ? {
                    title: lang === 'ar' ? `${page.tool.title.ar} | ${SITE_NAME.ar}` : englishTitle(page.tool.title.en),
                    description: lang === 'ar' ? page.tool.description.ar : englishDescription(page.tool.description.en),
                }
                : HOME_TEXT[lang];
            const localized = localizeHandPage(source, {
                lang,
                pagePath: page.pagePath,
                title: textFor.title,
                description: textFor.description,
                ogLocale: OG_LOCALE[lang],
                analytics: page.analytics,
                software: page.tool ? { name: page.tool.title } : null,
                breadcrumbs: page.tool
                    ? [
                        { name: SITE_NAME, pagePath: '' },
                        { name: categories[page.tool.category], pagePath: `categories/${page.tool.category}/` },
                        { name: page.tool.title, pagePath: page.pagePath },
                    ]
                    : null,
            });
            const target = path.join(projectRoot, pageFile(page.pagePath, lang));
            // eslint-disable-next-line no-await-in-loop
            await mkdir(path.dirname(target), { recursive: true });
            // eslint-disable-next-line no-await-in-loop
            await writeFile(target, localized, 'utf8');
        }
    }
}

await writeFile(
    path.join(projectRoot, 'sitemap.xml'),
    createSitemap(readGitFileDates(projectRoot)),
    'utf8',
);

process.stdout.write(
    `Generated ${tools.length} tool pages, ${Object.keys(categories).length} category pages and ${ROUNDUP_CONTENT.length} roundup pages in Arabic and English (${pageRegistry.length * 2} URLs in sitemap.xml).\n`,
);
