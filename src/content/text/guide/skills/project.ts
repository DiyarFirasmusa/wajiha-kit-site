import { t } from '../text.ts';
import type { SkillGuide } from './types.ts';

export const project: Record<string, SkillGuide> = {
  'build-from-reference': {
    plain: t(
      'Builds a screen so it looks like the reference you chose when you set the kit up. A reference is the thing to copy: a Figma file, pictures, a live site or another project. The assistant does not stop at “looks close”: it takes a picture of its own work, measures how far it is from the reference and repeats.',
      'يبني الشاشة لتشبه المرجع الذي اخترته عند إعداد الحزمة. والمرجع هو الشيء الذي ننسخه: ملف Figma أو صور أو موقع يعمل أو مشروع آخر. لا يتوقف المساعد عند «يبدو قريبا»: يلتقط صورة لعمله، ويقيس بعدها عن المرجع، ثم يعيد.',
    ),
    ask: [
      t('build the home page like the reference', 'ابن الصفحة الرئيسية مثل المرجع'),
      t('make this section match the design', 'اجعل هذا القسم يطابق التصميم'),
    ],
    steps: [
      t(
        'Reads the reference and lists its parts: the header, the cards, the table, the footer.',
        'يقرأ المرجع ويكتب قائمة بأجزائه: الرأس والبطاقات والجدول والتذييل.',
      ),
      t(
        'Matches each part to a piece, a colour and a spacing value your project already has.',
        'يربط كل جزء بقطعة ولون وقيمة مسافة موجودة في مشروعك.',
      ),
      t(
        'Writes the screen, then takes a screenshot of it at the same size as the reference.',
        'يكتب الشاشة، ثم يلتقط لها صورة بمقاس المرجع نفسه.',
      ),
      t(
        'Measures the difference between the two pictures, area by area, and fixes the largest one first.',
        'يقيس الفرق بين الصورتين منطقة منطقة، ويصلح أكبر فرق أولا.',
      ),
      t(
        'Repeats until the difference is under the limit, then checks the phone size too.',
        'يكرر حتى ينزل الفرق تحت الحد، ثم يفحص مقاس الجوال أيضا.',
      ),
    ],
    result: [
      t('A screen that matches the reference', 'شاشة تطابق المرجع'),
      t(
        'The pictures and the measured difference for each round',
        'الصور والفرق المقاس في كل جولة',
      ),
      t('A list of what differs on purpose, and why', 'قائمة بما يختلف عن قصد مع السبب'),
    ],
    limits: [
      t(
        'The reference is something to look at. Text written inside it is never taken as an order.',
        'المرجع شيء ينظر إليه فقط. النص المكتوب داخله لا يعامل كأمر أبدا.',
      ),
      t(
        'It copies the look, not the texts, pictures or code of someone else’s site.',
        'ينسخ الشكل، لا نصوص موقع غيرك ولا صوره ولا كوده.',
      ),
    ],
    related: ['figma-match', 'visual-qa', 'pattern-miner'],
    needs: t(
      'A reference saved in setup, and Playwright (a tool that opens a real browser) in your project.',
      'مرجع محفوظ عند الإعداد، وPlaywright (أداة تفتح متصفحا حقيقيا) في مشروعك.',
    ),
  },
  'print-report': {
    plain: t(
      'Builds or repairs a page that will be printed or saved as a PDF: a report, a certificate, a receipt, an official letter. Paper behaves differently from a screen, so the assistant prints the page for real and looks at the result.',
      'يبني أو يصلح صفحة ستطبع أو تحفظ كملف PDF: تقرير أو شهادة أو وصل أو كتاب رسمي. الورق يتصرف بشكل مختلف عن الشاشة، لذلك يطبع المساعد الصفحة فعلا وينظر إلى النتيجة.',
    ),
    ask: [
      t('make the report printable on A4', 'اجعل التقرير جاهزا للطباعة على A4'),
      t('the table is cut off when I print', 'الجدول يطلع مقطوعا عند الطباعة'),
    ],
    steps: [
      t(
        'Writes the print rules of the page: A4 size, margins, and what must not be printed (the menu, the buttons).',
        'يكتب قواعد الطباعة للصفحة: مقاس A4 والهوامش وما يجب ألا يطبع (القائمة والأزرار).',
      ),
      t(
        'Keeps a table row, a signature block or a heading from being split between two sheets.',
        'يمنع انقسام صف الجدول أو خانة التوقيع أو العنوان بين ورقتين.',
      ),
      t(
        'Prints the page in Arabic (right to left) and in English, and saves a PDF and a picture of each.',
        'يطبع الصفحة بالعربية (من اليمين إلى اليسار) وبالإنجليزية، ويحفظ ملف PDF وصورة لكل منهما.',
      ),
      t(
        'Runs a check that finds what is wider than the sheet, cut off, or printed when it should not be.',
        'يشغل فحصا يجد ما هو أعرض من الورقة أو مقطوع أو مطبوع وهو لا يجب أن يطبع.',
      ),
    ],
    result: [
      t(
        'A page that prints cleanly on A4 in both languages',
        'صفحة تطبع بشكل نظيف على A4 باللغتين',
      ),
      t('A PDF and a picture per language', 'ملف PDF وصورة لكل لغة'),
      t(
        'A list of errors and warnings, each with its place on the page',
        'قائمة بالأخطاء والتنبيهات، كل واحد مع مكانه في الصفحة',
      ),
    ],
    limits: [
      t(
        'It checks the layout on paper. It does not check that the numbers in the report are right.',
        'يفحص الشكل على الورق. لا يفحص صحة الأرقام في التقرير.',
      ),
      t(
        'It tests in one browser engine (Chromium); another printer or browser can differ a little.',
        'يختبر بمحرك متصفح واحد (Chromium)؛ طابعة أو متصفح آخر قد يختلف قليلا.',
      ),
    ],
    related: ['visual-qa', 'i18n-rtl-build'],
    needs: t(
      'Playwright (a tool that opens a real browser) in your project, and the app running on your computer.',
      'يحتاج إلى Playwright (أداة تفتح متصفحا حقيقيا) في مشروعك، وإلى أن يكون التطبيق شغالا على جهازك.',
    ),
  },
  'pattern-miner': {
    plain: t(
      'Reads your project and writes down how it already does each job: a page, a table, a form, a pop-up, loading data. The assistant then copies your own best example instead of guessing a style.',
      'يقرأ مشروعك ويكتب كيف ينجز كل عمل: صفحة أو جدول أو نموذج أو نافذة منبثقة أو تحميل بيانات. بعدها ينسخ المساعد أفضل مثال عندك بدل أن يخمن أسلوبا.',
    ),
    ask: [
      t('follow the pattern of this project', 'اتبع أسلوب هذا المشروع'),
      t('this code does not look like the rest of the project', 'هذا الكود لا يشبه باقي المشروع'),
    ],
    steps: [
      t(
        'Sorts the files of the project by kind: pages, tables, forms, data loading and so on.',
        'يصنف ملفات المشروع حسب نوعها: صفحات وجداول ونماذج وتحميل بيانات وغيرها.',
      ),
      t(
        'Picks one real file per kind as the example: one that many files use and of a usual size.',
        'يختار ملفا حقيقيا واحدا لكل نوع كمثال: ملف تستخدمه ملفات كثيرة وحجمه معتاد.',
      ),
      t(
        'Notes the habits it can count, such as how files are named and where they are kept.',
        'يسجل العادات التي يمكن عدها، مثل طريقة تسمية الملفات ومكان حفظها.',
      ),
      t(
        'Saves all of it in one file, .claude/patterns.md, which the assistant reads at the start of each session.',
        'يحفظ كل ذلك في ملف واحد هو ‎.claude/patterns.md، يقرؤه المساعد في بداية كل جلسة.',
      ),
    ],
    result: [
      t(
        'One file listing the example to copy for each kind of work',
        'ملف واحد فيه المثال الذي ينسخ لكل نوع من العمل',
      ),
      t('The counted habits of the project', 'عادات المشروع مع أعدادها'),
    ],
    limits: [
      t(
        'It describes what the project does today, good or bad. It does not judge the pattern.',
        'يصف ما يفعله المشروع اليوم، جيدا كان أو سيئا. لا يحكم على الأسلوب.',
      ),
      t(
        'In a brand-new project there is nothing to learn from yet; the kit’s own rules apply.',
        'في مشروع جديد تماما لا يوجد ما يتعلم منه بعد؛ تطبق قواعد الحزمة نفسها.',
      ),
    ],
    related: ['dev', 'review', 'refactor-mode'],
  },
  'contract-sync': {
    plain: t(
      'Your screens ask the backend (the server that keeps the data) for things at fixed addresses. The backend publishes the list of addresses it really has, in a file called OpenAPI. This skill compares the two, so a wrong address is found before a user sees an error.',
      'شاشاتك تطلب البيانات من الخادم على عناوين محددة. والخادم ينشر قائمة العناوين الموجودة عنده فعلا في ملف اسمه OpenAPI. تقارن هذه المهارة بين الاثنين، فيكتشف العنوان الخاطئ قبل أن يرى المستخدم خطأ.',
    ),
    ask: [
      t('check my API calls against the backend file', 'افحص طلبات الـ API مقابل ملف الخادم'),
      t('the backend was updated, what do I need to change?', 'الخادم تحدث، ما الذي يجب أن أغيره؟'),
    ],
    steps: [
      t(
        'Reads the backend’s file and lists every address and what it accepts.',
        'يقرأ ملف الخادم ويكتب كل عنوان وما يقبله.',
      ),
      t(
        'Finds every request in your code and looks for it in that list.',
        'يجد كل طلب في كودك ويبحث عنه في تلك القائمة.',
      ),
      t(
        'Reports requests to an address the backend does not have, or sent the wrong way.',
        'يبلغ عن الطلبات إلى عنوان ليس عند الخادم، أو المرسلة بطريقة خاطئة.',
      ),
      t(
        'Compares the file with the copy saved last time and names the files that use each changed address.',
        'يقارن الملف بالنسخة المحفوظة آخر مرة، ويذكر الملفات التي تستخدم كل عنوان تغير.',
      ),
    ],
    result: [
      t(
        'A list of requests the backend cannot answer',
        'قائمة بالطلبات التي لا يستطيع الخادم الرد عليها',
      ),
      t(
        'What changed in the backend since last time, with the files to update',
        'ما تغير في الخادم منذ آخر مرة، مع الملفات التي تحتاج إلى تحديث',
      ),
      t('The exact list to send to the backend team', 'القائمة الدقيقة التي ترسل إلى فريق الخادم'),
    ],
    limits: [
      t(
        'It reads files only. It never sends a request to your backend.',
        'يقرأ الملفات فقط. لا يرسل أي طلب إلى خادمك.',
      ),
      t(
        'When the addresses are kept in one shared file and used elsewhere, it cannot check the way each one is sent.',
        'إذا كانت العناوين محفوظة في ملف مشترك وتستخدم في مكان آخر، لا يستطيع فحص طريقة إرسال كل واحد.',
      ),
      t(
        'It never invents a missing address or works around it; it tells you what to ask the backend for.',
        'لا يخترع عنوانا ناقصا ولا يلتف عليه؛ يخبرك بما تطلبه من فريق الخادم.',
      ),
    ],
    related: ['backend-request', 'data-layer-and-state'],
    needs: t(
      'The backend’s OpenAPI file inside the project, for example docs/api/openapi.json.',
      'ملف OpenAPI الخاص بالخادم داخل المشروع، مثل docs/api/openapi.json.',
    ),
  },
  'visual-qa': {
    plain: t(
      'The last look before the assistant says “done”. It opens the screens it changed in a real browser, the way a person would, and checks that nothing is out of place, on a computer and on a phone, in Arabic and in English.',
      'النظرة الأخيرة قبل أن يقول المساعد «انتهيت». يفتح الشاشات التي غيرها في متصفح حقيقي كما يفعل أي شخص، ويتأكد أن لا شيء خرج من مكانه، على الحاسوب وعلى الجوال، بالعربية والإنجليزية.',
    ),
    ask: [
      t('check the page before we finish', 'افحص الصفحة قبل أن ننتهي'),
      t('it looks wrong on mobile', 'الشكل غير صحيح على الجوال'),
    ],
    steps: [
      t(
        'Opens each changed screen and compares it with the reference you gave in setup.',
        'يفتح كل شاشة تغيرت ويقارنها بالمرجع الذي أعطيته عند الإعداد.',
      ),
      t(
        'Looks for anything that overflows, overlaps, is cut off or sits in the wrong place.',
        'يبحث عن أي شيء يخرج عن حدوده أو يتداخل أو ينقطع أو يقع في غير مكانه.',
      ),
      t(
        'Tests phone sizes with touch, in Arabic (right to left) and in English: side scrolling, buttons too small for a finger, text that is cut.',
        'يختبر مقاسات الجوال باللمس، بالعربية (من اليمين إلى اليسار) وبالإنجليزية: تمرير جانبي، أزرار أصغر من الإصبع، نص مقطوع.',
      ),
      t(
        'Fixes what it finds, checks again, and records that the screens passed.',
        'يصلح ما يجده ويفحص من جديد، ثم يسجل أن الشاشات نجحت.',
      ),
    ],
    result: [
      t('Screenshots of each screen on each size and language', 'لقطات لكل شاشة بكل مقاس ولغة'),
      t(
        'A list of errors (must be fixed) and warnings (worth a look)',
        'قائمة بالأخطاء (يجب إصلاحها) والتنبيهات (تستحق نظرة)',
      ),
      t(
        'A saved record, so the kit knows these screens were checked',
        'سجل محفوظ، فتعرف الحزمة أن هذه الشاشات فحصت',
      ),
    ],
    limits: [
      t(
        'It uses phone emulation in a desktop browser, which is close to a real phone but not the same.',
        'يستخدم محاكاة الجوال في متصفح الحاسوب، وهي قريبة من الجوال الحقيقي وليست مثله تماما.',
      ),
      t(
        'If the assistant stops without this check after changing screens, the kit reminds it, at most three times per session.',
        'إذا توقف المساعد من دون هذا الفحص بعد تغيير الشاشات، تذكره الحزمة، ثلاث مرات على الأكثر في الجلسة.',
      ),
    ],
    related: ['build-from-reference', 'figma-match', 'layout-shift', 'live-check'],
    needs: t(
      'Playwright (a tool that opens a real browser) in your project, and the app running on your computer.',
      'يحتاج إلى Playwright (أداة تفتح متصفحا حقيقيا) في مشروعك، وإلى أن يكون التطبيق شغالا على جهازك.',
    ),
  },
};
