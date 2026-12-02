# حالة الأدوات: نتائج الاختبار الفعلي في المتصفح

آخر تحديث: 2 ديسمبر 2026 (الإصدار 0.5.162).

كل أداة منشورة (636 أداة) اتفتحت فعليًا في متصفح Chromium بدون واجهة، واتملت بملفات أو قيم حقيقية، واتضغط زر التشغيل،
واتفحص الناتج. أي ملف بيتحمّل بيتفحص كمان:
- نوعه الحقيقي من أول بايتات الملف مقارنةً بامتداده.
- بنية ملفات ZIP وOffice.
- إن ملفات gzip بتتفك وإن JSON سليم.
- عدد صفحات PDF عن طريق `pdfinfo` (وبكلمة السر لو الملف محمي)، وإن الملف مفيهوش أخطاء في البنية.
- لأدوات PDF الجديدة: النص الموجود في الملف (أو اللي المفروض يتشال منه)، والتشفير، وقيم حقول النماذج.
- مدة الصوت والفيديو ومساراتهم عن طريق `ffprobe`.

الأداة: [`scripts/tool-smoke/`](../scripts/tool-smoke/README.md)، والتشغيل بـ `npm run test:smoke`.

## الملخص

| التشغيل | ✅ نجح | ❌ فشل | 🟡 جزئي | ⚪ لم يُختبر |
|---|---|---|---|---|
| أول تشغيل على `main` قبل الإصلاحات (0.5.155) | 596 | 30 | 1 | 2 |
| بعد الإصلاحات (0.5.158) | 629 | 0 | 0 | 0 |
| بعد إضافة 6 أدوات PDF (0.5.159) | 635 | 0 | 0 | 0 |
| بعد الذكاء الاصطناعي السحابي وأداة تحويل الصوت لنص (0.5.160) | **636** | 0 | 0 | 0 |

الـ 30 حالة فشل في أول تشغيل اتقسموا كده:

- **17 حالة كان السبب فيها الاختبار نفسه**، لأنه دخّل قيم مش مناسبة. اتصلحوا في الاختبار، والأدوات كانت شغالة صح:
  - أدوات تغيير الخلفية الثلاثة محتاجة صورة فيها شفافية، والأداة بتقول ده بوضوح.
  - أدوات قص الصوت وتقسيمه اتدّلها توقيتات أطول من الملف.
  - دمج الصوت اتدّاله ملف واحد بس.
  - أدوات صفحات PDF الثلاثة اتطلب منها صفحات أكتر من اللي في الملف.
  - فك JWT واتحويل جدول HTML اتدّالهم نص المثال الناقص.
  - حاسبة ساعات العمل اتدّالها نفس الوقت للبداية والنهاية.
  - استخراج ملف من ZIP اتدّاله مسار مش موجود.
  - PDF → Markdown: الاختبار كان فاكر إن تعليق `<!-- -->` معناه إن الملف XML.
  - حماية PDF: الاختبار كان بيفتح الملف المحمي من غير كلمة السر.
  - سيناريو منشئ المواقع.
- **13 حالة كانت عيوب حقيقية**، واتصلحت كلها في 0.5.157 (التفاصيل تحت). من ضمنها محوّل العملات، وده كان بيفشل
  لأن مسار `/api` مش موجود خارج الـ Worker، وبالتالي كان هيفشل في نسخة GitHub Pages.
- الحالة الجزئية (`base64-to-image`) طلعت تمام: المثال كان صورة 1×1 بكسل.
- الأداتين اللي ما اتختبروش (`text-summarizer` و`grammar-checker`) كانوا بيشتغلوا بنموذج ذكاء اصطناعي محتاج كارت شاشة
  (WebGPU) بس. دلوقتي كل واحدة منهم ليها وضع بيشتغل من غير كارت شاشة، واتختبر.

### يعني إيه «نجح»؟

بالنسبة لأغلب الأدوات، «نجح» معناها إن الأداة رجّعت نتيجة من غير خطأ، وإن الملف الناتج سليم ونوعه صح. **مش معناها
إن كل رقم اتراجع.** القيمة الدقيقة اتراجعت في 33 أداة بس، وهي الأدوات اللي ليها `expect` / `expectFile` /
`expectPages` / `pdfPassword` / `negative` أو فحوص محتوى PDF في
[`overrides.json`](../scripts/tool-smoke/overrides.json). أمثلة:
- قسط قرض 100,000 بفائدة 12% على 12 شهر = 8,884.88.
- BMI = 22.9.
- 1 ميل = 1.609344 كم.
- 100°C = 212°F.
- فائدة مركبة = 1,647.01.
- الجملة العربية بتتقري صح من PDF.
- عدد الصفحات صح بعد الحذف والاستخراج.
- رسالة واضحة لما HTML ما يكونش فيه حاجة تتستخرج.

## العيوب الحقيقية اللي اتصلحت (0.5.157)

| الأداة | العيب | الإصلاح |
|---|---|---|
| `tiff-to-jpg-converter` | الصفحة بتقع (crash) وقت الترميز لـ JPEG جوّه ffmpeg.wasm | ffmpeg بيحوّل TIFF لـ PNG، وبعدين المتصفح بيعمل JPEG من الـ canvas |
| `video-crop` | منطقة قص أكبر من الفيديو (القيمة الافتراضية 640×480 على فيديو 640×360) بتفشل | المنطقة بتتقص على حدود الإطار وبتتقرّب لأرقام زوجية |
| `video-splitter` | المقاطع القصيرة أو قليلة الإطارات المفتاحية بتطلع جزء واحد | لو النسخ السريع ما قسّمش، بيتعاد الترميز بإطارات مفتاحية عند نقط القص (MP4/M4V/MOV/MKV) |
| `screen-recorder`, `sound-recorder` | ملف WebM من غير مدة (0:00 وما ينفعش تقدّم فيه) | المدة بتتكتب في الملف بعد التسجيل |
| 6 أدوات استخراج HTML | «تمت المعالجة» مع ملف فاضي لو مفيش تطابق | رسالة إن مفيش حاجة مطابقة |
| PDF → نص / Markdown / CSV / Excel / EPUB | العربي بيطلع معكوس ومتقطّع («ﺔ ﺑ ﺮ ﺠ») | السطور بتتجمع حسب مكانها، وبيتعاد ترتيب RTL، وأشكال الحروف بتتحول لحروف عادية |
| `seo-checker` | الوسيطين العامين اللي بيستخدمهم واقعين، وكمان قراءة غلط للسمات اللي من غير علامات تنصيص | مسار `/api/fetch-page` مقيّد في الـ Worker، والقراءة بقت بمحلل HTML بتاع المتصفح |
| `currency-converter` | بيفشل لو `/api` مش موجود (زي نسخة GitHub Pages)، والبداية كانت EGP→EGP | بيرجع يقرا open.er-api.com مباشرة (اتأكدنا إنه بيدعم CORS)، والبداية بقت USD→EGP |
| `word-counter` | «1 characters / 1 lines» | صيغة المفرد اتصلحت |

## فين بتشتغل كل أداة

