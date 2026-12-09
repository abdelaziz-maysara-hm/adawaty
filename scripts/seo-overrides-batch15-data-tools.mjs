/** Independently written Arabic/English guides with verified examples. */
export const SEO_OVERRIDES_BATCH15_DATA_TOOLS = {
  "json-array-sorter": {
    "ar": {
      "title": "ترتيب عناصر مصفوفة JSON حسب خاصية | أدواتي",
      "description": "رتّب قائمة كائنات JSON تصاعديًا أو تنازليًا بحسب رقم أو نص في حقل تختاره. نزّل المصفوفة المرتبة.",
      "h1": "ترتيب سجلات JSON باستخدام حقل واحد",
      "introHeading": "طريقة العمل",
      "intro": [
        "إذا أردت ترتيب كائنات المصفوفة حسب قيمة مثل الدرجة، تحدد الأداة ترتيب السجلات دون إعادة تسمية حقولها.",
        "عندما تكون القيمتان قابلتين للتحويل إلى رقم تُقارن رقميًا، وإلا تُقارن كنصوص."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق مصفوفة كائنات.",
            "اكتب اسم الخاصية وحدد الاتجاه ونزّل الناتج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "السجلان n بقيمتي 10 و2 يصبحان 2 ثم 10 تصاعديًا.",
            "الاسمان A وB يصبحان B ثم A تنازليًا."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "يجب أن يكون الجذر مصفوفة.",
            "المقارنة تستخدم اسم خاصية مباشرًا لا مسارًا داخليًا."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تُرتب مفاتيح الكائن؟",
          "a": "لا، ترتيب السجلات فقط."
        },
        {
          "q": "هل 2 قبل 10؟",
          "a": "نعم عند المقارنة الرقمية التصاعدية."
        },
        {
          "q": "هل يمكن ترتيب الاسم؟",
          "a": "نعم، اختر الحقل النصي."
        },
        {
          "q": "هل يغيّر الملف الأصلي؟",
          "a": "لا، يعطي تنزيلًا منفصلًا."
        }
      ]
    },
    "en": {
      "title": "Sort a JSON Array by an Object Property | Adawaty",
      "description": "Sort records by one named field in ascending or descending order. Numeric-looking pairs are compared numerically.",
      "h1": "Reorder JSON records without editing their fields",
      "introHeading": "What this tool does",
      "intro": [
        "Paste an array of objects and choose a direct property, such as a name or score. The array order changes, not the contents of each object.",
        "If both compared values convert to finite numbers, the tool uses numeric ordering; otherwise it compares their text."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the JSON array.",
            "Name the property, choose direction and download the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Records with n of 10 and 2 sort to 2, then 10 in ascending order.",
            "Name values A and B become B, then A in descending order."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The root must be an array.",
            "The sort key is a single property, not a nested path."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it reorder object keys?",
          "a": "No, it reorders array elements."
        },
        {
          "q": "Is 2 less than 10 here?",
          "a": "Yes for numeric comparison."
        },
        {
          "q": "Can I sort names?",
          "a": "Yes, select their property."
        },
        {
          "q": "Does the source file change?",
          "a": "No, the result is a new download."
        }
      ]
    }
  },
  "json-key-sorter": {
    "ar": {
      "title": "ترتيب أسماء مفاتيح JSON دون فرز المصفوفات | أدواتي",
      "description": "أعد كتابة JSON بمفاتيح مرتبة داخل الكائنات الداخلية والخارجية، مع الحفاظ على ترتيب عناصر المصفوفة.",
      "h1": "ترتيب المفاتيح لتسهيل مقارنة المستندات",
      "introHeading": "طريقة العمل",
      "intro": [
        "تُعاد كتابة الكائنات بمفاتيح مرتبة في كل مستوى. ينفع ذلك عند مقارنة نسختين فيهما نفس المفاتيح بترتيب مختلف.",
        "تُعالَج الكائنات داخل المصفوفات أيضًا، لكن ترتيب السجلات داخل المصفوفة لا يتغير."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق JSON صالحًا.",
            "شغّل الترتيب وانسخ الصيغة المعاد تنسيقها."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "مفتاح a يظهر قبل z في المثال المتداخل.",
            "المفتاح b داخل a يظهر قبل y."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "ترتيب المفاتيح العددية الشكل قد يتبع قواعد JavaScript عند الإخراج.",
            "لا يُستخدم لفرز قيم مصفوفة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يعمل داخل الكائنات المتداخلة؟",
          "a": "نعم."
        },
        {
          "q": "هل يغير القيم؟",
          "a": "لا، يعيد كتابة البنية بالتنسيق الجديد."
        },
        {
          "q": "هل يرتب كل سجل داخل مصفوفة؟",
          "a": "يرتب مفاتيحه لكن لا يبدل موضعه."
        },
        {
          "q": "هل يقبل تعليقات JSON؟",
          "a": "لا، يلزم JSON صالح."
        }
      ]
    },
    "en": {
      "title": "Sort JSON Object Keys Recursively | Adawaty",
      "description": "Reorder keys in nested JSON objects without sorting array entries. Copy the reformatted output for easier comparison.",
      "h1": "Normalize the order of object keys",
      "introHeading": "What this tool does",
      "intro": [
        "The tool sorts keys throughout a JSON value, including inside objects contained in arrays.",
        "Array elements remain in their original sequence. This is key ordering rather than sorting records by a field."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste valid JSON.",
            "Generate and copy the reformatted value."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "In the nested example, a comes before z.",
            "Within a, b comes before y."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Integer-like keys can follow JavaScript serialization order.",
            "Use the array sorter to change record order."
          ]
        }
      ],
      "faq": [
        {
          "q": "Are nested objects included?",
          "a": "Yes, traversal is recursive."
        },
        {
          "q": "Does it sort the array itself?",
          "a": "No."
        },
        {
          "q": "Can it fix invalid JSON?",
          "a": "No, input must parse first."
        },
        {
          "q": "Does it preserve the original indentation?",
          "a": "No, it serializes with its own indentation."
        }
      ]
    }
  },
  "json-merge": {
    "ar": {
      "title": "دمج كائني JSON مع إلحاق المصفوفات | أدواتي",
      "description": "ادمج بيانات أساسية وإضافية. الكائنات المتداخلة تتجمع والمصفوفات تتصل وعند اختلاف النوع تفوز القيمة الثانية.",
      "h1": "قواعد دمج JSON عند تعارض الحقول",
      "introHeading": "طريقة العمل",
      "intro": [
        "إذا كان لكل طرف كائن تحت المفتاح نفسه، تدمج الأداة مفاتيحهما داخليًا. وعند وجود مصفوفتين تُلحَق الثانية بالأولى.",
        "في غير ذلك يستبدل المدخل الإضافي قيمة المدخل الأساسي، حتى إذا كانت القيمة الثانية null."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق JSON الأساسي في الحقل الأول.",
            "أدخل JSON الإضافي وراجع نتيجة الدمج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "القائمتان [1] و[2] تحت اسم واحد تنتجان [1,2].",
            "إذا كان x مصفوفة أولًا ثم null، يظهر x بالقيمة null."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تُحذف العناصر المتكررة من دمج المصفوفات.",
            "لا يفرض النموذج مخططًا لقيم JSON."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تحفظ المفاتيح المختلفة؟",
          "a": "نعم عند دمج كائنين."
        },
        {
          "q": "أي قيمة تفوز عند التعارض؟",
          "a": "القيمة الثانية إلا في قواعد دمج الكائنات والمصفوفات."
        },
        {
          "q": "هل يعد null حذفًا؟",
          "a": "لا، تبقى قيمة null صراحةً."
        },
        {
          "q": "هل يُدمج كل عنصر مصفوفة بنظيره؟",
          "a": "لا، المصفوفتان تُلحَقان."
        }
      ]
    },
    "en": {
      "title": "Merge JSON Objects and Concatenate Arrays | Adawaty",
      "description": "Combine base and overlay JSON. Nested objects merge, arrays concatenate, and other conflicts take the overlay value.",
      "h1": "Overlay a second JSON value onto a base",
      "introHeading": "What this tool does",
      "intro": [
        "Object-to-object merging applies recursively. Array-to-array merging appends the overlay items after the base items instead of matching indices.",
        "For other collisions, the overlay value replaces the base value. The order of inputs therefore matters."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the base JSON in the first box.",
            "Paste the overlay in the second box and inspect the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Arrays [1] and [2] at the same property become [1,2].",
            "A later null replaces an earlier array at x."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not remove duplicate array items.",
            "It does not validate the output against a schema."
          ]
        }
      ],
      "faq": [
        {
          "q": "Do nested properties merge?",
          "a": "Yes, when both values at that key are objects."
        },
        {
          "q": "What if the types differ?",
          "a": "The overlay value wins."
        },
        {
          "q": "Does null erase the key?",
          "a": "No, the key can remain with a null value."
        },
        {
          "q": "Are arrays merged by index?",
          "a": "No, they are concatenated."
        }
      ]
    }
  },
  "json-minifier": {
    "ar": {
      "title": "تصغير JSON دون حذف الفراغ داخل النصوص | أدواتي",
      "description": "أزل التنسيق الزائد من JSON صالح. تبقى المسافات التي هي جزء من قيمة نصية، وتظهر أحرف التوفير.",
      "h1": "إعادة كتابة JSON في صيغة مضغوطة",
      "introHeading": "طريقة العمل",
      "intro": [
        "تحلل الأداة المدخل ثم تعيد تسلسله بلا تباعد للتنسيق مثل المسافات خارج القيم والأسطر الزائدة.",
        "هذا يقلل حجم النص، لا يغير الفراغات التي تنتمي إلى سلسلة نصية قيمتها one two مثلًا."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق JSON صالحًا.",
            "شغّل التصغير وانسخ النص المضغوط."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "[ 1, 2, 3 ] تصبح [1,2,3].",
            "الفراغ في one two يبقى داخل القيمة النصية."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "ليس ضغط ZIP أو gzip.",
            "قد يتغير تمثيل بعض القيم عند تحليلها وإعادة كتابتها."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يحذف المسافة داخل جملة؟",
          "a": "لا، تبقى جزءًا من قيمة النص."
        },
        {
          "q": "هل يدعم تعليقًا داخل JSON؟",
          "a": "لا، المدخل يجب أن يكون JSON صالحًا."
        },
        {
          "q": "هل يعرض حجم البايت؟",
          "a": "يعرض فرق عدد المحارف."
        },
        {
          "q": "هل يخرج ملفًا مضغوطًا؟",
          "a": "لا، يعطي نص JSON أقصر."
        }
      ]
    },
    "en": {
      "title": "Minify JSON Without Removing String Spaces | Adawaty",
      "description": "Remove formatting whitespace from valid JSON while keeping spaces inside strings. See the number of characters saved.",
      "h1": "Reserialize a JSON value as compact text",
      "introHeading": "What this tool does",
      "intro": [
        "The minifier parses JSON before writing it without extra indentation or line breaks. Whitespace that belongs to a string is not formatting.",
        "Copy the result for places where a compact JSON representation is useful."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste valid JSON.",
            "Minify and copy the compact output."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "[ 1, 2, 3 ] becomes [1,2,3].",
            "The space in one two remains part of the text value."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This does not produce a compressed archive.",
            "Parsing and serialization may normalize how values are written."
          ]
        }
      ],
      "faq": [
        {
          "q": "Are spaces within strings removed?",
          "a": "No."
        },
        {
          "q": "Does it fix malformed JSON?",
          "a": "No, it must parse first."
        },
        {
          "q": "Is the savings measured in bytes?",
          "a": "The displayed count is character savings."
        },
        {
          "q": "Will it output a ZIP?",
          "a": "No, just compact JSON text."
        }
      ]
    }
  },
  "json-property-remover": {
    "ar": {
      "title": "حذف خاصية مباشرة من كائنات JSON | أدواتي",
      "description": "احذف مفتاحًا بالاسم من كائن أو من كل كائن مباشر في مصفوفة. لا تحذف الأداة الحقول المتداخلة تلقائيًا.",
      "h1": "إزالة حقل من مستوى واحد",
      "introHeading": "طريقة العمل",
      "intro": [
        "تبحث الأداة عن الاسم المطابق مباشرة داخل الكائن أو كل سجل كائن في المصفوفة الأساسية.",
        "لا تتوغل في الكائنات الداخلية. افحص المثال قبل الاعتماد على إزالة بيانات لا تريد مشاركتها."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق JSON.",
            "اكتب اسم الحقل ثم نزّل النتيجة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "حذف note من سجلين يترك name في كلّ منهما.",
            "تبقى note داخل nested عند حذفها من الكائن الخارجي."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "المطابقة حرفية للاسم.",
            "ليست أداة تعمية شاملة للبيانات الحساسة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تحذف الحقول المتداخلة؟",
          "a": "لا، تزيل الخاصية المباشرة فقط."
        },
        {
          "q": "هل يتغير ملفي الأصلي؟",
          "a": "لا."
        },
        {
          "q": "هل يجب وضع مسار؟",
          "a": "أدخل اسم المفتاح فقط."
        },
        {
          "q": "هل تتأثر الحقول الأخرى؟",
          "a": "تبقى الحقول التي لا تطابق الاسم."
        }
      ]
    },
    "en": {
      "title": "Remove a Named Property from JSON Records | Adawaty",
      "description": "Delete one direct field from a JSON object or each object in a root array. Nested occurrences are not removed.",
      "h1": "Drop a field at the immediate record level",
      "introHeading": "What this tool does",
      "intro": [
        "Enter a property name to remove from the object you paste or from the direct object elements of a top-level array.",
        "The download is separate from your source. Check nested values manually when preparing data to share."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste valid JSON.",
            "Enter the exact field name and download the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Removing note from two records leaves their name entries.",
            "Removing a top-level note leaves the note property inside nested."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not recursively scrub descendants.",
            "Do not treat this as comprehensive redaction."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I use a dotted property path?",
          "a": "No, it matches a direct name."
        },
        {
          "q": "Are nested keys modified?",
          "a": "No."
        },
        {
          "q": "Will it modify my original file?",
          "a": "No, you receive a new result."
        },
        {
          "q": "Does it remove other fields?",
          "a": "Only an exact match is removed."
        }
      ]
    }
  },
  "json-validator": {
    "ar": {
      "title": "التحقق من صيغة JSON ومعرفة نوع الجذر | أدواتي",
      "description": "اختبر قابلية تحليل JSON واعرف نوع القيمة الأساسية وعدد العناصر. لا يشمل الفحص قواعد مخططك.",
      "h1": "فحص بناء JSON قبل استخدامه",
      "introHeading": "طريقة العمل",
      "intro": [
        "تجرب الأداة قراءة النص بقواعد JSON. عند النجاح تعرض نوع الجذر وتعداد العناصر بدل تعديل النص.",
        "هذا فحص للصيغة، وليس إثباتًا أن البيانات توافق الشروط التي يتوقعها تطبيق آخر."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق JSON المراد التحقق منه.",
            "اضغط الفحص واقرأ النوع أو رسالة الخطأ."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "[1,2,3] مصفوفة صحيحة بثلاثة عناصر.",
            "null قيمة JSON صحيحة ونوعها null."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا توجد مقارنة مع JSON Schema.",
            "لا تعالج الأداة الأخطاء تلقائيًا."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل كل JSON كائن أو مصفوفة؟",
          "a": "لا، null مثلًا قيمة صالحة أيضًا."
        },
        {
          "q": "هل يصلح بنية تفتقد حقلاً مطلوبًا؟",
          "a": "لا، الصلاحية هنا نحوية."
        },
        {
          "q": "هل ينسق النص؟",
          "a": "لا، يعرض تقريرًا موجزًا."
        },
        {
          "q": "ماذا عن التعليقات؟",
          "a": "صيغة JSON المستخدمة لا تقبلها."
        }
      ]
    },
    "en": {
      "title": "Validate JSON Syntax and Inspect the Root | Adawaty",
      "description": "Check whether a pasted value parses as JSON. See its root type and item count; this is not schema validation.",
      "h1": "Check the format before consuming JSON",
      "introHeading": "What this tool does",
      "intro": [
        "The validator attempts to parse your input and displays a summary when it succeeds, including the root type and item count.",
        "Valid syntax does not tell you whether the value meets a particular application’s requirements."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the value you want to check.",
            "Run validation and read the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "[1,2,3] is a valid array with three items.",
            "null is valid JSON and is identified as null."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not enforce schema rules.",
            "It does not repair malformed input."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can JSON be just null?",
          "a": "Yes."
        },
        {
          "q": "Does it check required fields?",
          "a": "No, only parseability."
        },
        {
          "q": "Will it format the document?",
          "a": "No, it displays a result summary."
        },
        {
          "q": "Are comments accepted?",
          "a": "No, ordinary JSON does not allow comments."
        }
      ]
    }
  },
  "json-string-escaper": {
    "ar": {
      "title": "ترميز محتوى سلسلة JSON وفك ترميزه | أدواتي",
      "description": "حوّل السطر الجديد والاقتباسات إلى تمثيل JSON لسلسلة أو اعكس العملية. الناتج لا يتضمن الاقتباسين الخارجيين.",
      "h1": "تحويل نص إلى محتوى سلسلة JSON",
      "introHeading": "طريقة العمل",
      "intro": [
        "في وضع الترميز، يهيئ الموقع محتوى النص ليظهر داخل سلسلة JSON، مثل كتابة السطر الجديد بالتسلسل المناسب.",
        "في وضع الفك، يجب أن يلائم المدخل محتويات السلسلة دون علامات الاقتباس التي تحيط بها."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر الترميز أو الفك.",
            "أدخل النص بحسب الوضع وانسخ الناتج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "سطر جديد داخل النص يظهر كنمط \\n في وضع الترميز.",
            "فك تسلسل \\n يعيد فاصل السطر."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "النموذج لسلسلة لا لمستند JSON كامل.",
            "الترميز غير الصحيح في وضع الفك يُرفض."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يضيف علامات اقتباس خارجية؟",
          "a": "لا."
        },
        {
          "q": "هل أضع اقتباسين خارجيين عند الفك؟",
          "a": "لا، ألصق المحتوى المرمز وحده."
        },
        {
          "q": "هل يحلل كائنًا؟",
          "a": "لا، يعالج محتوى سلسلة."
        },
        {
          "q": "هل تعود الأسطر الجديدة عند الفك؟",
          "a": "نعم عند كتابة التسلسل الصحيح."
        }
      ]
    },
    "en": {
      "title": "Escape or Unescape JSON String Content | Adawaty",
      "description": "Turn line breaks and quotes into JSON string escapes, or restore them. The form uses string content without outer quotation marks.",
      "h1": "Transform text into the contents of a JSON string",
      "introHeading": "What this tool does",
      "intro": [
        "The escape mode builds the inner text of a JSON string. Newlines and quotes get their usual escape sequences.",
        "Unescape expects that inner content without its surrounding quotes, then restores the original characters when the escapes are valid."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select Escape or Unescape.",
            "Paste input for the chosen mode and copy the output."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A line break becomes the two-character sequence \\n.",
            "Unescaping that sequence returns an actual line break."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This is for string content, not an entire JSON object.",
            "Malformed escaped content is rejected in Unescape mode."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it add outer quotes?",
          "a": "No, the escape output is the inner content."
        },
        {
          "q": "Should I include them when unescaping?",
          "a": "No, pass the contents only."
        },
        {
          "q": "Does it fix invalid JSON objects?",
          "a": "No."
        },
        {
          "q": "Are actual line breaks restored?",
          "a": "Yes, from valid newline escapes."
        }
      ]
    }
  },
  "javascript-string-escape-tool": {
    "ar": {
      "title": "ترميز اقتباسات وأسطر سلسلة JavaScript | أدواتي",
      "description": "جهّز محتوى سلسلة نصية عادية بترميز علامتي الاقتباس وفواصل الأسطر والشرطة العكسية. لا ينفذ الموقع الشيفرة.",
      "h1": "إعداد نص داخل سلسلة JavaScript عادية",
      "introHeading": "طريقة العمل",
      "intro": [
        "تُكتب بعض المحارف بشكل مُهَرَّب حتى تبقى جزءًا من السلسلة النصية، ومنها الاقتباسات والشرطات العكسية.",
        "يعرض المولد المحتوى وحده دون المحددات الخارجية. لا يكتب تعبير قالب أو ينفذ النص."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق النص الأصلي.",
            "شغّل الترميز وراجع موضع استخدام الناتج في برنامجك."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الفاصلة العليا في it's تُسبق بشرطة عكسية.",
            "فاصل السطر الحقيقي يظهر بالتسلسل \\n."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تستعمله أداة أمان لجميع سياقات HTML.",
            "لا يجهّز الناتج لاستخدامه كنص قالب بين العلامات المعكوسة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل ينفذ JavaScript؟",
          "a": "لا، يحول نصًا فقط."
        },
        {
          "q": "هل يضيف اقتباسين خارجيين؟",
          "a": "لا."
        },
        {
          "q": "هل يدعم فك الترميز؟",
          "a": "لا، هذه الصفحة للترميز."
        },
        {
          "q": "هل يصلح لكل موضع إدخال؟",
          "a": "لا، يتوقف الترميز المناسب على السياق."
        }
      ]
    },
    "en": {
      "title": "Escape JavaScript String Quotes and Line Breaks | Adawaty",
      "description": "Prepare the contents of an ordinary JavaScript string by escaping quotes, backslashes and line breaks. It does not run code.",
      "h1": "Prepare text for an ordinary quoted string",
      "introHeading": "What this tool does",
      "intro": [
        "The tool makes common special characters visible as escape sequences for an ordinary quoted string.",
        "It outputs the contents without surrounding delimiters. Review the context before using it in code."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the text to transform.",
            "Copy the escaped output and choose the right context yourself."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The apostrophe in it's receives a backslash.",
            "An actual line break is represented as \\n."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It is not general HTML sanitization.",
            "It does not prepare backtick template expressions."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it execute JavaScript?",
          "a": "No, it only works on text."
        },
        {
          "q": "Does it add outer quotes?",
          "a": "No."
        },
        {
          "q": "Can it decode strings?",
          "a": "Not on this page."
        },
        {
          "q": "Can I use the result in any context?",
          "a": "No. Review whether it is an ordinary quoted string context."
        }
      ]
    }
  },
  "query-string-parser": {
    "ar": {
      "title": "تحليل معاملات رابط إلى JSON | أدواتي",
      "description": "اقرأ استعلام URL في كائن JSON مع تحويل المعاملات المتكررة إلى مصفوفة وفك ترميز القيم.",
      "h1": "تحويل استعلام رابط إلى بيانات قابلة للقراءة",
      "introHeading": "طريقة العمل",
      "intro": [
        "تقرأ الأداة الاستعلام من رابط كامل يحتوي على ? أو من النص الخاص بالمعاملات مباشرة.",
        "إذا تكرر اسم المعامل، تُجمَع قيمه في مصفوفة بدلاً من إسقاط قيمة سابقة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق رابطًا فيه استعلام أو اكتب معاملاته وحدها.",
            "شغّل التحليل واقرأ كائن JSON."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "tag=a&tag=b يعطي tag بالمصفوفة [\"a\",\"b\"].",
            "x=%26 تصبح قيمته &، وempty= تصبح قيمته نصًا فارغًا."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "القيم نصوص ولا يحولها النموذج إلى أرقام.",
            "لا تزور الأداة الرابط أو تختبره."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يحتفظ بالمعاملات المتكررة؟",
          "a": "نعم، كمصفوفة قيم."
        },
        {
          "q": "هل يقبل الاستعلام دون رابط كامل؟",
          "a": "نعم."
        },
        {
          "q": "هل يتحول %26 إلى & داخل القيمة؟",
          "a": "نعم."
        },
        {
          "q": "هل ينشئ اتصالًا؟",
          "a": "لا، يحلل النص فقط."
        }
      ]
    },
    "en": {
      "title": "Parse URL Query Parameters into JSON | Adawaty",
      "description": "Read a query or a full URL with a query. Repeated keys become arrays and encoded characters are decoded.",
      "h1": "Turn an address query into readable fields",
      "introHeading": "What this tool does",
      "intro": [
        "Paste the query alone or a complete URL that contains a question-mark query separator. In a full URL, its fragment is not interpreted as a parameter.",
        "Repeated names retain their values in one array so you can see what the input contained."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the query text or URL.",
            "Parse and inspect the JSON object."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "tag=a&tag=b becomes a tag array containing a and b.",
            "x=%26 decodes to an ampersand, while empty= remains an empty string."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Values remain strings.",
            "The tool does not open the URL."
          ]
        }
      ],
      "faq": [
        {
          "q": "Do I lose repeated keys?",
          "a": "No, each repeat is added to the array."
        },
        {
          "q": "Can I skip the URL prefix?",
          "a": "Yes, query text is enough."
        },
        {
          "q": "Will 95 become a number?",
          "a": "No, it stays text."
        },
        {
          "q": "Does it test the link?",
          "a": "No, it reads the text offline."
        }
      ]
    }
  },
  "regex-escape-tool": {
    "ar": {
      "title": "ترميز الرموز الخاصة في تعبير نمطي حرفي | أدواتي",
      "description": "أضف الشرطة العكسية قبل الرموز الخاصة عندما تريد مطابقتها كنص حرفي في نمط JavaScript.",
      "h1": "تطابق النص بدل تفسير رموز النمط",
      "introHeading": "طريقة العمل",
      "intro": [
        "قد تعني النقطة وعلامة الجمع شيئًا مختلفًا عند كتابتهما داخل تعبير نمطي. يجهز المحول النص لمعاملته بصورة حرفية في موضع النمط العادي.",
        "يعرض الناتج كمقطع يمكنك دمجه مع باقي النمط، ولا يشغّل المقارنة بنفسه."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق النص الحرفي.",
            "انسخ الرموز بعد الترميز إلى المكان المناسب في النمط."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "في $10.00 تُسبق علامة الدولار والنقطة بشرطة عكسية.",
            "في a+b? تُرمَّز علامتا الجمع والاستفهام."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "ليس جميع سياقات النمط أو سلسلة المصدر متطابقة.",
            "لا يضيف محددات النمط الخارجية."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يفحص المطابقات؟",
          "a": "لا، وظيفته الترميز فقط."
        },
        {
          "q": "هل تصبح النقطة حرفية؟",
          "a": "نعم في موضع النمط المعتاد."
        },
        {
          "q": "هل يضيف شرطتي /؟",
          "a": "لا."
        },
        {
          "q": "هل ينتج سلسلة كاملة من JavaScript؟",
          "a": "لا، راجع الاقتباسات في سياق الكود على حدة."
        }
      ]
    },
    "en": {
      "title": "Escape Literal Text for a Regex Pattern | Adawaty",
      "description": "Add backslashes before special regex characters so a text fragment can be matched literally in an ordinary pattern.",
      "h1": "Prepare a literal fragment for a regular expression",
      "introHeading": "What this tool does",
      "intro": [
        "Symbols such as a period can take on a pattern meaning. This tool escapes common metacharacters so they can be used literally.",
        "The result is a pattern fragment, not a complete JavaScript statement or a test run."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the characters you want to match literally.",
            "Copy the escaped fragment into the appropriate place in your pattern."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "In $10.00, the dollar sign and period receive backslashes.",
            "In a+b?, both plus and question mark are escaped."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This does not add pattern delimiters.",
            "Check any additional escaping required by your embedding context."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it test the expression?",
          "a": "No, use the pattern tester for that."
        },
        {
          "q": "Will the period be literal?",
          "a": "Yes in an ordinary pattern position."
        },
        {
          "q": "Does it wrap the result in slashes?",
          "a": "No."
        },
        {
          "q": "Does it create a full JavaScript string?",
          "a": "No, it supplies pattern text."
        }
      ]
    }
  },
  "regex-tester": {
    "ar": {
      "title": "اختبار تعبير نمطي على نص تجريبي | أدواتي",
      "description": "جرّب نمط JavaScript على نص لديك. يعرض الموقع عدد المطابقات ومواضعها ومجموعات الالتقاط.",
      "h1": "معاينة ما يلتقطه تعبير نمطي",
      "introHeading": "طريقة العمل",
      "intro": [
        "اكتب النمط وأعلامه ثم اختبره على عينة قصيرة. تعرض الأداة الكلمات المطابقة وموضع بدايتها في العينة.",
        "إذا كان النمط يحتوي مجموعات التقاط، تظهر قيمها بجوار المطابقة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل النمط والأعلام المناسبة.",
            "ألصق نصًا تجريبيًا وشغّل الاختبار."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "النمط (cat) مع العلم i يجد Cat وcat في Cat dog cat.",
            "النمط dog لا يجد شيئًا في النص cat."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "تستخدم الأداة صيغة JavaScript لا كل محركات الأنماط.",
            "الغرض إحصاء المطابقات وليس استبدال النص."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يعرض أول تطابق فقط؟",
          "a": "لا، يجمع الأداة كل المطابقات."
        },
        {
          "q": "تحسّس الحالة اختياري؟",
          "a": "نعم، اختر العلم i لتجاهلها."
        },
        {
          "q": "هل يظهر موضع البداية؟",
          "a": "نعم، من بداية النص بترقيم يبدأ من صفر."
        },
        {
          "q": "هل يحرر النص المدخل؟",
          "a": "لا، يعرض المطابقات."
        }
      ]
    },
    "en": {
      "title": "Test a JavaScript Regex on Sample Text | Adawaty",
      "description": "Check the matches, start indexes and capture groups for a regular expression on a short sample you provide.",
      "h1": "Inspect matches against a small text sample",
      "introHeading": "What this tool does",
      "intro": [
        "Enter a JavaScript regular expression and any flags you need, then provide a representative sample. The tool lists matching text and where it begins.",
        "If the expression has capture groups, the captured strings appear with the matches."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the pattern and any flags.",
            "Paste sample text and run the test."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Pattern (cat) with i matches Cat and cat in Cat dog cat.",
            "Pattern dog finds nothing in cat."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The syntax is JavaScript regular expressions.",
            "The tool does not replace the matches in your source."
          ]
        }
      ],
      "faq": [
        {
          "q": "Will it list all matches?",
          "a": "Yes, it collects the matches across the sample."
        },
        {
          "q": "Can matching ignore case?",
          "a": "Yes, use i."
        },
        {
          "q": "Are positions counted from zero?",
          "a": "Yes."
        },
        {
          "q": "Will it edit my source text?",
          "a": "No, it reports matches."
        }
      ]
    }
  },
  "semver-calculator": {
    "ar": {
      "title": "مقارنة إصدارين وفق Semantic Versioning | أدواتي",
      "description": "اعرف أي الإصدارين أعلى بالأسبقية، مع مراعاة نسخة ما قبل الإصدار وعدم استخدام لاحقة البناء للمفاضلة.",
      "h1": "قراءة أسبقية أرقام الإصدارات",
      "introHeading": "طريقة العمل",
      "intro": [
        "تقارن الأداة القيمتين كما في نظام major.minor.patch، ثم تستخدم معلومات النسخة التجريبية عند الحاجة.",
        "إضافة معلومات بناء مختلفة لا تكفي لإعطاء نسخة أسبقية أعلى على الأخرى."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب الإصدار في الحقل A.",
            "اكتب الإصدار الثاني في B واقرأ رمز المقارنة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "1.4.0 أعلى من 1.4.0-beta.1.",
            "2.3.4+one و2.3.4+two لهما الأسبقية نفسها."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تقارن الأداة تاريخ النشر.",
            "لا تحل قيود حزم مثل مدى إصدارات مسموح."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تصلح مقارنة إصدار تجريبي؟",
          "a": "نعم، كما في beta.1."
        },
        {
          "q": "ماذا تعني =؟",
          "a": "الأسبقية متساوية، وليس بالضرورة النص نفسه."
        },
        {
          "q": "هل تتحقق من الثغرات؟",
          "a": "لا، ترتيب إصدارات فقط."
        },
        {
          "q": "هل تقبل مدى إصدارات؟",
          "a": "لا، أدخل إصدارين محددين."
        }
      ]
    },
    "en": {
      "title": "Compare Two Semantic Version Numbers | Adawaty",
      "description": "Compare release precedence between two concrete versions. A normal release outranks its prerelease and build labels do not change precedence.",
      "h1": "Find which version has higher precedence",
      "introHeading": "What this tool does",
      "intro": [
        "SemVer compares major, minor and patch numbers and then considers prerelease labels. The output tells you which of the two inputs comes later in precedence.",
        "The display can show equality for different build labels, since those labels are not precedence rules."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter version A.",
            "Enter version B and read the comparison symbol."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "1.4.0 has greater precedence than 1.4.0-beta.1.",
            "2.3.4+one and 2.3.4+two compare equal."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not look up release dates or changes.",
            "It does not resolve ranges or choose dependencies."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I compare beta releases?",
          "a": "Yes, use a concrete prerelease version."
        },
        {
          "q": "Why can different strings compare equal?",
          "a": "Their build labels may differ while precedence is unchanged."
        },
        {
          "q": "Does this audit a release?",
          "a": "No, it compares version notation only."
        },
        {
          "q": "Do ranges work?",
          "a": "Enter two actual versions."
        }
      ]
    }
  },
  "cron-expression-builder": {
    "ar": {
      "title": "بناء تعبير Cron من خمسة حقول | أدواتي",
      "description": "اجمع حقول الدقيقة والساعة واليوم والشهر ويوم الأسبوع في تعبير Cron تقليدي، وراجع التوافق قبل الاستخدام.",
      "h1": "تجميع صيغة الجدولة من حقول مستقلة",
      "introHeading": "طريقة العمل",
      "intro": [
        "يحتفظ النموذج بترتيب الحقول الخمسة لئلا تحتاج إلى حفظ أي خانة تخص الساعة أو يوم الأسبوع.",
        "التحقق من المحارف لا يكفي لإثبات أن المجدول يقبل النطاق أو الصيغة؛ راجع نظامك."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل القيم من الدقيقة إلى يوم الأسبوع.",
            "انسخ التعبير وراجعه في المجدول الذي سيستخدمه."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الحقول 0 و9 و* و* و1-5 تنتج 0 9 * * 1-5.",
            "اختيار */15 لخانة الدقيقة مع نجوم لبقية الحقول ينتج */15 * * * *."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "يتحقق النموذج من مجموعة المحارف فقط.",
            "لا يوجد حقل ثوانٍ أو جدول زمني فعلي."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يشغل وظيفة مجدولة؟",
          "a": "لا، يكتب التعبير فقط."
        },
        {
          "q": "هل يقبل أسماء الأيام؟",
          "a": "لا في الحقول الحالية."
        },
        {
          "q": "هل يتحقق من مدى الدقائق؟",
          "a": "عليك التأكد من النطاق في مجدولك."
        },
        {
          "q": "كم حقلًا يخرج؟",
          "a": "خمسة حقول."
        }
      ]
    },
    "en": {
      "title": "Five-Field Cron Expression Builder | Adawaty",
      "description": "Assemble a five-field cron expression from separate minute, hour, day, month and weekday inputs.",
      "h1": "Join cron fields in the correct order",
      "introHeading": "What this tool does",
      "intro": [
        "Use the form when you want to place each schedule value in its own labeled field rather than count columns by hand.",
        "The output is a text expression. The tool checks characters, not all ranges and scheduler-specific rules."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter each field from minute through weekday.",
            "Copy the expression and check it in the scheduler you intend to use."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Inputs 0, 9, *, * and 1-5 produce 0 9 * * 1-5.",
            "A minute value of */15 plus four wildcards gives */15 * * * *."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The form does not include seconds.",
            "Ranges and exact scheduler behavior still need review."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it schedule a task?",
          "a": "No, it builds the text expression only."
        },
        {
          "q": "Can I enter weekday names?",
          "a": "Not in this form."
        },
        {
          "q": "Does it catch every invalid range?",
          "a": "No, check ranges separately."
        },
        {
          "q": "How many fields does it output?",
          "a": "Five."
        }
      ]
    }
  },
  "cron-expression-parser": {
    "ar": {
      "title": "شرح تعبير Cron من خمسة حقول | أدواتي",
      "description": "اقرأ وصفًا موجزًا لحقول تعبير Cron تقليدي. الأداة لا تحسب مواعيد التشغيل المقبلة أو تدير مهمة.",
      "h1": "قراءة مكونات جدول Cron",
      "introHeading": "طريقة العمل",
      "intro": [
        "يفكك النموذج التعبير إلى دقيقة وساعة ويوم وشهر ويوم أسبوع، ثم يعرض أوصافها معًا.",
        "قد تظهر قيمة رقمية مختصرة بدل عبارة زمنية كاملة؛ استخدم النتيجة كوسيلة قراءة لا إثباتًا لوقت التنفيذ."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق تعبيرًا بخمسة حقول مفصولة بمسافات.",
            "راجع وصف الحقول ثم تحقق من إعداد المجدول."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "*/15 * * * * يعرض وصفًا لكل 15 دقيقة ولكل ساعة.",
            "0 9 * * 1-5 يُظهر قيمتي 0 و9 وأيام الاثنين إلى الجمعة."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يدعم صيغ الثواني المكونة من ستة حقول.",
            "لا يحسب المنطقة الزمنية أو التواريخ المقبلة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يعرض وقت التشغيل القادم؟",
          "a": "لا، يشرح الحقول فقط."
        },
        {
          "q": "هل يبدأ التعبير بالثواني؟",
          "a": "لا، بالدقيقة."
        },
        {
          "q": "هل يجري تحققًا كاملًا من التعبير؟",
          "a": "لا، يلزم التحقق ضمن مجدولك."
        },
        {
          "q": "هل يشغل الأوامر؟",
          "a": "لا."
        }
      ]
    },
    "en": {
      "title": "Explain a Five-Field Cron Expression | Adawaty",
      "description": "Read a concise description of a traditional five-field cron expression. It does not calculate the next run or schedule anything.",
      "h1": "Read a schedule one cron field at a time",
      "introHeading": "What this tool does",
      "intro": [
        "The tool splits the expression into minute, hour, day, month and weekday fields and displays brief descriptions.",
        "Some literal fields appear as their numbers. Treat this as a reading aid, not as confirmation when a specific job will execute."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste five whitespace-separated fields.",
            "Read the descriptions and verify behavior in your scheduler."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "*/15 * * * * shows every 15 minutes and every hour.",
            "0 9 * * 1-5 shows 0, 9 and Mon–Fri."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not support a separate seconds field.",
            "It does not infer your scheduler’s time zone or preview future dates."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I see the next run timestamp?",
          "a": "No, only field descriptions."
        },
        {
          "q": "Do I start with seconds?",
          "a": "No, minutes come first."
        },
        {
          "q": "Does it perform complete validation?",
          "a": "No, consult your scheduler."
        },
        {
          "q": "Will it run a command?",
          "a": "No, it reads schedule text only."
        }
      ]
    }
  },
  "csv-header-renamer": {
    "ar": {
      "title": "تغيير اسم عنوان عمود في CSV | أدواتي",
      "description": "غيّر عنوان عمود واحد في الصف الأول، مع الحفاظ على الصفوف التالية. اختر الفاصل ورقم العمود.",
      "h1": "إعادة تسمية حقل في الصف الأول",
      "introHeading": "طريقة العمل",
      "intro": [
        "تقرأ الأداة الصف الأول باعتباره عناوين. بعد اختيار رقم العمود، تكتب الاسم الجديد في تلك الخانة فقط.",
        "يمكن استخدام الفاصلة أو فاصل آخر وفق نوع النص الذي ألصقته."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق البيانات واختر الفاصل.",
            "ضع رقم العمود بدءًا من 1 واكتب الاسم الجديد ثم نزّل الناتج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الصف name,city يصبح full_name,city عند اختيار العمود الأول.",
            "في id;city يمكن استبدال العنوان الثاني بـtown مع الفاصلة المنقوطة."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الاسم الجديد لا يُطبَّق على بقية الصفوف.",
            "قد تختلف علامات الاقتباس والتباعد عند إعادة كتابة الجدول."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يبدأ رقم العمود من صفر؟",
          "a": "لا، يبدأ من 1."
        },
        {
          "q": "هل يجب وجود عنوان؟",
          "a": "نعم، الصف الأول مخصص للعناوين."
        },
        {
          "q": "هل يغيّر اسم القاهرة في الصفوف؟",
          "a": "لا، يعدّل رأس العمود فقط."
        },
        {
          "q": "هل يقبل الفاصلة المنقوطة؟",
          "a": "نعم، اخترها صراحة."
        }
      ]
    },
    "en": {
      "title": "Rename One CSV Column Header | Adawaty",
      "description": "Rename one field in the first row of pasted CSV. Pick a delimiter and a 1-based column position before downloading.",
      "h1": "Change a header without editing the data rows",
      "introHeading": "What this tool does",
      "intro": [
        "The first row is treated as the header. The tool replaces one selected cell there and rewrites the rest of the table.",
        "Choose your actual input delimiter so the correct column is recognized before renaming it."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste your data and choose the delimiter.",
            "Enter a column number starting at one and its new name."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Rename the first field in name,city to get full_name,city.",
            "With semicolon input, id;city can become id;town."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Only the header cell is edited.",
            "Serialization can normalize quoting and line endings."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is column one the first column?",
          "a": "Yes."
        },
        {
          "q": "Will it edit later occurrences of the name?",
          "a": "No, it changes the header cell only."
        },
        {
          "q": "Is a header row required?",
          "a": "The first row is always treated as one."
        },
        {
          "q": "Can I choose a semicolon?",
          "a": "Yes."
        }
      ]
    }
  },
  "csv-row-sorter": {
    "ar": {
      "title": "فرز صفوف CSV حسب رقم العمود | أدواتي",
      "description": "رتب الصفوف حسب عمود من اختيارك مع بقاء العناوين أولًا. يدعم الفرز التصاعدي والتنازلي والقيم الرقمية.",
      "h1": "فرز السجلات في جدول نصي",
      "introHeading": "طريقة العمل",
      "intro": [
        "تحافظ الأداة على رأس الجدول وتعيد ترتيب الصفوف التالية وفق قيمة العمود المحدد.",
        "عندما تكون القيمتان قابلتين للقراءة كأرقام تُقارنان عدديًا، وإلا تستخدم الأداة المقارنة النصية."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق الجدول واختر فاصل البيانات.",
            "حدد رقم العمود والاتجاه ثم نزّل الملف."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "القيمتان 10 و2 في عمود score تصبحان 2 ثم 10 تصاعديًا.",
            "عمود مدينة يمكن ترتيبه تنازليًا دون تغيير أسماء العناوين."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الفرز بعمود واحد في كل مرة.",
            "الصف الأول يبقى في موضعه حتى لو لم يكن عناوين."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يبدأ رقم العمود من 1؟",
          "a": "نعم."
        },
        {
          "q": "هل يتحرك العنوان؟",
          "a": "لا."
        },
        {
          "q": "هل 10 قبل 2؟",
          "a": "لا في الترتيب العددي التصاعدي."
        },
        {
          "q": "هل تُحذف المتكررات؟",
          "a": "لا، تعاد الصفوف مرتبة."
        }
      ]
    },
    "en": {
      "title": "Sort CSV Rows by One Selected Column | Adawaty",
      "description": "Order CSV rows ascending or descending by a column. The header stays first and numeric-looking pairs compare numerically.",
      "h1": "Order the records in a delimited table",
      "introHeading": "What this tool does",
      "intro": [
        "Choose one numbered column to rank the data rows. The header remains in its original place.",
        "Pairs of values that convert to finite numbers are ordered numerically; other pairs use text comparison."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the table and select the delimiter.",
            "Set the column number and sorting direction, then download."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A score of 2 sorts before 10 in ascending order.",
            "City names can be sorted descending with the header unchanged."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The form accepts a single sort column.",
            "The first row is always kept first."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does the count start at one?",
          "a": "Yes."
        },
        {
          "q": "Will the header move?",
          "a": "No."
        },
        {
          "q": "Will it delete duplicate rows?",
          "a": "No, it only sorts them."
        },
        {
          "q": "Can it sort descending?",
          "a": "Yes, choose that direction."
        }
      ]
    }
  },
  "csv-row-filter": {
    "ar": {
      "title": "تصفية صفوف CSV حسب محتوى عمود | أدواتي",
      "description": "اعرض الصفوف التي يساوي فيها عمود قيمة أو يحتوي جزءًا منها. تُحفظ العناوين حتى عند غياب النتائج.",
      "h1": "الاحتفاظ بصفوف CSV المطابقة فقط",
      "introHeading": "طريقة العمل",
      "intro": [
        "يسمح نموذج يساوي بالمطابقة الكاملة، بينما يطابق يحتوي القيمة داخل محتوى الخانة.",
        "تبقى العناوين أولًا ولا تؤثر حالة الأحرف اللاتينية في المقارنة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق البيانات واختر الفاصل ورقم العمود.",
            "اكتب القيمة وحدد نوع المطابقة ثم نزّل الناتج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "مطابقة cairo الكاملة تبقي Cairo دون New Cairo.",
            "وضع يحتوي يُبقي السجلين إذا كانت الخانة تحتوي Cairo."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الفلتر يبحث في عمود واحد.",
            "لا يحتوي النموذج على شروط منطقية مركبة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يفرق بين cairo وCairo؟",
          "a": "لا."
        },
        {
          "q": "هل يحفظ رأس الجدول؟",
          "a": "نعم."
        },
        {
          "q": "ماذا لو لم يطابق أي صف؟",
          "a": "يبقى العنوان."
        },
        {
          "q": "هل يمكن البحث في جميع الأعمدة معًا؟",
          "a": "لا، اختر واحدًا."
        }
      ]
    },
    "en": {
      "title": "Filter CSV Rows by Column Values | Adawaty",
      "description": "Keep rows with a column equal to or containing a value. Matching ignores case, and your header stays in the result.",
      "h1": "Keep only rows that pass a simple test",
      "introHeading": "What this tool does",
      "intro": [
        "Use Equals for the whole selected cell or Contains to find the search term inside it.",
        "The tool ignores case when matching and preserves the header even if no data row passes."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the table and specify its delimiter and column.",
            "Enter the value and choose the match mode."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "An exact search for cairo keeps Cairo but not New Cairo.",
            "Contains with cairo keeps both rows."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "A single column is evaluated in one pass.",
            "There is no multi-condition filter builder."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does case matter?",
          "a": "No."
        },
        {
          "q": "Can I keep the header on empty results?",
          "a": "It is kept automatically."
        },
        {
          "q": "Can I use a partial name?",
          "a": "Yes, choose Contains."
        },
        {
          "q": "Can I search every column?",
          "a": "Only the selected column is checked."
        }
      ]
    }
  },
  "csv-transposer": {
    "ar": {
      "title": "تبديل الصفوف والأعمدة في CSV | أدواتي",
      "description": "حوّل صفوف جدول ملصوق إلى أعمدة وأعمدته إلى صفوف. تُملأ الخانات الناقصة بنص فارغ.",
      "h1": "تدوير بنية جدول نصي",
      "introHeading": "طريقة العمل",
      "intro": [
        "يصبح الصف الأول عمودًا أول، ويصبح العمود الأول صفًا أول. لا تضع الأداة قواعد خاصة لأسماء العناوين.",
        "إذا كانت بعض الصفوف أقصر من غيرها، تملأ أماكن القيم غير الموجودة بخانات فارغة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق الجدول وحدد الفاصل بين الخانات.",
            "نزّل الجدول بعد تبديل الاتجاهين."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الصفان name,A,B وcity,Cairo,Giza يعطيان أول صف name,city.",
            "الصفان a,b وc يعطيان a,c ثم b,."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "التبديل لا يحسب قيمًا أو إجماليات.",
            "أي صف للعناوين يشترك في العملية مثل بقية الصفوف."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يبقى رأس الجدول منفصلًا؟",
          "a": "لا، يُبدّل كغيره."
        },
        {
          "q": "ماذا يحدث لخانة ناقصة؟",
          "a": "تظهر فارغة."
        },
        {
          "q": "هل يفرز الحقول؟",
          "a": "لا، يبدل مواضعها فقط."
        },
        {
          "q": "هل يدعم بيانات بفاصل آخر؟",
          "a": "نعم، اختر الفاصل المناسب."
        }
      ]
    },
    "en": {
      "title": "Transpose Rows and Columns in CSV | Adawaty",
      "description": "Swap rows and columns of a pasted delimited table. Missing cells become empty values in the resulting table.",
      "h1": "Turn table rows into columns",
      "introHeading": "What this tool does",
      "intro": [
        "Transposing exchanges the two table axes. The first row becomes the first column and the first column becomes the first row.",
        "When some rows are shorter, the missing positions are represented as empty cells."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the data and choose its delimiter.",
            "Run the transposition and download the output."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Rows name,A,B and city,Cairo,Giza produce a first row of name,city.",
            "Rows a,b and c produce a,c then b, with the last cell empty."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "No aggregation or sorting is performed.",
            "A header is treated like any other row during transposition."
          ]
        }
      ],
      "faq": [
        {
          "q": "Will it preserve a separate header?",
          "a": "No, the original header participates in the swap."
        },
        {
          "q": "What happens to missing cells?",
          "a": "They are filled with empty values."
        },
        {
          "q": "Does it calculate totals?",
          "a": "No."
        },
        {
          "q": "Can I select another delimiter?",
          "a": "Yes, choose the one used in your input."
        }
      ]
    }
  },
  "csv-to-markdown-table": {
    "ar": {
      "title": "تحويل CSV إلى جدول Markdown للوثائق | أدواتي",
      "description": "حوّل نص CSV إلى جدول Markdown بعناوين وصف فاصل، مع ترميز الشرطة العمودية داخل الخلايا.",
      "h1": "جدول Markdown من صفوف ملصوقة",
      "introHeading": "طريقة العمل",
      "intro": [
        "يُستخدم الصف الأول في CSV كرأس ثم يضاف صف الشرطات الذي تتطلبه صيغة جدول Markdown.",
        "يعرض الناتج كملف نصي يمكن وضعه داخل الوثائق التي تدعم جداول Markdown."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق البيانات وحدد الفاصل.",
            "حوّل الجدول ونزّل ملف Markdown."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "المدخل name,city مع A,Cairo يعطي رأسًا باسمَي name وcity وصفًا لقيم A وCairo.",
            "القيمة x ثم شرطة عمودية ثم y في خلية تُكتب بترميز يمنع اعتبار الشرطة فاصل عمود."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "يجب أن يحتوي الصف الأول على عناوين مناسبة.",
            "العرض النهائي يتوقف على دعم جداول Markdown في محررك."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يخرج HTML؟",
          "a": "لا، ينتج Markdown."
        },
        {
          "q": "ما وظيفة صف الشرطات؟",
          "a": "يفصل رأس الجدول عن صفوف البيانات."
        },
        {
          "q": "هل يهرب الشرطة العمودية داخل خلية؟",
          "a": "نعم."
        },
        {
          "q": "هل يمكن استخدام فاصلة منقوطة؟",
          "a": "نعم، اختر الفاصل المطابق."
        }
      ]
    },
    "en": {
      "title": "Convert CSV to a Markdown Table | Adawaty",
      "description": "Turn pasted CSV into a Markdown table with header separators and escaped pipes inside cell values.",
      "h1": "Make a documentation table from delimited rows",
      "introHeading": "What this tool does",
      "intro": [
        "The converter reads the first row as headers and inserts the Markdown table separator beneath that row.",
        "Use the downloaded text in an editor or renderer that supports Markdown tables."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the delimited text and choose its delimiter.",
            "Generate and download Markdown."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The rows name,city and A,Cairo produce two headers and one data row.",
            "A pipe inside the cell x followed by a pipe and y is escaped rather than treated as a separator."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Make sure the first row contains your intended headers.",
            "Table display depends on your Markdown renderer."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does this make an HTML table?",
          "a": "No, the output is Markdown source."
        },
        {
          "q": "Why are there dashes after the header?",
          "a": "They mark the table’s header separator."
        },
        {
          "q": "Are embedded pipes escaped?",
          "a": "Yes."
        },
        {
          "q": "Can I use semicolons as input separators?",
          "a": "Yes, select the matching delimiter."
        }
      ]
    }
  },
  "html-comment-remover": {
    "ar": {
      "title": "حذف عقد التعليقات من جزء HTML | أدواتي",
      "description": "أزل تعليقات HTML من محتوى body دون حذف عناصره ونصه المعتاد. الأداة ليست منقيًا أمنيًا.",
      "h1": "إزالة التعليقات من شيفرة جزء HTML",
      "introHeading": "طريقة العمل",
      "intro": [
        "يحلّل المتصفح النص ثم يزيل عقد التعليقات الموجودة داخل جسم المستند.",
        "ترجع الأداة محتوى الجسم بعد إعادة كتابته؛ لا تتوقع بقاء التنسيق حرفًا بحرف ولا إزالة البرامج."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق جزء HTML.",
            "شغّل التنظيف ونزّل ملف الجزء الناتج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "تعليق بين فقرتين يُحذف وتبقى الفقرتان.",
            "تعليق داخل div على سطرين لا يبقى، ويظهر نص العنصر."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "قد يعيد محلّل HTML كتابة بعض البنية.",
            "لا تُزال وسوم script أو خصائص الأحداث لمجرد أنها ليست تعليقات."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يحذف نص الفقرة؟",
          "a": "لا، الإزالة لعقد التعليقات."
        },
        {
          "q": "هل ينقّي HTML غير الموثوق؟",
          "a": "لا، الوظيفة أضيق."
        },
        {
          "q": "هل يحفظ head؟",
          "a": "الناتج هو محتوى body فقط."
        },
        {
          "q": "هل يحتفظ بنفس المسافات؟",
          "a": "قد يتغير التنسيق بسبب التحليل."
        }
      ]
    },
    "en": {
      "title": "Remove HTML Comments from a Body Fragment | Adawaty",
      "description": "Remove HTML comment nodes from the parsed body and download the remaining fragment. This is not a security sanitizer.",
      "h1": "Strip comments from a parsed HTML fragment",
      "introHeading": "What this tool does",
      "intro": [
        "The browser parses your markup and removes comment nodes in the document body. It then serializes the remaining body content.",
        "This leaves ordinary element nodes and their text, but the parser can normalize the markup."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the HTML fragment.",
            "Run the cleanup and download the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A comment between two paragraphs is removed, leaving both paragraphs.",
            "A multiline comment inside a div is removed while the div text remains."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The returned result is the body fragment, not the document head.",
            "Scripts and event attributes are not removed by this operation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Will normal element text remain?",
          "a": "Yes, the operation removes comment nodes."
        },
        {
          "q": "Does it sanitize untrusted HTML?",
          "a": "No."
        },
        {
          "q": "Is the document head included?",
          "a": "No, output comes from the body."
        },
        {
          "q": "Does it preserve the exact bytes?",
          "a": "No, HTML is parsed and then serialized."
        }
      ]
    }
  }
};
