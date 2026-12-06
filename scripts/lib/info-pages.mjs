/**
 * Site information pages (about, privacy, terms, contact), one entry per page.
 * Arabic and English are written separately, not translated line by line.
 * Every statement here describes how the site actually works (see worker-entry.js,
 * worker/ai-routes.js, src/product/usage-tracking.js and scripts/lib/site-i18n.mjs).
 * Update the text when that behaviour changes.
 */

export const CONTACT_EMAIL = 'abdelazizmaysara4@gmail.com';
export const REPO_URL = 'https://github.com/abdelaziz-maysara-hm/adawaty';
export const INFO_UPDATED = { ar: '6 ديسمبر 2026', en: '6 December 2026' };

export const INFO_PAGES = [
    {
        slug: 'about',
        footer: { ar: 'عن أدواتي', en: 'About' },
        ar: {
            title: 'عن أدواتي | من نحن وكيف تعمل الأدوات',
            description: 'أدواتي موقع مستقل يقدّم أدوات مجانية بالعربية والإنجليزية للصور وPDF والفيديو والنصوص والحسابات، ومعظمها يعمل داخل متصفحك دون رفع ملفاتك.',
            h1: 'عن أدواتي',
            body: `
<p>أدواتي مشروع مستقل يجمع أدوات يومية مجانية في مكان واحد: ضغط الصور وتغيير مقاسها، ودمج ملفات PDF وتقسيمها، وقص الفيديو والصوت، وأدوات النصوص والمطورين، وحاسبات مالية وصحية وهندسية. الواجهة بالعربية والإنجليزية، ولكل أداة صفحة بكل لغة.</p>
<h2>كيف تعمل الأدوات</h2>
<ul>
<li><strong>داخل المتصفح أولًا:</strong> أغلب الأدوات تعالج الملف على جهازك باستخدام JavaScript وWebAssembly، فلا يُرفع الملف إلى أي خادم.</li>
<li><strong>خدمات سحابية اختيارية:</strong> بعض الأدوات، مثل التلخيص والتدقيق اللغوي العربي والتعرف على النص وتحويل الكلام إلى نص، فيها وضع سحابي لا يعمل إلا إذا اخترته ووافقت عليه. يمر الطلب عبر خادم الموقع إلى Cloudflare Workers AI، وله رصيد مجاني يومي، وعند انتهائه تكمل الأداة على جهازك.</li>
<li><strong>أدوات تحتاج الإنترنت بطبيعتها:</strong> محوّل العملات يجلب أسعار الصرف من خادم الموقع، وفاحص السيو يجلب الصفحة التي تكتب رابطها.</li>
</ul>
<h2>مجاني بالكامل</h2>
<p>لا يوجد حساب ولا اشتراك ولا نسخة مدفوعة. يعرض الموقع إعلانات Google لتغطية تكاليف الاستضافة.</p>
<h2>الجودة والتصحيح</h2>
<p>نختبر الأدوات بملفات حقيقية ونسجل النتائج في المستودع العام للمشروع. إذا وجدت أداة لا تعمل كما ينبغي، أو نتيجة غير صحيحة، فأرسل لنا من صفحة <a href="../contact/">تواصل معنا</a> وسنراجعها.</p>
<p>الكود مفتوح على <a href="${REPO_URL}" rel="noopener">GitHub</a>.</p>`,
        },
        en: {
            title: 'About Adawaty | Who We Are and How the Tools Work',
            description: 'Adawaty is an independent site of free tools for images, PDF, video, text and calculations, in English and Arabic. Most tools run in your browser.',
            h1: 'About Adawaty',
            body: `
<p>Adawaty is an independent project that puts everyday tools in one place: compressing and resizing images, merging and splitting PDFs, trimming video and audio, text and developer utilities, and calculators for money, health and building work. Every tool has an English page and an Arabic page.</p>
<h2>How the tools work</h2>
<ul>
<li><strong>In your browser by default.</strong> Most tools process files on your own device with JavaScript and WebAssembly, so the file is never uploaded.</li>
<li><strong>Optional cloud modes.</strong> A few tools (the summarizer, the Arabic grammar checker, OCR and speech to text) offer a cloud mode that only runs if you pick it and confirm. The request goes through our server to Cloudflare Workers AI. It has a free daily allowance, and when that runs out the tool falls back to your device.</li>
<li><strong>Tools that need the network anyway.</strong> The currency converter gets exchange rates from our server, and the SEO checker fetches the page whose URL you enter.</li>
</ul>
<h2>Free, with no account</h2>
<p>There is no sign-up, subscription or paid tier. The site shows Google ads to pay for hosting.</p>
<h2>Quality and fixes</h2>
<p>We test the tools with real files and keep the results in the project's public repository. If a tool misbehaves or gives a wrong result, tell us through the <a href="../contact/">contact page</a> and we will look at it.</p>
<p>The code is public on <a href="${REPO_URL}" rel="noopener">GitHub</a>.</p>`,
        },
    },
    {
        slug: 'privacy',
        footer: { ar: 'سياسة الخصوصية', en: 'Privacy policy' },
        ar: {
            title: 'سياسة الخصوصية | أدواتي',
            description: 'كيف يتعامل موقع أدواتي مع بياناتك: معالجة الملفات داخل المتصفح، والوضع السحابي الاختياري، وGoogle Analytics، وإعلانات Google AdSense وملفات تعريف الارتباط.',
            h1: 'سياسة الخصوصية',
            body: `
<p>آخر تحديث: ${INFO_UPDATED.ar}</p>
<p>توضح هذه الصفحة ما يحدث لبياناتك عند استخدام موقع أدواتي (adawaty.tools).</p>
<h2>1. ملفاتك ونصوصك</h2>
<p>أغلب الأدوات تعالج الملفات والنصوص داخل متصفحك فقط، ولا تُرسل إلى خوادمنا. الاستثناءات التالية لا تحدث إلا بطلب منك:</p>
<ul>
<li><strong>الوضع السحابي:</strong> عند اختياره والموافقة عليه في أدوات مثل التلخيص والتدقيق اللغوي والتعرف على النص وتحويل الكلام إلى نص، يُرسل المحتوى عبر خادم الموقع إلى Cloudflare Workers AI لمعالجته ثم تعود النتيجة إليك. لا نخزّن المحتوى. لتطبيق الرصيد اليومي المجاني نحتفظ بعدّاد مرتبط ببصمة غير قابلة للعكس (SHA-256) لعنوان شبكتك وتاريخ اليوم، ولا نحتفظ بالعنوان نفسه.</li>
<li><strong>محوّل العملات:</strong> يطلب أسعار الصرف من خادم الموقع، ولا يُرسل أي مبلغ تكتبه.</li>
<li><strong>فاحص السيو:</strong> يجلب خادم الموقع الصفحة التي تكتب رابطها ليحللها.</li>
</ul>
<h2>2. التخزين المحلي</h2>
<p>نحفظ في متصفحك (localStorage) لغة الواجهة وقائمة آخر الأدوات التي استخدمتها. هذه البيانات تبقى على جهازك ويمكنك حذفها من إعدادات المتصفح.</p>
<h2>3. الإحصاءات</h2>
<p>نستخدم Google Analytics لمعرفة عدد الزيارات والصفحات الأكثر استخدامًا. تجمع Google بيانات مثل نوع الجهاز والمتصفح والدولة التقريبية وتستخدم ملفات تعريف الارتباط لذلك. راجع <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">كيف تستخدم Google المعلومات من المواقع التي تستخدم خدماتها</a>.</p>
<h2>4. الإعلانات وملفات تعريف الارتباط</h2>
<ul>
<li>يعرض الموقع إعلانات عبر Google AdSense.</li>
<li>تستخدم جهات خارجية، منها Google، ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع أو لمواقع أخرى.</li>
<li>تتيح ملفات تعريف الارتباط الإعلانية لـGoogle وشركائها عرض إعلانات لك بناءً على زياراتك لهذا الموقع و/أو مواقع أخرى على الإنترنت.</li>
<li>يمكنك إيقاف الإعلانات المخصصة من <a href="https://adssettings.google.com/" rel="noopener">إعدادات الإعلانات في Google</a>، أو إيقاف ملفات تعريف الارتباط لدى جهات خارجية أخرى من <a href="https://www.aboutads.info/choices/" rel="noopener">aboutads.info</a>.</li>
<li>في بعض الدول، مثل دول الاتحاد الأوروبي والمملكة المتحدة، قد تظهر لك رسالة موافقة قبل الإعلانات المخصصة.</li>
</ul>
<h2>5. الاستضافة</h2>
<p>يُستضاف الموقع على Cloudflare، التي تسجل بيانات تقنية قياسية مثل عنوان IP ووقت الطلب لأغراض التشغيل والحماية من الهجمات.</p>
<h2>6. ما لا نفعله</h2>
<p>لا نطلب إنشاء حساب، ولا نبيع بياناتك أو نؤجرها لأي جهة، ولا نجمع عن قصد بيانات الأطفال.</p>
<h2>7. التعديلات والتواصل</h2>
<p>إذا تغيّر شيء مما سبق سنحدّث هذه الصفحة وتاريخها. لأي سؤال راسلنا على <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>`,
        },
        en: {
            title: 'Privacy Policy | Adawaty',
            description: 'What happens to your data on Adawaty: in-browser file processing, the optional cloud mode, Google Analytics, Google AdSense ads and cookies.',
            h1: 'Privacy policy',
            body: `
<p>Last updated: ${INFO_UPDATED.en}</p>
<p>This page explains what happens to your data when you use Adawaty (adawaty.tools).</p>
<h2>1. Your files and text</h2>
<p>Most tools work on your files and text inside your browser and never send them to our servers. The exceptions below only happen when you ask for them:</p>
<ul>
<li><strong>Cloud mode.</strong> If you choose it and confirm (in tools such as the summarizer, grammar checker, OCR and speech to text), the content is sent through our server to Cloudflare Workers AI and the result comes back to you. We don't store the content. To enforce the free daily allowance we keep a counter keyed by a one-way SHA-256 hash of your network address and the date; the address itself is not kept.</li>
<li><strong>Currency converter.</strong> It asks our server for exchange rates. The amounts you type are not sent.</li>
<li><strong>SEO checker.</strong> Our server fetches the page whose URL you enter so it can be analysed.</li>
</ul>
<h2>2. Local storage</h2>
<p>We save your interface language and your recently used tools in your browser's localStorage. That data stays on your device, and you can clear it in your browser settings.</p>
<h2>3. Analytics</h2>
<p>We use Google Analytics to count visits and see which pages are used most. Google collects details such as device, browser and approximate country, and uses cookies to do so. See <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses information from sites that use its services</a>.</p>
<h2>4. Advertising and cookies</h2>
<ul>
<li>The site shows ads through Google AdSense.</li>
<li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.</li>
<li>Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.</li>
<li>You can opt out of personalised advertising in <a href="https://adssettings.google.com/" rel="noopener">Google Ads Settings</a>, or opt out of other vendors' cookies at <a href="https://www.aboutads.info/choices/" rel="noopener">aboutads.info</a>.</li>
<li>In some regions, such as the EU and the UK, you may be asked for consent before personalised ads are shown.</li>
</ul>
<h2>5. Hosting</h2>
<p>The site is hosted on Cloudflare, which logs standard technical data such as IP address and request time to run the service and protect it from attacks.</p>
<h2>6. What we don't do</h2>
<p>We don't ask you to create an account, we don't sell or rent your data to anyone, and we don't knowingly collect data from children.</p>
<h2>7. Changes and contact</h2>
<p>If any of this changes, we will update this page and its date. Questions: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>`,
        },
    },
    {
        slug: 'terms',
        footer: { ar: 'شروط الاستخدام', en: 'Terms of use' },
        ar: {
            title: 'شروط الاستخدام | أدواتي',
            description: 'شروط استخدام موقع أدواتي: الأدوات مجانية، ونتائج الحاسبات للاسترشاد، وأنت مسؤول عن ملفاتك وعن حقوق المحتوى الذي تعالجه.',
            h1: 'شروط الاستخدام',
            body: `
<p>آخر تحديث: ${INFO_UPDATED.ar}</p>
<p>باستخدامك موقع أدواتي فأنت توافق على هذه الشروط.</p>
<h2>1. الخدمة مجانية</h2>
<p>كل الأدوات متاحة مجانًا ودون تسجيل. قد نضيف أدوات أو نعدّلها أو نوقف بعضها دون إشعار مسبق.</p>
<h2>2. النتائج للاسترشاد</h2>
<p>نتائج الحاسبات المالية والصحية والهندسية والدينية تقديرية وتعتمد على ما تُدخله. لا تعتمد عليها وحدها في قرار مالي أو طبي أو قانوني أو في تنفيذ أعمال بناء، وارجع إلى مختص عند الحاجة.</p>
<h2>3. ملفاتك ومسؤوليتك</h2>
<ul>
<li>احتفظ بنسخة من ملفاتك الأصلية قبل تعديلها؛ الأداة تُنشئ ملفًا جديدًا ولا يمكننا استرجاع ما يحدث على جهازك.</li>
<li>لا تستخدم الأدوات لمعالجة محتوى لا تملك حق استخدامه، أو لكسر حماية ملفات لا تخصك، أو لأي غرض مخالف للقانون.</li>
</ul>
<h2>4. الوضع السحابي</h2>
<p>الوضع السحابي اختياري وله رصيد يومي محدود. لا ترسل من خلاله بيانات سرية أو شخصية حساسة. قد يتوقف مؤقتًا إذا انتهى الرصيد، وتكمل الأداة حينها على جهازك.</p>
<h2>5. الإعلانات والروابط الخارجية</h2>
<p>يعرض الموقع إعلانات Google، وقد يحتوي على روابط لمواقع أخرى. لا نتحكم في محتوى الإعلانات أو تلك المواقع. التفاصيل في <a href="../privacy/">سياسة الخصوصية</a>.</p>
<h2>6. بدون ضمان</h2>
<p>نبذل جهدنا لتعمل الأدوات بشكل صحيح، لكنها تُقدَّم كما هي دون ضمان، ولا نتحمل مسؤولية أي ضرر ينتج عن استخدامها.</p>
<h2>7. التواصل</h2>
<p>لأي استفسار عن هذه الشروط راسلنا على <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>`,
        },
        en: {
            title: 'Terms of Use | Adawaty',
            description: 'The terms for using Adawaty: the tools are free, calculator results are guidance only, and you are responsible for your files and the rights to them.',
            h1: 'Terms of use',
            body: `
<p>Last updated: ${INFO_UPDATED.en}</p>
<p>By using Adawaty you agree to these terms.</p>
<h2>1. A free service</h2>
<p>All tools are free to use without an account. We may add, change or remove tools without notice.</p>
<h2>2. Results are guidance</h2>
<p>Financial, health, construction and religious calculators give estimates based on what you enter. Don't rely on them alone for a financial, medical or legal decision or for building work; check with a qualified person when it matters.</p>
<h2>3. Your files, your responsibility</h2>
<ul>
<li>Keep a copy of your original files. Tools create a new file, and we can't recover anything that happens on your device.</li>
<li>Don't use the tools on content you have no right to use, to remove protection from files that aren't yours, or for anything unlawful.</li>
</ul>
<h2>4. Cloud mode</h2>
<p>Cloud mode is optional and has a limited daily allowance. Don't send confidential or sensitive personal data through it. It may pause when the allowance runs out, and the tool then continues on your device.</p>
<h2>5. Ads and external links</h2>
<p>The site shows Google ads and may link to other websites. We don't control the ads or those sites. See the <a href="../privacy/">privacy policy</a> for details.</p>
<h2>6. No warranty</h2>
<p>We work to keep the tools correct, but they are provided as is, without warranty, and we are not liable for damage resulting from their use.</p>
<h2>7. Contact</h2>
<p>Questions about these terms: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>`,
        },
    },
    {
        slug: 'contact',
        footer: { ar: 'تواصل معنا', en: 'Contact' },
        ar: {
            title: 'تواصل معنا | أدواتي',
            description: 'راسل فريق أدواتي للإبلاغ عن أداة لا تعمل، أو اقتراح أداة جديدة، أو أي سؤال عن الخصوصية والإعلانات.',
            h1: 'تواصل معنا',
            body: `
<p>يسعدنا أن نسمع منك. أسرع طريقة هي البريد الإلكتروني:</p>
<p><a class="button button-primary" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>
<h2>عند الإبلاغ عن مشكلة في أداة</h2>
<ul>
<li>اذكر رابط الأداة.</li>
<li>اكتب المتصفح والجهاز (مثل Chrome على أندرويد).</li>
<li>صف ما فعلته وما توقعته وما حدث، ونوع الملف وحجمه إن وُجد. لا ترسل ملفات تحتوي بيانات شخصية.</li>
</ul>
<h2>طرق أخرى</h2>
<p>إذا كان لديك حساب على GitHub يمكنك فتح بلاغ في <a href="${REPO_URL}/issues" rel="noopener">مستودع المشروع</a>.</p>`,
        },
        en: {
            title: 'Contact Us | Adawaty',
            description: 'Email Adawaty to report a tool that is not working, suggest a new tool, or ask about privacy and ads.',
            h1: 'Contact us',
            body: `
<p>We'd like to hear from you. Email is the quickest way to reach us:</p>
<p><a class="button button-primary" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>
<h2>Reporting a problem with a tool</h2>
<ul>
<li>Include the tool's URL.</li>
<li>Say which browser and device you used (for example, Chrome on Android).</li>
<li>Describe what you did, what you expected and what happened, plus the file type and size if a file was involved. Please don't send files that contain personal data.</li>
</ul>
<h2>Other ways</h2>
<p>If you have a GitHub account, you can open an issue in the <a href="${REPO_URL}/issues" rel="noopener">project repository</a>.</p>`,
        },
    },
];
