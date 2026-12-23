import { projectSkillPurpose } from './purpose-skills-project.ts';
import type { Purpose } from './purpose.ts';
import { t } from './text.ts';

export const skillPurpose: Record<string, Purpose> = {
  'create-component': {
    why: t(
      'Without clear steps the assistant builds a new button each time, in a different place and style. This skill makes it look for the existing button first, then build it the way your project already does things.',
      'من دون خطوات واضحة يبني المساعد زرا جديدا في كل مرة، في مكان مختلف وبشكل مختلف. تجعله هذه المهارة يبحث أولا عن الزر الموجود، ثم يبني بالأسلوب الذي يتبعه مشروعك.',
    ),
    when: t(
      'Any new piece of the screen, even a small one: a button, a card, a menu. If you give a Figma link (a link to a design file), figma-match runs beside it.',
      'أي جزء جديد من الشاشة، حتى لو كان صغيرا: زر أو بطاقة أو قائمة. وإذا أعطيت المساعد رابط Figma (رابط ملف تصميم)، تعمل figma-match معها.',
    ),
  },
  'create-form': {
    why: t(
      'Forms are where mistakes pile up: wrong input accepted, people who cannot use the form, and the same form sent twice. One recipe settles the rules for what people type, the labels, the error messages in each language, and a single send.',
      'في النماذج تكثر الأخطاء: إدخال خاطئ يقبل، وأشخاص لا يستطيعون استعمال النموذج، وإرسال النموذج نفسه مرتين. وصفة واحدة تحدد قواعد فحص ما يكتبه الناس، والتسميات، ورسائل الخطأ بكل لغة، والإرسال مرة واحدة.',
    ),
    when: t(
      'Any screen where people type something: sign in, phone, code, address, profile, filters or an edit window.',
      'أي شاشة يكتب فيها الناس شيئا: تسجيل الدخول أو الهاتف أو الرمز أو العنوان أو الملف الشخصي أو الفلاتر أو نافذة التعديل.',
    ),
  },
  'create-hook': {
    why: t(
      'Logic piles up inside the pieces of a screen until nobody can test it. This skill moves it into its own small reusable piece (a React “hook”), in the right place, with the right keys, safeguards and tests.',
      'المنطق يتراكم داخل أجزاء الشاشة حتى يصعب اختباره. تنقله هذه المهارة إلى قطعة صغيرة مستقلة يمكن إعادة استخدامها (تسمى في React «hook»)، في المكان الصحيح، مع المفاتيح وشروط الحماية والاختبارات.',
    ),
    when: t(
      'Loading data, changing data, the logic of a page, a small helper, or a screen piece that is getting heavy. It also keeps the keys of saved data (the names TanStack Query finds each copy by) in one factory, so a whole family can be refreshed at once.',
      'تحميل بيانات، أو تعديل بيانات، أو منطق صفحة، أو أداة صغيرة مساعدة، أو جزء من الشاشة صار ثقيلا. وتجمع أيضا مفاتيح البيانات المحفوظة (الأسماء التي تجد بها ⁦TanStack Query⁩ كل نسخة) في مصنع واحد، فتحدّث مجموعة كاملة مرة واحدة.',
    ),
  },
  'create-store': {
    why: t(
      'Information shared by the whole app is easy to add and hard to remove. This skill first asks whether you need a shared place for it at all, then handles saving it and clearing it when someone signs out.',
      'المعلومات المشتركة بين كل التطبيق سهلة الإضافة وصعبة الحذف. تسأل هذه المهارة أولا: هل تحتاج إلى مكان مشترك لها أصلا؟ ثم تتولى حفظها وتنظيفها عند تسجيل الخروج.',
    ),
    when: t(
      'Information that must outlive one screen piece: a preference, the sign-in session, a cart, a draft, or data passed from one page to another.',
      'معلومات يجب أن تعيش أطول من جزء واحد من الشاشة: تفضيل، أو جلسة الدخول، أو سلة، أو مسودة، أو بيانات تنتقل من صفحة إلى أخرى.',
    ),
  },
  'figma-match': {
    why: t(
      '“Close enough” is not what a designer handed over. This skill reads the design frame, maps it to your design values (colours, fonts, spacing) and compares the result with it.',
      '«قريب بما يكفي» ليس ما سلمه المصمم. تقرأ هذه المهارة إطار التصميم وتربطه بقيم التصميم في مشروعك (الألوان والخطوط والمسافات)، ثم تقارن النتيجة به.',
    ),
    when: t(
      'You give a Figma link (a link to a design file), or say the screen must look like the design.',
      'تعطي المساعد رابط Figma (رابط ملف تصميم)، أو تقول إن الشاشة يجب أن تشبه التصميم.',
    ),
  },
  'frontend-design': {
    why: t(
      'Left alone, the assistant makes the same generic page every time. This skill makes it choose a clear look on purpose before it writes any code.',
      'إذا تركته وحده يصنع المساعد الصفحة العامة نفسها كل مرة. تجعله هذه المهارة يختار شكلا واضحا عن قصد قبل أن يكتب أي كود.',
    ),
    when: t(
      'A brand-new page or section with no Figma frame, when you want a fresh look. Not for routine product screens.',
      'صفحة أو قسم جديد تماما بلا إطار Figma، عندما تريد شكلا جديدا. ليست لشاشات المنتج العادية.',
    ),
  },
  'ui-ux-pro-max': {
    why: t(
      'Design advice from memory repeats itself. This skill searches a catalogue of styles, colour sets, font pairs and usability guidelines (how to make a screen easy to use) instead.',
      'النصائح التصميمية من الذاكرة تتكرر. لذلك تبحث هذه المهارة في فهرس فيه الأساليب ومجموعات الألوان وأزواج الخطوط وإرشادات سهولة الاستخدام.',
    ),
    when: t(
      'You ask for ideas, alternatives or a better experience. Not when a design already exists.',
      'تطلب أفكارا أو بدائل أو تجربة استخدام أفضل. لا تناسب حالة وجود تصميم جاهز.',
    ),
  },
  'dash-create-route': {
    why: t(
      'An admin page is more than one file: a page address, a guard (a check on who may enter), a description of the search values it accepts, a data loader and a menu entry. If you forget one, data can leak or a link can break.',
      'صفحة في لوحة التحكم أكثر من ملف واحد: عنوان للصفحة، وحارس (فحص لمن يحق له الدخول)، ووصف لقيم البحث التي تقبلها، ومحمل للبيانات، وعنصر في القائمة. إذا نسيت واحدا منها قد تتسرب البيانات أو ينكسر رابط.',
    ),
    when: t(
      'A new page, address, protected section or side menu entry in a dashboard.',
      'صفحة جديدة أو عنوان جديد أو قسم محمي أو عنصر في القائمة الجانبية في لوحة التحكم.',
    ),
  },
  'dash-create-table': {
    why: t(
      'A table looks finished long before it is. This skill settles paging done by the server, sorting kept in the web address, the row actions, and all four states of a table (for example loading, empty and failed).',
      'يبدو الجدول منتهيا قبل أن يكتمل بوقت طويل. تحدد هذه المهارة تقسيم الصفحات الذي يتم من الخادم، والترتيب المحفوظ في عنوان الصفحة، وإجراءات الصفوف، والحالات الأربع للجدول (مثل التحميل والفراغ والفشل).',
    ),
    when: t(
      'A list page, grid, columns, sorting, paging, row actions or selecting several rows.',
      'صفحة قائمة، أو شبكة، أو أعمدة، أو ترتيب، أو تقسيم صفحات، أو إجراءات على الصفوف، أو تحديد عدة صفوف.',
    ),
  },
  'dash-create-filter-bar': {
    why: t(
      'Filters kept inside a screen piece vanish when the page reloads and cannot be shared. This skill keeps each filter in the web address (the URL), with a fixed type.',
      'الفلاتر المحفوظة داخل جزء الشاشة تضيع عند تحديث الصفحة ولا يمكن مشاركتها. تضع هذه المهارة كل فلتر في عنوان الصفحة (الرابط)، بنوع محدد.',
    ),
    when: t(
      'Search, drop-down lists, a date range or a toolbar above a list.',
      'بحث، أو قوائم اختيار، أو نطاق تواريخ، أو شريط أدوات فوق قائمة.',
    ),
  },
  'dash-create-detail': {
    why: t(
      'A page for one record mixes reading, tabs, changing its status and conflicts (two people changing it at once). This skill gives each one a fixed place.',
      'صفحة السجل الواحد تجمع القراءة والتبويبات وتغيير الحالة والتعارضات (أن يعدله شخصان في الوقت نفسه). تعطي هذه المهارة كلا منها مكانا ثابتا.',
    ),
    when: t(
      'A details page for an order, a user or any record that has history, notes or a status.',
      'صفحة تفاصيل لطلب أو مستخدم أو أي سجل فيه تاريخ أو ملاحظات أو حالة.',
    ),
  },
  'dash-create-crud': {
    why: t(
      'Create, edit and delete are repeated in every section, and each copy slowly drifts from the others. One recipe covers the form, the saved data, errors from the server, the confirmation and the permissions.',
      'الإضافة والتعديل والحذف تتكرر في كل قسم، وتختلف كل نسخة عن غيرها مع الوقت. وصفة واحدة تغطي النموذج والبيانات المحفوظة وأخطاء الخادم والتأكيد والصلاحيات.',
    ),
    when: t(
      'Adding, editing, deleting, archiving or switching the status of an item in a dashboard.',
      'إضافة عنصر في لوحة التحكم أو تعديله أو حذفه أو أرشفته أو تبديل حالته.',
    ),
  },
  'dash-create-settings-form': {
    why: t(
      'Settings are one record that several people may edit. This skill adds handling for two people editing at once, a warning about unsaved changes, and read-only sections.',
      'الإعدادات سجل واحد قد يعدله أكثر من شخص. تضيف هذه المهارة معالجة تعديل شخصين في الوقت نفسه، وتنبيها عند وجود تغييرات غير محفوظة، وأقساما للقراءة فقط.',
    ),
    when: t(
      'A settings, preferences or profile page that edits one record.',
      'صفحة إعدادات أو تفضيلات أو ملف شخصي تعدل سجلا واحدا.',
    ),
  },
  'web-create-route': {
    why: t(
      'A public page must be right in the very first response from the server: its data, its title, a real 404 page (page not found) and redirects. Code that only works inside the browser breaks that.',
      'الصفحة العامة يجب أن تكون صحيحة من أول استجابة من الخادم: بياناتها وعنوانها وصفحة 404 حقيقية (الصفحة غير موجودة) والتحويلات. والكود الذي يعمل داخل المتصفح فقط يفسد ذلك.',
    ),
    when: t(
      'A new page or address, a page that depends on a slug (the readable end of an address), a 404, a redirect, or data that should be filled in on the server.',
      'صفحة أو عنوان جديد، أو صفحة تعتمد على slug (الجزء المقروء في نهاية العنوان)، أو صفحة 404، أو تحويل، أو بيانات يجب أن تملأ من الخادم.',
    ),
  },
  'web-create-feature': {
    why: t(
      'Going from a backend address (an endpoint) to a finished page takes about 12 files. This skill writes all of them in the same shape every time, translations and tests included.',
      'الطريق من عنوان في الخادم الخلفي (endpoint) إلى صفحة كاملة يمر بنحو 12 ملفا. تكتبها هذه المهارة كلها بالشكل نفسه كل مرة، مع الترجمات والاختبارات.',
    ),
    when: t(
      'You hand over an endpoint or an API description (the document that lists what your backend offers) and ask for the whole feature.',
      'تعطي المساعد endpoint أو وصف API (الوثيقة التي تسرد ما يقدمه خادمك الخلفي) وتطلب الميزة كاملة.',
    ),
  },
  'web-seo-page': {
    why: t(
      'A page nobody can find, or one that shows the wrong picture when shared, fails quietly. SEO means helping search engines and chat apps understand your page. This skill covers every tag they read.',
      'الصفحة التي لا يجدها أحد، أو تظهر بصورة خاطئة عند مشاركتها، تفشل بصمت. وSEO تعني مساعدة محركات البحث وتطبيقات المحادثة على فهم صفحتك. تغطي هذه المهارة كل وسم يقرؤونه.',
    ),
    when: t(
      'Any new public page, or a problem with titles, share previews, structured data (facts written for search engines), the sitemap (the list of your pages) or canonical links (the main address of a page).',
      'أي صفحة عامة جديدة، أو مشكلة في العناوين أو معاينات المشاركة أو البيانات المنظمة (معلومات مكتوبة لمحركات البحث) أو خريطة الموقع (قائمة صفحاتك) أو روابط canonical (العنوان الرئيسي للصفحة).',
    ),
  },
  'web-server-fn': {
    why: t(
      'Secrets and cookies (small files that remember a visitor) must never reach the visitor’s browser. This skill puts them behind a function that runs on the server and checks both the input and the permission.',
      'يجب ألا تصل الأسرار والكوكيز (ملفات صغيرة تتذكر الزائر) إلى متصفح الزائر أبدا. تضعها هذه المهارة خلف دالة تعمل على الخادم وتتحقق من المدخلات ومن الصلاحية.',
    ),
    when: t(
      'Hiding a key, reading the sign-in cookie, passing requests on to your backend, a webhook (a message another service sends to you) or a library that only works on the server.',
      'إخفاء مفتاح، أو قراءة كوكي الجلسة، أو تمرير الطلبات إلى الخادم الخلفي، أو webhook (رسالة ترسلها خدمة أخرى إليك)، أو مكتبة تعمل على الخادم فقط.',
    ),
  },
  task: {
    why: t(
      'Work that starts on the wrong branch (a separate line of work) or ends without being checked costs you an extra review round. This skill runs a ticket from the branch to the final question.',
      'العمل الذي يبدأ على فرع خاطئ (الفرع خط عمل منفصل) أو ينتهي بلا تحقق يكلفك جولة مراجعة إضافية. تنفذ هذه المهارة التذكرة من الفرع حتى السؤال الأخير.',
    ),
    when: t(
      'A new task or a link to a ticket. A single screen piece or a form has its own skill.',
      'مهمة جديدة أو رابط تذكرة. أما الجزء الواحد من الشاشة أو النموذج الواحد فلكل منهما مهارته.',
    ),
  },
  dev: {
    why: t(
      'A busy port (the number the app listens on) or an old saved copy wastes minutes and leads to wrong conclusions. This skill checks first, then waits until the app answers.',
      'منفذ مشغول (الرقم الذي يستمع عليه التطبيق) أو نسخة محفوظة قديمة يضيع دقائق ويعطي استنتاجات خاطئة. تفحص هذه المهارة أولا ثم تنتظر حتى يرد التطبيق.',
    ),
    when: t(
      'Starting, stopping or restarting the app, or when it shows old code.',
      'تشغيل التطبيق أو إيقافه أو إعادة تشغيله، أو عندما يعرض كودا قديما.',
    ),
  },
  refactor: {
    why: t(
      'Cleaning up code is where behaviour breaks by accident. This skill moves code in safe steps and checks that nothing changed.',
      'عند تنظيف الكود ينكسر السلوك بالخطأ. تنقل هذه المهارة الكود بخطوات آمنة وتتحقق أن شيئا لم يتغير.',
    ),
    when: t(
      'A long file, repeated code, logic in the wrong place, or leftovers from a move to a new tool.',
      'ملف طويل، أو كود مكرر، أو منطق في المكان الخطأ، أو بقايا من الانتقال إلى أداة جديدة.',
    ),
  },
  'refactor-mode': {
    why: t(
      'A whole old project cannot be fixed in one change. This skill (“fix an old project”) measures the project, then rebuilds it phase by phase with your approval.',
      'لا يمكن إصلاح مشروع قديم كامل بتغيير واحد. تقيس هذه المهارة («إصلاح مشروع قديم») المشروع ثم تعيد بناءه مرحلة بعد مرحلة بموافقتك.',
    ),
    when: t(
      'An old project that is far from the standards. Only you can start it, by name.',
      'مشروع قديم بعيد عن المعايير. وأنت وحدك تشغلها، باسمها.',
    ),
  },
  performance: {
    why: t(
      'Speed work without measuring is guesswork. This skill starts from a budget (limits you set) and real numbers from a slow phone.',
      'تحسين السرعة بلا قياس مجرد تخمين. تبدأ هذه المهارة من ميزانية أداء (حدود تضعها) وأرقام حقيقية من هاتف بطيء.',
    ),
    when: t(
      'A slow page, a layout that jumps while loading, a falling Lighthouse score (Google’s speed grade), a heavy new feature, or a speed review of a React change.',
      'صفحة بطيئة، أو تخطيط يقفز أثناء التحميل، أو نتيجة Lighthouse تنخفض (Lighthouse تقييم السرعة من Google)، أو ميزة جديدة ثقيلة، أو مراجعة سرعة تغيير في ⁦React⁩.',
    ),
  },
  'playwright-best-practices': {
    why: t(
      'An end-to-end test clicks through the real app like a person. One that fails at random is worse than none, because people stop trusting it. This is the reference for writing stable ones with Playwright.',
      'اختبار end-to-end يتنقل في التطبيق الحقيقي مثل شخص حقيقي. والاختبار الذي يفشل عشوائيا أسوأ من عدم وجوده، لأن الناس يتوقفون عن الثقة به. وهذا مرجع لكتابة اختبارات مستقرة بأداة Playwright.',
    ),
    when: t(
      'Writing, fixing or debugging Playwright tests of any kind.',
      'كتابة أي اختبارات Playwright أو إصلاحها أو معرفة سبب فشلها.',
    ),
  },
  verify: {
    why: t(
      '“Done” without output is a claim. This skill runs every check and reports the real numbers.',
      '«انتهيت» بلا نتائج مجرد ادعاء. تشغل هذه المهارة كل الفحوص وتذكر الأرقام الحقيقية.',
    ),
    when: t(
      'Before saving a version of your work (a commit), or when you ask whether it works.',
      'قبل حفظ نسخة من عملك (commit)، أو عندما تسأل هل يعمل.',
    ),
  },
  review: {
    why: t(
      'The author cannot see their own blind spots. Fresh specialists, who never saw the work being done, judge the standards and your request separately.',
      'الكاتب لا يرى نقاطه العمياء. فيحكم مختصون جدد لم يروا العمل أثناء تنفيذه على المعايير وعلى طلبك، كل على حدة.',
    ),
    when: t(
      'Before saving a version of anything that is not trivial, or when you want another opinion.',
      'قبل حفظ نسخة من أي تغيير ليس بسيطا، أو عندما تريد رأيا آخر.',
    ),
  },
  'live-check': {
    why: t(
      'Some bugs only show with a real sign-in in a real browser. This skill tests there, not on the live site: the safety checks refuse the live hosts you list.',
      'بعض الأخطاء لا تظهر إلا بتسجيل دخول حقيقي في متصفح حقيقي. تختبر هذه المهارة هناك، لا على الموقع المباشر: فترفض فحوص الأمان المواقع الحية التي تحددها.',
    ),
    when: t(
      'A flow that needs a code, single sign-on (one login for many services) or a third party, on your own computer or on the test environment (a copy of the app used for testing).',
      'مسار يحتاج إلى رمز، أو دخول موحد (تسجيل دخول واحد لعدة خدمات)، أو طرف ثالث، على جهازك أو في بيئة الاختبار (نسخة من التطبيق تستخدم للاختبار).',
    ),
  },
  'layout-shift': {
    why: t(
      'A page that jumps is hard to read and to trust. Some jumps the browser scores (late images, fonts), and some it does not but a visitor sees at once: a header that changes shape when you scroll, a logo that sits at another edge on the next page.',
      'الصفحة التي تقفز يصعب قراءتها والوثوق بها. بعض القفزات يحسبها المتصفح (صور وخطوط متأخرة)، وبعضها لا يحسبها لكن الزائر يراها فورا: هدر يتغير شكله عند السكرول، أو شعار على حافة مختلفة في الصفحة التالية.',
    ),
    when: t(
      'You say the page jumps, moves or is not smooth, or the header changes when you scroll.',
      'تقول إن الصفحة تقفز أو تتحرك أو غير سلسة، أو إن الهدر يتغير عند السكرول.',
    ),
  },
  'frontend-security': {
    why: t(
      'The backend decides who may do what, but the browser side can still leak or trust the wrong thing. This review finds those places before a client does.',
      'الخادم يقرر من يحق له ماذا، لكن جهة المتصفح قد تسرّب أو تثق بما لا يجب. تجد هذه المراجعة تلك الأماكن قبل أن يجدها العميل.',
    ),
    when: t(
      'Before a release, after adding login, uploads, redirects or server functions, or when you want a security look at a feature.',
      'قبل الإصدار، أو بعد إضافة تسجيل دخول أو رفع ملفات أو تحويلات أو دوال خادم، أو عندما تريد نظرة أمنية على ميزة.',
    ),
  },
  'data-layer-and-state': {
    why: t(
      'Wrong data handling shows up as extra requests, stale rows and flicker. This review checks that each piece of data has one owner and is loaded once.',
      'التعامل الخاطئ مع البيانات يظهر كطلبات زائدة وصفوف قديمة ورمشة. تتأكد هذه المراجعة أن لكل بيانة مالكا واحدا وأنها تُحمّل مرة واحدة.',
    ),
    when: t(
      'A page feels slow or shows old data, a list reloads for no reason, or before you add a feature that loads data.',
      'الصفحة بطيئة أو تعرض بيانات قديمة، أو قائمة تُعاد دون سبب، أو قبل إضافة ميزة تحمّل بيانات.',
    ),
  },
  'i18n-rtl-build': {
    why: t(
      'Arabic and English break in small places: digits, plurals, a missing key, an arrow that points the wrong way. This review goes through them one by one.',
      'العربية والإنكليزية تنكسران في أماكن صغيرة: الأرقام، والجمع، ومفتاح ناقص، وسهم يشير للاتجاه الخطأ. تمر هذه المراجعة عليها واحدة واحدة.',
    ),
    when: t(
      'Before delivering a project in two languages, or when numbers, dates, tables or charts look wrong in Arabic.',
      'قبل تسليم مشروع بلغتين، أو عندما تبدو الأرقام أو التواريخ أو الجداول أو المخططات خاطئة بالعربية.',
    ),
  },
  'one-layout': {
    why: t(
      'A site that feels like several sites glued together loses trust. One layout means one header, one side edge and one maximum width, so going from one page to another feels like the same room.',
      'الموقع الذي يبدو كعدة مواقع ملصوقة ببعضها يفقد الثقة. التخطيط الواحد يعني هدرا واحدا وحافة جانبية واحدة وعرضا أقصى واحدا، فيبدو الانتقال بين الصفحات كأنك في الغرفة نفسها.',
    ),
    when: t(
      'The header, the footer and the sections do not share the same width, or a kind of page looks like another site.',
      'الهدر والفوتر والأقسام ليست بنفس العرض، أو نوع من الصفحات يبدو كموقع آخر.',
    ),
  },
  'commit-push': {
    why: t(
      'Mistakes in git (the tool that stores the versions of your work) are visible to everyone. This skill saves a version (commits) only after your yes, only on the task’s own branch, and stops at a link.',
      'أخطاء git (الأداة التي تخزن نسخ عملك) يراها الجميع. تحفظ هذه المهارة نسخة (commit) بعد موافقتك فقط، وعلى فرع المهمة فقط، وتتوقف عند الرابط.',
    ),
    when: t(
      'You say commit, push (upload), or yes to the question at the end of a task. Say link pr to get only the link and a ready description for the pull request. Opening it stays your click.',
      'تقول «احفظ» (commit) أو «ارفع» (push)، أو توافق على السؤال في نهاية المهمة. وقل ⁦link pr⁩ لتحصل على الرابط ووصف جاهز للـ ⁦pull request⁩ فقط، ويبقى فتحه بضغطتك.',
    ),
  },
  'sync-main': {
    why: t(
      'Rebasing (moving your work on top of the latest main version) blindly creates conflicts you did not expect. This skill shows what is coming before it touches anything, and tells you in plain words where your branch stands.',
      'عمل rebase (نقل عملك فوق آخر نسخة رئيسية) دون معرفة ما ينتظرك يسبب تعارضات لم تتوقعها. تريك هذه المهارة ما سيحدث قبل أن تغير أي شيء، وتخبرك بكلمات بسيطة أين وصل فرعك.',
    ),
    when: t(
      'The main branch has moved on, or you ask to update from it. Also when you ask which branch you are on, whether it is uploaded (pushed), or what is left to save.',
      'النسخة الرئيسية تغيرت، أو تطلب التحديث منها. وأيضا عندما تسأل أي فرع أنت عليه، وهل تم رفعه (push)، وما الذي بقي دون حفظ.',
    ),
  },
  'backend-request': {
    why: t(
      'What the screens need from your backend gets lost in chat. This skill keeps one readable list in the project folder.',
      'ما تحتاجه الشاشات من الخادم الخلفي يضيع في المحادثات. تحفظ هذه المهارة قائمة واحدة واضحة داخل مجلد المشروع.',
    ),
    when: t(
      'A backend address (endpoint) or field is missing, a response is wrong, or you need a message for the backend team.',
      'عنوان (endpoint) أو حقل ناقص في الخادم الخلفي، أو استجابة خاطئة، أو تحتاج رسالة لفريق الخادم الخلفي.',
    ),
  },
  setup: {
    why: t(
      'A generic plugin would give generic advice. Setup looks at the tools your project uses and installs standards written for them.',
      'الإضافة العامة تعطي نصائح عامة. أما الإعداد فيكتشف الأدوات التي يستخدمها مشروعك ويثبت معايير مكتوبة لها.',
    ),
    when: t(
      'Once in each project, and again to pick up new rules. Only you can start it.',
      'مرة واحدة في كل مشروع، ومرة أخرى لجلب القواعد الجديدة. وأنت وحدك تشغله.',
    ),
  },
  mode: {
    why: t(
      'A release freeze or an urgent fix needs different limits from everyday work. Modes set how careful and how fast the assistant works. One switch changes them, and a safety check holds the part it is able to watch.',
      'تجميد الإصدار أو الإصلاح العاجل يحتاج حدودا غير حدود العمل اليومي. الأنماط تحدد مدى حرص المساعد وسرعته. مفتاح واحد يغيرها، وفحص أمان يثبت الجزء الذي يستطيع مراقبته.',
    ),
    when: t(
      'Before a release, during an outage, for an audit where nothing may change (read-only), a prototype, or an app you only maintain. Only you switch it.',
      'قبل الإصدار، أو أثناء عطل، أو لتدقيق لا يجوز فيه تغيير شيء (قراءة فقط)، أو لنموذج أولي، أو لتطبيق تكتفي بصيانته. وأنت وحدك تبدله.',
    ),
  },
  'upgrade-mode': {
    why: t(
      'A major upgrade fails quietly: the code builds with the new version’s interface (its API) while the behaviour changes. This skill checks each phase by comparing it with a recorded starting point.',
      'الترقية الكبيرة تفشل بصمت: الكود يبنى مع واجهة النسخة الجديدة (الـ API) لكن السلوك يتغير. تثبت هذه المهارة كل مرحلة بمقارنتها بنقطة بداية مسجلة.',
    ),
    when: t(
      'A major new version of a framework or library (a tool your app is built on). A patch (a small fix release) or a single small bump is a normal task.',
      'إصدار رئيسي جديد من إطار عمل أو مكتبة (أداة يبنى عليها تطبيقك). أما الـ patch (إصدار إصلاح صغير) أو ترقية صغيرة واحدة فهي مهمة عادية.',
    ),
  },
  ...projectSkillPurpose,
};