- **633 أداة بتشتغل بالكامل جوّه المتصفح** (في الوضع الافتراضي). منهم 130 بيحمّلوا مكتبة مرة واحدة من CDN، زي:
  - ffmpeg.wasm للصوت والفيديو.
  - pdf.js وpdf-lib.
  - qpdf (WebAssembly) لفك حماية PDF وإصلاحه.
  - SheetJS.
  - Tesseract للـ OCR.
  - ONNX لإزالة الخلفية.
  - ترجمة PDF (`pdf-translate`) بتحمّل كمان نموذج ترجمة من Hugging Face مرة واحدة (حوالي 110 ميجا لكل اتجاه).
    الملف نفسه ما بيخرجش من الجهاز.
  - تحويل الصوت لنص (`speech-to-text`) بيحمّل نموذج Whisper base من Hugging Face مرة واحدة (حوالي 77 ميجا).
  - 7 أدوات ليها كمان وضع سحابي اختياري (Workers AI)، تحت في جدول أدوات الذكاء الاصطناعي.
- **3 أدوات بتحتاج اتصال بخدمة**، لأن طبيعتها كده:

| الأداة | ليه محتاجة اتصال | إيه اللي بيخرج من الجهاز |
|---|---|---|
| `currency-converter` | أسعار الصرف بيانات حيّة | طلب الأسعار بس (مفيش أي بيانات من المستخدم) |
| `password-breach-checker` | قاعدة بيانات Have I Been Pwned | أول 5 حروف من بصمة SHA-1 بس (k-anonymity)، وكلمة السر نفسها ما بتخرجش |
| `seo-checker` | المتصفحات بتمنع قراءة صفحات المواقع التانية (CORS) | رابط الصفحة بيروح لـ Worker الموقع عشان يجيبها |

- **أدوات الذكاء الاصطناعي:**

| الأداة | من غير كارت شاشة | بكارت شاشة (WebGPU) | اختياري سحابي |
|---|---|---|---|
| `text-summarizer` | تلخيص سريع بيختار أهم الجمل (TextRank) من غير تحميل أي نموذج، عربي وإنجليزي | نموذج WebLLM محلي (حوالي 950 ميجابايت) | Workers AI (Gemma 4)، وبيظهر تأكيد صريح قبل إرسال النص |
| `grammar-checker` | فحص سريع بـ Harper (قواعد مكتوبة بلغة Rust ومحوّلة لـ WebAssembly، تحميل حوالي 7.5 ميجابايت، إنجليزي بس) | نموذج WebLLM محلي، عربي وإنجليزي | **جديد (0.5.160):** Workers AI (Gemma 4)، عربي وإنجليزي. أول طريقة لتصحيح العربي من غير كارت شاشة |
| `image-to-text-ocr`, `scanned-pdf-ocr`, `scanned-pdf-to-word-ocr` | Tesseract على الجهاز (الافتراضي) | — | **جديد:** Workers AI بيقرا الصورة (PDF: أول 10 صفحات) |
| `pdf-translate` | Opus-MT على المعالج (الافتراضي) | — | **جديد:** Workers AI لأول 10 صفحات |
| `speech-to-text` (**أداة جديدة**) | Whisper base على المعالج (حوالي 77 ميجابايت مرة واحدة) | — | Whisper large-v3-turbo على Workers AI، لحد 15 دقيقة |
| `background-remover`, `replace-background` | نموذج ONNX جوّه المتصفح | — | — |

**الوضع السحابي (0.5.160):** كله اختياري. الأداة بتشتغل على الجهاز إلا لو الزائر اختار السحابة، وبيظهر تأكيد مرة واحدة
في كل زيارة قبل أول إرسال. الطلب بيروح لـ `/api/ai/*` في Worker الموقع، ومنه لـ Cloudflare Workers AI. إحنا ما بنخزّنش
النص ولا الصورة ولا الصوت، وCloudflare بتقول إن Workers AI ما بيحتفظش بالمدخلات وما بيستخدمهاش في التدريب. الحساب على
خطة Workers Free، يعني 10,000 Neuron في اليوم ببلاش، ولو خلصوا الطلبات بتفشل ومفيش فلوس بتتحسب. وفوق ده الموقع نفسه
بيحدد 9,000 في اليوم للكل و1,500 لكل زائر، و20 طلب في الدقيقة لكل زائر. لو الحصة خلصت أو الخدمة مشغولة، الأداة بتكمل
على الجهاز وبتقول السبب وإمتى الحصة بتتجدد (الساعة 2 الصبح بتوقيت القاهرة).

والأداتين بيتأكدوا إن فيه كارت شاشة شغال فعلًا (`requestAdapter`)، مش بس إن `navigator.gpu` موجود. لو مفيش، بينقلوا تلقائيًا
للوضع اللي ما بيحتاجش كارت شاشة.

## نقلنا إيه من السيرفر للمتصفح، وإيه اللي ما ينفعش ينتقل

- **اتعمل:**
  - تلخيص من غير نموذج.
  - فحص قواعد إنجليزي من غير كارت شاشة.
  - محوّل العملات بيقرا الأسعار مباشرة من المتصفح لو الـ Worker مش موجود.
- **ما ينفعش يبقى متصفح بس:**
  - **فحص SEO:** المتصفحات بتمنع أي صفحة إنها تقرا HTML موقع تاني ما بيسمحش بكده. لازم وسيط، والوسيط بقى بتاع
    الموقع نفسه بدل الوسطاء العامين اللي وقعوا.
  - **فحص تسريب كلمات السر:** محتاج قاعدة بيانات أونلاين.
  - **أسعار الصرف:** بيانات حيّة.
- **لسه:**
  - تصحيح القواعد العربي **على الجهاز** من غير كارت شاشة لسه مش موجود (Harper إنجليزي بس). بقى فيه بديل سحابي
    اختياري من 0.5.160.
  - وضع الذكاء الاصطناعي المحلي (WebGPU) في الأداتين ما اتختبرش آليًا، لأن بيئة الاختبار مفيهاش كارت شاشة. الأوضاع
    السحابية بتتختبر في الاختبار المحلي بـ Workers AI وهمي (`scripts/tool-smoke/ai-mock.mjs`)، ومعاها حالة خلصان
    الحصة، واتختبرت على الموقع الحقيقي بعد النشر.

## حدود الاختبار

- كل الاختبارات على Chromium بس. Safari وFirefox والموبايل الحقيقي ما اتختبروش.
- أدوات التسجيل (ميكروفون/شاشة) اتختبرت بأجهزة وهمية من Chromium.
- أغلب الأدوات اتختبرت بمثال واحد. الحالات الحدّية (ملفات كبيرة، صيغ نادرة، مدخلات غلط) اتختبرت بس للأدوات
  اللي ليها `negative` في `overrides.json`.
- الأدوات اللي معتمدة على CDN أو خدمات خارجية ممكن تفشل لو الخدمة دي واقعة. عشان كده ورك فلو الاختبار (`tool-smoke.yml`)
  بيتشغّل يدويًا وكل أسبوع، ومش شرط عشان الـ merge.

## أفكار للتحسين مقارنةً بالمنافسين

اتراجعت من الصفحات الرئيسية لـ [iLovePDF](https://www.ilovepdf.com/) و[10015.io](https://10015.io/) يوم 2 ديسمبر
2026، واتأكدنا إنها مش موجودة في أدواتي (بالـ id ومن الأدوات المتوقفة كمان).

**أدوات PDF اللي كانت ناقصة مقارنةً بـ iLovePDF (اتعملت في 0.5.159):**

| الأداة | الحالة | إزاي بتشتغل | الحدود |
|---|---|---|---|
| فك الحماية `pdf-unlock` | ✅ اتعملت | qpdf (WebAssembly): بيشيل كلمة سر الفتح لو انت عارفها، وبيشيل قيود الطباعة والنسخ والتعديل | لازم كلمة السر الصح لو الملف بيطلبها. ما بيكسرش كلمات سر |
| الإصلاح `pdf-repair` | ✅ اتعملت | qpdf، ولو فشل إعادة بناء بـ pdf-lib، والناتج بيتفتح بـ pdf.js قبل ما يتعرض | الملفات اللي محتواها نفسه بايظ ممكن ما تتصلحش، والأداة بتقول كده |
| الحجب `pdf-redact` | ✅ اتعملت | الصفحة اللي فيها حجب بتتحول لصورة والمربعات السودا جواها، فالنص المحجوب بيتشال من الملف فعلًا. بحث بكلمات، إيميلات، أرقام تليفونات، ومناطق بالرسم على المعاينة | الصفحات المحجوبة بتبقى صور (حجم أكبر وجودة أقل للخط) مع طبقة نص مخفية للكلام اللي فاضل. الصفحات الممسوحة ضوئيًا مفيهاش نص يتبحث فيه، فلازم تحدد المنطقة بالرسم |
| المقارنة `pdf-compare` | ✅ اتعملت | فرق الكلمات في المستند كله، وتقرير PDF فيه الصفحات جنب بعض والتغييرات بمربعات حمرا | المقارنة بالترتيب (صفحة 1 مع صفحة 1). لو اتضافت صفحة في النص، الصفحات اللي بعدها هتبان متغيرة في الصور، لكن فرق النص بيفضل صح |
| النماذج `pdf-forms` | ✅ اتعملت | ملء حقول نص، مربعات اختيار، أزرار اختيار، قوائم. إضافة حقول نص ومربعات اختيار. تثبيت القيم | AcroForm بس (مش XFA). حقول التوقيع مش مدعومة |
| الترجمة `pdf-translate` | ✅ اتعملت (عربي ↔ إنجليزي) | Transformers.js مع نماذج Opus-MT على المعالج (WebAssembly)، والترجمة بتتكتب فوق كل فقرة في مكانها | لغتين بس. أول 30 صفحة. العناوين القصيرة جدًا ترجمتها أضعف، ولو الترجمة طلعت فاضية أو مكررة بيفضل النص الأصلي. مفيش WebGPU: نماذج Marian على WebGPU ما كانتش ثابتة، وبيئة الاختبار مفيهاش كارت شاشة، والمعالج كفاية (حوالي 0.2 ثانية للجملة) |
| PDF/A | ❌ ما اتعملتش | — | التحويل الحقيقي محتاج تضمين كل الخطوط، وملف ألوان ICC (OutputIntent)، وإزالة الشفافية، وفحص بأداة زي veraPDF. ده مش متاح بشكل موثوق في المتصفح، فما عملناش أداة بتدّعي إنها بتطلع PDF/A. صفحة الإصلاح بتوضح ده |

كل أداة فيهم ليها أكتر من سيناريو في الاختبار، وبيتفحص فيها محتوى الملف نفسه: إن النص المحجوب مش موجود لا في النص ولا
في بايتات الملف، وإن الملف المفكوك مش متشفر، وإن قيم الحقول اتكتبت، وإن الترجمة موجودة في الملف.

**أدوات فحص الأجهزة في 10015.io:** عندنا اختبار ميكروفون (`mic-test`)، لكن مفيش:
- اختبار كاميرا (Webcam Test).
- اختبار سماعات (Sound Test).
- اختبار بكسلات ميتة (Dead Pixel Test).
- اختبار معدل تحديث الشاشة (Refresh Rate Test).
- اختبار سرعة الكتابة (Typing Test).

كلهم بيشتغلوا في المتصفح بالكامل وما بيكلفوش أي حاجة.

**تحسينات عامة:**
- تشغيل `npm run test:smoke -- --base=https://adawaty.tools` على الموقع الحقيقي بعد كل نشر.
- زيادة فحوص القيمة الدقيقة لأكتر الحاسبات استخدامًا.
- اختبار Firefox وWebKit (Playwright بيدعمهم).
- ترجمة PDF للغات تانية (فيه نماذج Opus-MT لأزواج تانية، بس كل زوج محتاج اختبار جودة).
- وضع تصحيح قواعد عربي على الجهاز من غير كارت شاشة لو ظهر محرك مفتوح المصدر مناسب (السحابي موجود من 0.5.160).

## النتائج لكل أداة

الجدول ده بيتولّد من آخر تشغيل بالأمر `node scripts/tool-smoke/write-status.mjs`.

<!-- tool-table:start -->
آخر تشغيل: 636 أداة — ✅ نجح: 636.

| الأداة | الفئة | النتيجة | أين تعمل | المخرج | فحص إضافي / السبب |
|---|---|---|---|---|---|
| `acceleration-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `acronym-generator` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `add-audio-to-video` | video | ✅ نجح | مكتبة من CDN | mp4 547 KB |  |
| `add-gradient-background` | image | ✅ نجح | المتصفح فقط | jpg 9 KB |  |
| `add-image-background` | image | ✅ نجح | المتصفح فقط | jpg 13 KB |  |
| `add-solid-background` | image | ✅ نجح | المتصفح فقط | jpg 9 KB |  |
| `advertising-frequency-calculator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `aes-encryption-tool` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `aes-key-generator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `age-at-date-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `age-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `allowable-absences-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `anagram-checker` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `angle-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `api-key-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `arc-length-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `area-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `arithmetic-sequence-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `arithmetic-series-sum-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `attendance-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `attendance-goal-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `audio-compressor-dynamics` | audio | ✅ نجح | المتصفح فقط | wav 938 KB |  |
| `audio-cutter` | audio | ✅ نجح | المتصفح فقط | wav 563 KB |  |
| `audio-equalizer` | audio | ✅ نجح | المتصفح فقط | wav 938 KB |  |
| `audio-fade-in-out-editor` | audio | ✅ نجح | المتصفح فقط | wav 938 KB |  |
| `audio-format-converter` | audio | ✅ نجح | مكتبة من CDN | mp3 119 KB |  |
| `audio-limiter` | audio | ✅ نجح | المتصفح فقط | wav 938 KB |  |
| `audio-looper` | audio | ✅ نجح | المتصفح فقط | wav 2813 KB |  |
| `audio-merger` | audio | ✅ نجح | المتصفح فقط | wav 1500 KB |  |
| `audio-noise-gate` | audio | ✅ نجح | المتصفح فقط | wav 938 KB |  |
| `audio-noise-remover` | audio | ✅ نجح | مكتبة من CDN | mp3 119 KB |  |
| `audio-normalizer` | audio | ✅ نجح | مكتبة من CDN | mp3 119 KB |  |
| `audio-reverser` | audio | ✅ نجح | المتصفح فقط | wav 938 KB |  |
| `audio-silence-detector` | audio | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `audio-speed-changer` | audio | ✅ نجح | المتصفح فقط | wav 625 KB |  |
| `audio-splitter` | audio | ✅ نجح | مكتبة من CDN | zip 938 KB |  |
| `audio-trimmer` | audio | ✅ نجح | المتصفح فقط | wav 563 KB |  |
| `audio-volume-changer` | audio | ✅ نجح | المتصفح فقط | wav 938 KB |  |
| `audio-waveform-viewer` | audio | ✅ نجح | المتصفح فقط | png 21 KB |  |
| `auto-crop-image` | image | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `auto-rotate-image` | image | ✅ نجح | مكتبة من CDN | نتيجة على الصفحة |  |
| `average-rate-of-change-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `avi-to-mp4-converter` | video | ✅ نجح | مكتبة من CDN | mp4 1123 KB |  |
| `avif-to-jpg-converter` | image | ✅ نجح | المتصفح فقط | jpg 31 KB |  |
| `avif-to-png-converter` | image | ✅ نجح | المتصفح فقط | png 316 KB |  |
| `background-remover` | image | ✅ نجح | المتصفح فقط | png 76 KB |  |
| `base32-encoder-decoder` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `base58-encoder-decoder` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `base64-encoder-decoder` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `base64-to-file-converter` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `base64-to-image` | image | ✅ نجح | المتصفح فقط | png 1 KB |  |
| `bass-booster` | audio | ✅ نجح | مكتبة من CDN | mp3 119 KB |  |
| `bcrypt-generator` | security-network | ✅ نجح | مكتبة من CDN | نتيجة على الصفحة |  |
| `binary-file-to-hex-converter` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `binary-text-converter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `binary-to-ip-address` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `binomial-probability-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `bionic-reading-converter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `birthday-countdown-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `blur-detector` | image | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `bmi-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `bmp-to-jpg-converter` | image | ✅ نجح | المتصفح فقط | jpg 31 KB |  |
| `bmp-to-png-converter` | image | ✅ نجح | المتصفح فقط | png 29 KB |  |
| `bmr-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `body-fat-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `break-even-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `break-even-roas-calculator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `business-days-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `business-zakat-calculator` | islamic | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `caesar-cipher` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `cagr-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `calorie-deficit-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `canonical-tag-generator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `cart-abandonment-rate-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `cash-zakat-calculator` | islamic | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `character-counter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `chord-length-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `cidr-range-calculator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `circular-segment-area-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `class-rank-percentile-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `click-through-rate-calculator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `code-to-image` | developer | ✅ نجح | المتصفح فقط | png 10 KB |  |
| `coefficient-of-variation-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `color-blender` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `color-blindness-simulator` | image | ✅ نجح | المتصفح فقط | png 314 KB |  |
| `color-tint-shade-generator` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `combination-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `compound-interest-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `compress-image-to-100kb` | image | ✅ نجح | المتصفح فقط | jpg 45 KB |  |
| `compress-image-to-200kb` | image | ✅ نجح | المتصفح فقط | jpg 45 KB |  |
| `compress-image-to-20kb` | image | ✅ نجح | المتصفح فقط | jpg 20 KB |  |
| `compress-image-to-500kb` | image | ✅ نجح | المتصفح فقط | jpg 45 KB |  |
| `compress-image-to-50kb` | image | ✅ نجح | المتصفح فقط | jpg 45 KB |  |
| `compress-image-to-target-size` | image | ✅ نجح | المتصفح فقط | jpg 45 KB |  |
| `compression-analysis` | image | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `concrete-volume-calculator` | home-lifestyle | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `confidence-interval-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `cooking-volume-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `cooper-test-vo2-max-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `cost-per-click-calculator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `cost-per-thousand-impressions-calculator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `covariance-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `crc32-calculator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `credit-card-payoff-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `cron-expression-builder` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `cron-expression-parser` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `csp-header-generator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-beautifier` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-border-radius-generator` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-box-shadow-generator` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-clamp-calculator` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-clip-path-generator` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-glassmorphism-generator` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-gradient-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-linear-gradient-generator` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-loader-generator` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-minifier` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-prefixer` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-px-rem-converter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-specificity-calculator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `css-validator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `csv-column-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `csv-column-remover` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `csv-deduplicator` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `csv-delimiter-converter` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `csv-file-to-json-converter` | developer | ✅ نجح | المتصفح فقط | json 1 KB |  |
| `csv-header-renamer` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `csv-row-filter` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `csv-row-sorter` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `csv-to-excel-converter` | developer | ✅ نجح | مكتبة من CDN | zip 16 KB |  |
| `csv-to-html-table` | developer | ✅ نجح | المتصفح فقط | xml 1 KB |  |
| `csv-to-json-converter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `csv-to-json-lines` | developer | ✅ نجح | المتصفح فقط | json 1 KB |  |
| `csv-to-markdown-table` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `csv-to-sql-insert` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `csv-transposer` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `cumulative-gpa-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `curl-command-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `currency-converter` | converter | ✅ نجح | `/api/currency-rates` + open.er-api.com | نتيجة على الصفحة | قيمة متوقعة |
| `customer-acquisition-cost-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `customer-lifetime-value-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `customer-retention-rate-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `data-storage-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `data-transfer-rate-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `data-transfer-time-calculator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `data-uri-decoder` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `data-uri-encoder` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `date-add-subtract-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `date-difference-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `days-until-date-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `debt-to-income-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `decimal-degrees-dms-converter` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `decimal-hours-to-time-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `density-unit-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `discount-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `dividend-yield-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `dominant-color` | image | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `dummy-csv-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `dummy-json-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `dummy-sql-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `duplicate-line-remover` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `earned-value-management-calculator` | student-study | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `ecommerce-conversion-rate-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `edit-exif` | image | ✅ نجح | مكتبة من CDN | jpg 34 KB |  |
| `electrical-power-calculator` | engineering | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `electricity-cost-calculator` | home-lifestyle | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `email-address-extractor` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `email-click-rate-calculator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `email-open-rate-calculator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `email-unsubscribe-rate-calculator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `emergency-fund-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `energy-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `epub-to-pdf-converter` | pdf | ✅ نجح | مكتبة من CDN | pdf 31 KB |  |
| `epub-to-txt-converter` | text | ✅ نجح | مكتبة من CDN | text 1 KB |  |
| `excel-compressor` | converter | ✅ نجح | مكتبة من CDN | zip 5 KB |  |
| `excel-to-csv-converter` | developer | ✅ نجح | مكتبة من CDN | text 1 KB |  |
| `excel-to-html-table` | developer | ✅ نجح | مكتبة من CDN | html 1 KB |  |
| `excel-to-json-converter` | developer | ✅ نجح | مكتبة من CDN | json 1 KB |  |
| `excel-to-pdf-converter` | pdf | ✅ نجح | مكتبة من CDN | pdf 42 KB |  |
| `expected-value-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `exponential-function-derivative-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `extract-images-from-powerpoint` | converter | ✅ نجح | مكتبة من CDN | zip 24 KB |  |
| `extract-images-from-word` | converter | ✅ نجح | مكتبة من CDN | zip 24 KB |  |
| `extract-images-pdf` | pdf | ✅ نجح | مكتبة من CDN | نتيجة على الصفحة |  |
| `fasting-days-tracker` | islamic | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `favicon-generator` | image | ✅ نجح | مكتبة من CDN | zip 350 KB |  |
| `file-metadata-exporter` | developer | ✅ نجح | المتصفح فقط | json 1 KB |  |
| `file-parts-merger` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `file-sha1-checksum` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `file-sha256-checksum` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `file-signature-viewer` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `file-splitter-to-zip` | developer | ✅ نجح | مكتبة من CDN | zip 1 KB |  |
| `file-to-base64-converter` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `find-and-replace-tool` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `flac-to-mp3-converter` | audio | ✅ نجح | مكتبة من CDN | mp3 79 KB |  |
| `flow-rate-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `force-unit-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `freelance-hourly-rate-calculator` | student-study | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `frequency-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `fuel-cost-calculator` | home-lifestyle | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `fuel-economy-calculator` | home-lifestyle | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `geometric-mean-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `geometric-sequence-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `geometric-series-sum-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `gif-compressor` | image | ✅ نجح | مكتبة من CDN | gif 49 KB |  |
| `gif-resizer` | image | ✅ نجح | مكتبة من CDN | gif 428 KB |  |
| `gif-reverser` | image | ✅ نجح | مكتبة من CDN | gif 125 KB |  |
| `gif-speed-changer` | image | ✅ نجح | مكتبة من CDN | gif 125 KB |  |
| `gif-to-mp4-converter` | video | ✅ نجح | مكتبة من CDN | mp4 23 KB |  |
| `gold-zakat-calculator` | islamic | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `gpa-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `grade-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `grammar-checker` | text | ✅ نجح | `/api/ai/grammar` (اختياري) + مكتبة من CDN | نتيجة على الصفحة |  |
| `grayscale-pdf` | pdf | ✅ نجح | مكتبة من CDN | pdf 104 KB |  |
| `grid-maker` | image | ✅ نجح | المتصفح فقط | png 220 KB |  |
| `guid-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `gzip-file-compressor` | developer | ✅ نجح | المتصفح فقط | gz 1 KB |  |
| `gzip-file-decompressor` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `harmonic-mean-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `hash-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `heic-to-jpg-converter` | image | ✅ نجح | مكتبة من CDN | jpg 36 KB |  |
| `heic-to-png-converter` | image | ✅ نجح | مكتبة من CDN | png 231 KB |  |
| `herons-formula-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `hex-to-rgb-converter` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `histogram` | image | ✅ نجح | المتصفح فقط | png 7 KB |  |
| `hmac-generator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `hourly-salary-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `hreflang-tag-generator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `html-beautifier` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `html-class-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `html-comment-remover` | developer | ✅ نجح | المتصفح فقط | xml 1 KB |  |
| `html-data-attribute-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB | قيمة متوقعة، رفض إدخال خاطئ |
| `html-entity-encoder-decoder` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `html-file-to-pdf` | pdf | ✅ نجح | مكتبة من CDN | pdf 18 KB |  |
| `html-form-field-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB | قيمة متوقعة، رفض إدخال خاطئ |
| `html-heading-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `html-id-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB | قيمة متوقعة، رفض إدخال خاطئ |
| `html-image-source-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB | قيمة متوقعة، رفض إدخال خاطئ |
| `html-inline-event-remover` | developer | ✅ نجح | المتصفح فقط | xml 1 KB |  |
| `html-link-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `html-list-to-text-converter` | developer | ✅ نجح | المتصفح فقط | text 1 KB | قيمة متوقعة، رفض إدخال خاطئ |
| `html-meta-tag-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB | قيمة متوقعة، رفض إدخال خاطئ |
| `html-minifier` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `html-script-remover` | developer | ✅ نجح | المتصفح فقط | xml 1 KB |  |
| `html-style-remover` | developer | ✅ نجح | المتصفح فقط | xml 1 KB |  |
| `html-table-to-csv-converter` | developer | ✅ نجح | المتصفح فقط | text 1 KB | قيمة متوقعة |
| `html-tag-counter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `html-to-markdown-converter` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `html-to-text-converter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `http-status-code-lookup` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `iban-validator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `ideal-gas-pressure-calculator` | engineering | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `ideal-weight-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `illuminance-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `image-average-color-picker` | image | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `image-batch-processor` | image | ✅ نجح | مكتبة من CDN | zip 71 KB |  |
| `image-blur-tool` | image | ✅ نجح | المتصفح فقط | jpg 26 KB |  |
| `image-collage-maker` | image | ✅ نجح | المتصفح فقط | jpg 62 KB |  |
| `image-color-adjuster` | image | ✅ نجح | المتصفح فقط | jpg 31 KB |  |
| `image-color-extractor` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `image-color-inverter` | image | ✅ نجح | المتصفح فقط | jpg 33 KB |  |
| `image-color-picker` | image | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `image-compressor` | image | ✅ نجح | المتصفح فقط | jpg 19 KB |  |
| `image-contact-sheet` | image | ✅ نجح | المتصفح فقط | png 113 KB |  |
| `image-cropper` | image | ✅ نجح | المتصفح فقط | jpg 31 KB |  |
| `image-format-converter` | image | ✅ نجح | المتصفح فقط | webp 19 KB |  |
| `image-grayscale-converter` | image | ✅ نجح | المتصفح فقط | jpg 28 KB |  |
| `image-metadata-remover` | image | ✅ نجح | المتصفح فقط | jpg 45 KB |  |
| `image-resizer` | image | ✅ نجح | المتصفح فقط | jpg 58 KB |  |
| `image-rotate-flip` | image | ✅ نجح | المتصفح فقط | jpg 31 KB |  |
| `image-sepia-filter` | image | ✅ نجح | المتصفح فقط | jpg 31 KB |  |
| `image-size` | image | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `image-slider` | image | ✅ نجح | المتصفح فقط | png 372 KB |  |
| `image-svg-tracer` | image | ✅ نجح | مكتبة من CDN | svg 32 KB |  |
| `image-to-base64` | image | ✅ نجح | المتصفح فقط | text 45 KB |  |
| `image-to-text-ocr` | image | ✅ نجح | `/api/ai/ocr` (اختياري) + مكتبة من CDN | text 1 KB | قيمة متوقعة، 4 سيناريوهات |
| `image-validator` | image | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `image-watermark-tool` | image | ✅ نجح | المتصفح فقط | jpg 33 KB |  |
| `images-to-pdf-converter` | pdf | ✅ نجح | مكتبة من CDN | pdf 159 KB |  |
| `images-to-video` | video | ✅ نجح | مكتبة من CDN | mp4 189 KB |  |
| `inclusive-date-range-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `inflation-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `initials-generator` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `inventory-reorder-point-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `inventory-turnover-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `inverse-trigonometric-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `investment-fee-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `ip-address-to-binary` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `ipv4-subnet-calculator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `javascript-formatter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `javascript-minifier` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `javascript-string-escape-tool` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `jfif-to-jpg-converter` | image | ✅ نجح | المتصفح فقط | jpg 31 KB |  |
| `jpg-to-pdf-converter` | pdf | ✅ نجح | مكتبة من CDN | pdf 159 KB |  |
| `jpg-to-png-converter` | image | ✅ نجح | المتصفح فقط | png 339 KB |  |
| `jpg-to-webp-converter` | image | ✅ نجح | المتصفح فقط | webp 19 KB |  |
| `json-array-deduplicator` | developer | ✅ نجح | المتصفح فقط | json 1 KB |  |
| `json-array-sorter` | developer | ✅ نجح | المتصفح فقط | json 1 KB |  |
| `json-diff` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-file-to-csv-converter` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `json-flattener` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-formatter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-key-sorter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-merge` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-minifier` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-path-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `json-property-remover` | developer | ✅ نجح | المتصفح فقط | json 1 KB |  |
| `json-schema-validator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-string-escaper` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-to-csv-converter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-to-excel-converter` | converter | ✅ نجح | مكتبة من CDN | zip 16 KB |  |
| `json-to-xml-converter` | developer | ✅ نجح | المتصفح فقط | xml 1 KB |  |
| `json-tree-viewer` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-unflattener` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `json-validator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `julian-day-number-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `jwt-decoder` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `jwt-encoder` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `jwt-inspector` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `keyword-density-checker` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `law-of-cosines-angle-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `law-of-cosines-side-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `law-of-sines-side-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `lead-conversion-rate-calculator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `lean-body-mass-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `length-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `line-counter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `line-equation-two-points-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `line-number-adder` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `line-prefix-adder` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `line-sorter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `line-suffix-adder` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `linear-equation-solver` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `linear-regression-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `list-chunker` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `list-difference` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `list-frequency-table` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `list-intersection` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `list-numberer` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `list-randomizer` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `list-reverser` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `list-union` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `loan-affordability-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `loan-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `logarithm-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `lorem-ipsum-generator` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `m4a-to-mp3-converter` | audio | ✅ نجح | مكتبة من CDN | mp3 79 KB |  |
| `mac-address-formatter` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `macro-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `markdown-image-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `markdown-link-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `markdown-to-html-converter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `markdown-to-pdf` | pdf | ✅ نجح | مكتبة من CDN | pdf 17 KB |  |
| `marketplace-fee-profit-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `mean-absolute-deviation-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `meeting-cost-calculator` | student-study | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `meme-generator` | image | ✅ نجح | المتصفح فقط | jpg 122 KB |  |
| `met-calorie-burn-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `meta-tag-generator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `mic-test` | audio | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `mime-type-lookup` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `mkv-to-mp4-converter` | video | ✅ نجح | مكتبة من CDN | mp4 1011 KB |  |
| `months-between-dates-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `morse-code-translator` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `mortgage-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `mov-to-mp4-converter` | video | ✅ نجح | مكتبة من CDN | mp4 1007 KB |  |
| `mp3-to-wav-converter` | audio | ✅ نجح | مكتبة من CDN | wav 517 KB |  |
| `mp4-to-mov-converter` | video | ✅ نجح | مكتبة من CDN | mov 1007 KB |  |
| `mp4-to-mp3-converter` | audio | ✅ نجح | مكتبة من CDN | mp3 25 KB |  |
| `mp4-to-webm-converter` | video | ✅ نجح | مكتبة من CDN | webm 877 KB |  |
| `multi-file-sha256-manifest` | developer | ✅ نجح | المتصفح فقط | json 1 KB |  |
| `nanoid-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `nato-phonetic-alphabet-converter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `ndjson-to-json-converter` | developer | ✅ نجح | المتصفح فقط | json 1 KB |  |
| `net-worth-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `network-port-lookup` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `noise-detector` | image | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `number-base-converter` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `numerical-derivative-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `odds-probability-converter` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `ogg-to-mp3-converter` | audio | ✅ نجح | مكتبة من CDN | mp3 79 KB |  |
| `ohms-law-calculator` | engineering | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `one-rep-max-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `open-graph-generator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `opus-to-mp3-converter` | audio | ✅ نجح | مكتبة من CDN | mp3 79 KB |  |
| `otp-generator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `paint-calculator` | home-lifestyle | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `palindrome-checker` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `paragraph-counter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `password-breach-checker` | security-network | ✅ نجح | api.pwnedpasswords.com | نتيجة على الصفحة |  |
| `password-entropy-calculator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `password-generator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `password-strength-checker` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `payback-period-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `pbkdf2-generator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `pdf-blank-page-remover` | pdf | ✅ نجح | مكتبة من CDN | pdf 29 KB |  |
| `pdf-compare` | pdf | ✅ نجح | مكتبة من CDN | pdf 175 KB | قيمة متوقعة، عدد الصفحات، 3 سيناريوهات |
| `pdf-compressor` | pdf | ✅ نجح | مكتبة من CDN | pdf 134 KB |  |
| `pdf-editor` | pdf | ✅ نجح | مكتبة من CDN | pdf 70 KB |  |
| `pdf-forms` | pdf | ✅ نجح | مكتبة من CDN | pdf 8 KB | رفض إدخال خاطئ، محتوى نص PDF، قيم النموذج، 2 سيناريوهات |
| `pdf-merge` | pdf | ✅ نجح | مكتبة من CDN | pdf 79 KB |  |
| `pdf-metadata-cleaner` | pdf | ✅ نجح | مكتبة من CDN | pdf 29 KB |  |
| `pdf-page-crop` | pdf | ✅ نجح | مكتبة من CDN | pdf 29 KB |  |
| `pdf-page-extractor` | pdf | ✅ نجح | مكتبة من CDN | pdf 28 KB | عدد الصفحات |
| `pdf-page-interleaver` | pdf | ✅ نجح | مكتبة من CDN | pdf 157 KB |  |
| `pdf-page-number-adder` | pdf | ✅ نجح | مكتبة من CDN | pdf 30 KB |  |
| `pdf-page-remover` | pdf | ✅ نجح | مكتبة من CDN | pdf 28 KB | عدد الصفحات |
| `pdf-page-reorderer` | pdf | ✅ نجح | مكتبة من CDN | pdf 29 KB | عدد الصفحات |
| `pdf-page-reverser` | pdf | ✅ نجح | مكتبة من CDN | pdf 29 KB |  |
| `pdf-page-rotator` | pdf | ✅ نجح | مكتبة من CDN | pdf 29 KB |  |
| `pdf-page-size-normalizer` | pdf | ✅ نجح | مكتبة من CDN | pdf 83 KB |  |
| `pdf-protect` | pdf | ✅ نجح | مكتبة من CDN | pdf 34 KB | كلمة السر |
| `pdf-redact` | pdf | ✅ نجح | مكتبة من CDN | pdf 67 KB | قيمة متوقعة، عدد الصفحات، رفض إدخال خاطئ، محتوى نص PDF، 3 سيناريوهات |
| `pdf-repair` | pdf | ✅ نجح | مكتبة من CDN | pdf 31 KB | قيمة متوقعة، عدد الصفحات، محتوى نص PDF |
| `pdf-scanned-look` | pdf | ✅ نجح | مكتبة من CDN | pdf 133 KB |  |
| `pdf-sign` | pdf | ✅ نجح | مكتبة من CDN | pdf 64 KB |  |
| `pdf-splitter` | pdf | ✅ نجح | مكتبة من CDN | zip 70 KB |  |
| `pdf-text-extractor` | pdf | ✅ نجح | مكتبة من CDN | text 1 KB | قيمة متوقعة |
| `pdf-to-csv-converter` | converter | ✅ نجح | مكتبة من CDN | text 1 KB |  |
| `pdf-to-epub-converter` | converter | ✅ نجح | مكتبة من CDN | zip 1 KB |  |
| `pdf-to-excel-converter` | pdf | ✅ نجح | مكتبة من CDN | zip 10 KB |  |
| `pdf-to-images-converter` | pdf | ✅ نجح | مكتبة من CDN | zip 79 KB |  |
| `pdf-to-jpg-converter` | pdf | ✅ نجح | مكتبة من CDN | zip 79 KB |  |
| `pdf-to-markdown` | pdf | ✅ نجح | مكتبة من CDN | xml 1 KB | قيمة متوقعة |
| `pdf-to-png-converter` | pdf | ✅ نجح | مكتبة من CDN | zip 121 KB |  |
| `pdf-to-powerpoint-converter` | pdf | ✅ نجح | مكتبة من CDN | zip 230 KB |  |
| `pdf-to-word-converter` | pdf | ✅ نجح | مكتبة من CDN | zip 3 KB |  |
| `pdf-translate` | pdf | ✅ نجح | `/api/ai/translate` (اختياري) + نموذج من Hugging Face + مكتبة من CDN | pdf 37 KB | قيمة متوقعة، عدد الصفحات، محتوى نص PDF، 5 سيناريوهات |
| `pdf-unlock` | pdf | ✅ نجح | مكتبة من CDN | pdf 31 KB | قيمة متوقعة، عدد الصفحات، رفض إدخال خاطئ، محتوى نص PDF، بدون تشفير، 2 سيناريوهات |
| `pdf-watermark` | pdf | ✅ نجح | مكتبة من CDN | pdf 30 KB |  |
| `pdf-workflow` | pdf | ✅ نجح | مكتبة من CDN | pdf 29 KB |  |
| `pearson-correlation-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `percentage-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `percentage-error-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `percentage-to-gpa-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `percentile-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `permutation-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `pert-estimate-calculator` | student-study | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `photo-censor` | image | ✅ نجح | المتصفح فقط | png 183 KB |  |
| `photo-editor` | image | ✅ نجح | المتصفح فقط | png 303 KB |  |
| `photo-strip` | image | ✅ نجح | المتصفح فقط | png 302 KB |  |
| `pin-generator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `png-to-jpg-converter` | image | ✅ نجح | المتصفح فقط | jpg 31 KB |  |
| `png-to-pdf-converter` | pdf | ✅ نجح | مكتبة من CDN | pdf 125 KB |  |
| `png-to-webp-converter` | image | ✅ نجح | المتصفح فقط | webp 16 KB |  |
| `point-to-line-distance-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `polynomial-definite-integral-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `polynomial-derivative-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `polynomial-evaluator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `polynomial-limit-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `polynomial-tangent-line-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `pomodoro-session-planner` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `power-rule-derivative-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `power-unit-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `powerpoint-compressor` | converter | ✅ نجح | مكتبة من CDN | zip 45 KB |  |
| `powerpoint-to-jpg-converter` | image | ✅ نجح | مكتبة من CDN | zip 55 KB |  |
| `powerpoint-to-pdf-converter` | pdf | ✅ نجح | مكتبة من CDN | pdf 391 KB |  |
| `powerpoint-to-txt-converter` | text | ✅ نجح | مكتبة من CDN | text 1 KB |  |
| `pregnancy-due-date-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `pressure-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `probability-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `profit-margin-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `protein-intake-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `pythagorean-theorem-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `qibla-direction-calculator` | islamic | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `qr-code-generator` | converter | ✅ نجح | مكتبة من CDN | png 9 KB |  |
| `quadratic-equation-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `quadratic-partial-derivative-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `quartile-iqr-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `query-string-builder` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `query-string-parser` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `quiz-average-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `quran-khatma-plan-calculator` | islamic | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `quran-memorization-plan-calculator` | islamic | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `quran-reading-plan-calculator` | islamic | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `race-time-predictor` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `random-string-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `reading-time-calculator` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `recipe-scaler` | home-lifestyle | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `regex-escape-tool` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `regex-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `regex-tester` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `regular-polygon-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `rent-affordability-calculator` | home-lifestyle | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `replace-background` | image | ✅ نجح | المتصفح فقط | jpg 15 KB |  |
| `required-final-grade-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `resistor-combination-calculator` | engineering | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `return-on-ad-spend-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `rgb-to-hex-converter` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `rgb-to-hsl-converter` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `riemann-sum-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `road-trip-cost-calculator` | home-lifestyle | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `robots-txt-generator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `roi-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `rot13-converter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `rsa-key-generator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `running-pace-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `sample-size-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `savings-goal-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `scanned-pdf-ocr` | pdf | ✅ نجح | `/api/ai/ocr` (اختياري) + مكتبة من CDN | text 1 KB | قيمة متوقعة، 3 سيناريوهات |
| `scanned-pdf-to-word-ocr` | pdf | ✅ نجح | `/api/ai/ocr` (اختياري) + مكتبة من CDN | zip 1 KB | قيمة متوقعة، 3 سيناريوهات |
| `scientific-notation-converter` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `screen-recorder` | video | ✅ نجح | المتصفح فقط | webm 773 KB |  |
| `sector-area-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `semver-calculator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `sentence-counter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `seo-checker` | seo | ✅ نجح | `/api/fetch-page` + example.com | نتيجة على الصفحة | قيمة متوقعة |
| `serp-snippet-preview` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `sharpness-detector` | image | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `shipping-dimensional-weight-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `silver-zakat-calculator` | islamic | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `sitemap-entry-generator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `sleep-cycle-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `slug-generator` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `social-media-engagement-rate-calculator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `social-media-image-pack` | image | ✅ نجح | مكتبة من CDN | zip 236 KB |  |
| `social-media-image-resizer` | image | ✅ نجح | المتصفح فقط | jpg 71 KB |  |
| `sound-recorder` | audio | ✅ نجح | المتصفح فقط | webm 227 KB |  |
| `speech-to-text` | audio | ✅ نجح | `/api/ai/transcribe` (اختياري) + نموذج من Hugging Face + مكتبة من CDN | text 1 KB | قيمة متوقعة، 3 سيناريوهات |
| `speed-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `sql-formatter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `sri-hash-generator` | security-network | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `standard-deviation-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `standard-error-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `stereo-to-mono-converter` | audio | ✅ نجح | المتصفح فقط | wav 469 KB |  |
| `study-plan-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `subtitle-burn-in` | video | ✅ نجح | مكتبة من CDN | mp4 448 KB |  |
| `svg-blob-generator` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `svg-pattern-generator` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `svg-to-png-converter` | image | ✅ نجح | المتصفح فقط | png 19 KB |  |
| `target-heart-rate-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `tasbeeh-progress-calculator` | islamic | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `tdee-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `temperature-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `text-case-converter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `text-diff-checker` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `text-file-duplicate-line-remover` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `text-file-encoding-normalizer` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `text-file-line-sorter` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `text-file-merger` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `text-reverser` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `text-summarizer` | text | ✅ نجح | `/api/ai/summarize` (اختياري) | نتيجة على الصفحة |  |
| `text-to-handwriting` | text | ✅ نجح | المتصفح فقط | png 9 KB |  |
| `text-watermark` | image | ✅ نجح | المتصفح فقط | jpg 36 KB |  |
| `text-word-wrapper` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `three-dimensional-distance-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `tiff-to-jpg-converter` | image | ✅ نجح | مكتبة من CDN | jpg 31 KB |  |
| `tiff-to-png-converter` | image | ✅ نجح | مكتبة من CDN | png 88 KB |  |
| `tile-calculator` | home-lifestyle | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `time-addition-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `time-duration-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `time-unit-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `timezone-converter` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `tip-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `torque-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `triangle-area-coordinates-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `triangle-centroid-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `triangle-circumradius-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `triangle-inradius-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `trigonometric-functions-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `twitter-card-generator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `two-by-two-matrix-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `two-variable-equation-solver` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `txt-to-pdf` | pdf | ✅ نجح | مكتبة من CDN | pdf 17 KB |  |
| `ulid-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `unicode-code-point-converter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `unix-timestamp-converter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `url-domain-extractor` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `url-encoder-decoder` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `url-extractor` | text | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `url-list-deduplicator` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `url-normalizer` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `url-parser` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `url-query-parameter-remover` | developer | ✅ نجح | المتصفح فقط | text 1 KB |  |
| `url-slug-generator` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `utm-link-builder` | seo | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `uuid-generator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `variance-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `vat-calculator` | finance | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `video-audio-extractor` | video | ✅ نجح | مكتبة من CDN | wav 432 KB |  |
| `video-audio-remover` | video | ✅ نجح | مكتبة من CDN | mp4 1228 KB |  |
| `video-compressor` | video | ✅ نجح | مكتبة من CDN | mp4 798 KB |  |
| `video-contact-sheet-generator` | video | ✅ نجح | المتصفح فقط | jpg 170 KB |  |
| `video-crop` | video | ✅ نجح | مكتبة من CDN | mp4 106 KB |  |
| `video-format-converter` | video | ✅ نجح | مكتبة من CDN | mp4 1007 KB |  |
| `video-frame-sequence-extractor` | video | ✅ نجح | مكتبة من CDN | zip 504 KB |  |
| `video-loop` | video | ✅ نجح | مكتبة من CDN | mp4 1414 KB |  |
| `video-merge` | video | ✅ نجح | مكتبة من CDN | mp4 806 KB |  |
| `video-merge-with-audio` | video | ✅ نجح | مكتبة من CDN | mp4 897 KB |  |
| `video-resizer` | video | ✅ نجح | مكتبة من CDN | mp4 2155 KB |  |
| `video-reverse` | video | ✅ نجح | مكتبة من CDN | mp4 452 KB |  |
| `video-rotate` | video | ✅ نجح | مكتبة من CDN | mp4 421 KB |  |
| `video-speed-changer` | video | ✅ نجح | مكتبة من CDN | mp4 1384 KB |  |
| `video-splitter` | video | ✅ نجح | مكتبة من CDN | zip 554 KB |  |
| `video-thumbnail-extractor` | video | ✅ نجح | المتصفح فقط | jpg 53 KB |  |
| `video-to-gif-converter` | video | ✅ نجح | مكتبة من CDN | gif 405 KB |  |
| `video-trimmer` | video | ✅ نجح | مكتبة من CDN | mp4 1070 KB |  |
| `video-watermark` | video | ✅ نجح | مكتبة من CDN | mp4 189 KB |  |
| `view-exif` | image | ✅ نجح | مكتبة من CDN | نتيجة على الصفحة |  |
| `vocal-remover` | audio | ✅ نجح | مكتبة من CDN | mp3 119 KB |  |
| `voltage-divider-calculator` | engineering | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `volume-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `vowel-consonant-counter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `waist-to-height-ratio-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `waist-to-hip-ratio-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `wallpaper-roll-calculator` | home-lifestyle | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `water-intake-calculator` | health | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `wav-to-mp3-converter` | audio | ✅ نجح | مكتبة من CDN | mp3 79 KB |  |
| `wavelength-frequency-calculator` | engineering | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `wcag-contrast-checker` | color-css | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `webm-to-mp4-converter` | video | ✅ نجح | مكتبة من CDN | mp4 904 KB |  |
| `webp-to-jpg-converter` | image | ✅ نجح | المتصفح فقط | jpg 33 KB |  |
| `webp-to-png-converter` | image | ✅ نجح | المتصفح فقط | png 198 KB |  |
| `website-builder` | developer | ✅ نجح | مكتبة من CDN | zip 6 KB |  |
| `week-number-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `weekend-days-between-dates-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `weight-converter` | converter | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `weighted-average-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `weighted-course-grade-calculator` | student | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `whitespace-cleaner` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `word-compressor` | converter | ✅ نجح | مكتبة من CDN | zip 52 KB |  |
| `word-counter` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `word-frequency-analyzer` | text | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `word-to-html-converter` | converter | ✅ نجح | مكتبة من CDN | html 46 KB |  |
| `word-to-pdf-converter` | pdf | ✅ نجح | مكتبة من CDN | pdf 93 KB |  |
| `word-to-txt-converter` | text | ✅ نجح | مكتبة من CDN | text 1 KB |  |
| `work-hours-calculator` | date-time | ✅ نجح | المتصفح فقط | نتيجة على الصفحة | قيمة متوقعة |
| `xml-compare` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `xml-formatter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `xml-minifier` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `xml-to-json-converter` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `xml-validator` | developer | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `z-score-calculator` | math | ✅ نجح | المتصفح فقط | نتيجة على الصفحة |  |
| `zip-entry-list` | developer | ✅ نجح | مكتبة من CDN | text 1 KB |  |
| `zip-files-creator` | developer | ✅ نجح | مكتبة من CDN | zip 1 KB |  |
| `zip-single-file-extractor` | developer | ✅ نجح | مكتبة من CDN | text 1 KB |  |
<!-- tool-table:end -->
