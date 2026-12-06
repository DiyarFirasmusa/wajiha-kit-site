import { t } from '../text.ts';
import type { SkillGuide } from './types.ts';

export const inspect: Record<string, SkillGuide> = {
  verify: {
    plain: t(
      'Runs every check of your project in one go and shows the real results.',
      'يشغل كل فحوص مشروعك دفعة واحدة ويعرض النتائج الفعلية.',
    ),
    ask: [
      t('run all checks', 'شغّل كل الفحوص'),
      t('is it working? verify before we save a version', 'هل يعمل؟ تحقق قبل أن نحفظ نسخة'),
    ],
    steps: [
      t(
        'Checks the code for mistakes (typecheck), for style problems (lint) and for formatting.',
        'يفحص الكود بحثا عن أخطاء (typecheck) ومشكلات في الأسلوب (lint) وفي التنسيق.',
      ),
      t(
        'Runs the unit tests (small automatic checks of single pieces), and the translation check when translations changed.',
        'يشغل اختبارات الوحدة (فحوص تلقائية صغيرة لكل جزء على حدة)، وفحص الترجمة إذا تغيرت الترجمات.',
      ),
      t(
        'Runs end-to-end tests (a robot that uses your app like a person) when a flow changed, then builds the app.',
        'يشغل اختبارات end-to-end (روبوت يستخدم تطبيقك كما يفعل الإنسان) إذا تغير مسار، ثم يبني التطبيق.',
      ),
      t(
        'Stops at a failure, fixes the cause and runs again.',
        'يتوقف عند أي فشل، ويصلح السبب ويعيد التشغيل.',
      ),
    ],
    result: [
      t('A table of real results', 'جدول بالنتائج الفعلية'),
      t(
        'A record that the check before saving a version reads',
        'سجل يقرأه الفحص الذي يسبق حفظ النسخة',
      ),
    ],
    limits: [
      t(
        'A check your project does not have is reported as missing, never counted as passed.',
        'إذا كان في مشروعك فحص ناقص، يذكره في التقرير ولا يحسبه ناجحا أبدا.',
      ),
    ],
    related: ['review', 'commit-push'],
  },
  review: {
    plain: t(
      'A second pair of eyes on your branch. It asks two questions: is this good work, and is it what you asked for?',
      'عينان ثانيتان على فرعك. يسأل سؤالين: هل العمل جيد؟ وهل هو ما طلبته؟',
    ),
    ask: [
      t('review the code before we save a version', 'راجع الكود قبل الحفظ'),
      t(
        'review it with a separate specialist against this ticket',
        'راجعه بمختص منفصل وقارنه بهذه التذكرة',
      ),
    ],
    steps: [
      t('Pins down the exact changes of the branch.', 'يحدد تغييرات الفرع بدقة.'),
      t(
        'Finds your request or ticket (the written description of the task).',
        'يجد طلبك أو التذكرة (الوصف المكتوب للمهمة).',
      ),
      t(
        'Starts two fresh reviewers: one for the standards, one for your request.',
        'يشغل مراجعا جديدا للمعايير، ومراجعا جديدا لطلبك.',
      ),
      t(
        'Adds a specialist for security, translation, SEO or accessibility when the change touches that.',
        'يضيف مختصا بالأمان أو الترجمة أو SEO أو سهولة الوصول، إذا كان التغيير يمس ذلك.',
      ),
      t(
        'Shows the two reports separately and asks whether to fix.',
        'يعرض كل تقرير على حدة، ويسألك هل يصلح.',
      ),
    ],
    result: [t('Findings with the file, the line and the rule', 'ملاحظات مع الملف والسطر والقاعدة')],
    limits: [
      t('Never edits, picks files for saving, or saves.', 'لا يعدل ولا يجهز الملفات للحفظ ولا يحفظ.'),
    ],
    related: ['verify', 'performance'],
  },
  'layout-shift': {
    plain: t(
      'The assistant looks for anything on a page that moves when it should not, measures it, and fixes the smallest thing that causes it.',
      'يبحث المساعد عن أي شيء في الصفحة يتحرك دون سبب، ويقيسه، ويصلح أصغر شيء يسببه.',
    ),
    ask: [
      t('the header changes shape when I scroll', 'الهدر يتغير شكله عندما أسكرول'),
      t('the page jumps while it loads', 'الصفحة تقفز أثناء التحميل'),
    ],
    steps: [
      t(
        'Measures the layout shift score and the position of the header, the logo and the footer before and after a scroll.',
        'يقيس درجة قفز التخطيط، وموضع الهدر والشعار والفوتر قبل السكرول وبعده.',
      ),
      t(
        'Compares the same parts on two different pages and in every language.',
        'يقارن الأجزاء نفسها في صفحتين مختلفتين وبكل لغة.',
      ),
      t(
        'Names the part that moved and the rule it breaks, then changes the smallest thing.',
        'يسمي الجزء الذي تحرك والقاعدة التي خالفها، ثم يغير أصغر شيء.',
      ),
      t('Adds a test so it cannot come back.', 'يضيف اختبارا حتى لا يعود الخلل.'),
    ],
    result: [
      t(
        'The score before and after, the part that moved, and the test that guards it',
        'الدرجة قبل وبعد، والجزء الذي تحرك، والاختبار الذي يحميه',
      ),
    ],
    limits: [
      t(
        'Does not hide a jump with a trick on the whole page, and changes only what the measurement points at.',
        'لا يخفي القفزة بحيلة على الصفحة كلها، ويغير فقط ما يشير إليه القياس.',
      ),
    ],
    related: ['performance', 'one-layout'],
  },
  'frontend-security': {
    plain: t(
      'The assistant reviews the browser side of your project for places that leak or trust the wrong thing. It only reads and reports. You start it by typing its name.',
      'يراجع المساعد جهة المتصفح في مشروعك بحثا عن أماكن تسرّب أو تثق بما لا يجب. يقرأ ويكتب تقريرا فقط. تبدؤه بكتابة اسمه.',
    ),
    ask: [
      t('/wajiha-kit:frontend-security', '/wajiha-kit:frontend-security'),
      t('review the security of this feature', 'راجع أمان هذه الميزة'),
    ],
    steps: [
      t(
        'Scans the app for raw HTML, secrets behind public prefixes, tokens in storage and unsafe redirects.',
        'يفحص التطبيق بحثا عن HTML خام، وأسرار خلف بادئات عامة، ورموز في التخزين، وتحويلات غير آمنة.',
      ),
      t(
        'Reads the security rule and decides for each hit whether it is allowed or a defect.',
        'يقرأ قاعدة الأمان ويقرر لكل نتيجة هل هي مسموحة أم عيب.',
      ),
      t(
        'Checks by reading what no scan finds: server functions that skip validation, cookies, uploads and redirects.',
        'يفحص بالقراءة ما لا يجده أي فحص آلي: دوال الخادم بلا تحقق، والكوكيز، ورفع الملفات، والتحويلات.',
      ),
    ],
    result: [
      t(
        'A list of file and line, what is wrong, the smallest fix, and what the backend team must do',
        'قائمة بالملف والسطر، وما الخطأ، وأصغر إصلاح، وما على فريق الخادم فعله',
      ),
    ],
    limits: [
      t(
        'Changes nothing unless you ask. It does not cover dependencies or anything that needs the running site.',
        'لا يغير شيئا ما لم تطلب. ولا يغطي الحزم المستخدمة ولا ما يحتاج الموقع وهو يعمل.',
      ),
    ],
    related: ['review', 'backend-request'],
  },
  'data-layer-and-state': {
    plain: t(
      'The assistant reviews how a feature loads and holds data, so every piece of data has one owner and is loaded once. You start it by typing its name.',
      'يراجع المساعد كيف تحمّل الميزة بياناتها وتحتفظ بها، فيكون لكل بيانة مالك واحد وتُحمّل مرة واحدة. تبدؤه بكتابة اسمه.',
    ),
    ask: [
      t('/wajiha-kit:data-layer-and-state', '/wajiha-kit:data-layer-and-state'),
      t('this page feels slow or shows old data', 'هذه الصفحة بطيئة أو تعرض بيانات قديمة'),
    ],
    steps: [
      t(
        'Scans for requests that start inside effects and for data copied into local state.',
        'يفحص الطلبات التي تبدأ داخل effects والبيانات المنسوخة إلى حالة محلية.',
      ),
      t(
        'Checks that server data lives in the query cache, filters live in the address, and dialogs live in the component.',
        'يتأكد أن بيانات الخادم في ذاكرة الاستعلام، والفلاتر في العنوان، والنوافذ داخل المكوّن.',
      ),
      t(
        'Checks query keys, how long data stays fresh, how changes refresh lists, and the page size.',
        'يفحص مفاتيح الاستعلام، ومدة بقاء البيانات حديثة، وكيف تحدّث التغييرات القوائم، وحجم الصفحة.',
      ),
    ],
    result: [
      t(
        'A list of file and line, what the user sees (extra request, old row, flicker), and the smallest fix',
        'قائمة بالملف والسطر، وما يراه المستخدم (طلب زائد، صف قديم، رمشة)، وأصغر إصلاح',
      ),
    ],
    limits: [
      t(
        'Does not work around a missing endpoint or field: it names what the backend must add.',
        'لا يلتف على نقطة نهاية أو حقل ناقص: يسمي ما على الخادم إضافته.',
      ),
    ],
    related: ['create-hook', 'performance'],
  },
  'i18n-rtl-build': {
    plain: t(
      'The assistant checks Arabic and English support in depth, beyond what the build already catches. You start it by typing its name.',
      'يفحص المساعد دعم العربية والإنكليزية بعمق، أبعد مما يلتقطه البناء. تبدؤه بكتابة اسمه.',
    ),
    ask: [
      t('/wajiha-kit:i18n-rtl-build', '/wajiha-kit:i18n-rtl-build'),
      t('numbers or dates look wrong in Arabic', 'الأرقام أو التواريخ تبدو خاطئة بالعربية'),
    ],
    steps: [
      t(
        'Scans for what the build does not catch, then reads the language rules.',
        'يفحص ما لا يلتقطه البناء، ثم يقرأ قواعد اللغة.',
      ),
      t(
        'Checks one place for numbers, dates and currency, Arabic plural forms and keys missing in a language.',
        'يتأكد من مكان واحد للأرقام والتواريخ والعملة، وصيغ الجمع العربية، والمفاتيح الناقصة في لغة.',
      ),
      t(
        'Checks IDs and phone numbers inside Arabic text, icons that must mirror, tables, charts and exports.',
        'يتأكد من المعرّفات وأرقام الهواتف داخل النص العربي، والأيقونات التي يجب أن تنعكس، والجداول والمخططات والتصدير.',
      ),
    ],
    result: [
      t(
        'A list of file and line, what the user sees wrong in each language, and the smallest fix',
        'قائمة بالملف والسطر، وما يراه المستخدم خاطئا في كل لغة، وأصغر إصلاح',
      ),
    ],
    limits: [
      t(
        'A choice that belongs to the client, such as digits, calendar or wording, goes into a question list, not into code.',
        'ما هو قرار العميل، كالأرقام أو التقويم أو الصياغة، يذهب إلى قائمة أسئلة لا إلى الكود.',
      ),
    ],
    related: ['review', 'layout-shift'],
  },
  'one-layout': {
    plain: t(
      'Old name, now part of layout-shift. The assistant keeps the whole site on one layout: the same header, the same side edge and the same maximum width on every page. Use layout-shift.',
      'اسم قديم صار جزءا من layout-shift. يبقي المساعد الموقع كله على تخطيط واحد: الهدر نفسه والحافة الجانبية نفسها والعرض الأقصى نفسه في كل صفحة. استعمل layout-shift.',
    ),
    ask: [
      t('make the whole site one layout', 'اجعل الموقع كله تخطيطا واحدا'),
      t('the header and the sections do not share the same width', 'الهدر والأقسام ليست بنفس العرض'),
    ],
    steps: [
      t(
        'Reads the position of the logo, the header and the footer on the home page and two other kinds of page.',
        'يقرأ موضع الشعار والهدر والفوتر في الصفحة الرئيسية ونوعين آخرين من الصفحات.',
      ),
      t(
        'Moves every width and side padding to one edge token and one maximum width.',
        'ينقل كل عرض وهامش جانبي إلى متغير حافة واحد وعرض أقصى واحد.',
      ),
      t(
        'Removes any rule that restyles the header or the footer for one page only.',
        'يزيل أي قاعدة تغير شكل الهدر أو الفوتر لصفحة واحدة فقط.',
      ),
    ],
    result: [
      t(
        'The tokens, the pages compared, and a test that keeps them equal',
        'المتغيرات، والصفحات التي قورنت، واختبار يبقيها متساوية',
      ),
    ],
    limits: [
      t(
        'A page type may add or hide a link, never move the logo.',
        'نوع الصفحة قد يضيف رابطا أو يخفيه، ولا يحرك الشعار أبدا.',
      ),
    ],
    related: ['layout-shift', 'frontend-design'],
  },
  'live-check': {
    plain: t(
      'The assistant uses your app in a real browser, like a person would, on your own computer or on a test server.',
      'يستخدم المساعد تطبيقك في متصفح حقيقي كما يفعل الإنسان، على جهازك أو على خادم تجريبي.',
    ),
    ask: [
      t('check it in Chrome as a real user', 'افحصه في Chrome كأنك مستخدم حقيقي'),
      t(
        'try the one-time-code sign-in (OTP) in the browser',
        'جرّب تسجيل الدخول برمز التحقق (OTP) في المتصفح',
      ),
    ],
    steps: [
      t(
        'Opens the app on your computer or the test version.',
        'يفتح التطبيق على جهازك أو النسخة التجريبية.',
      ),
      t('Asks you to sign in when needed.', 'يطلب منك تسجيل الدخول عند الحاجة.'),
      t(
        'Walks through the flow in both languages, on different screen sizes and in light and dark.',
        'يمر على المسار بكل لغة، وعلى أحجام شاشات مختلفة، وبالمظهر الفاتح والداكن.',
      ),
      t(
        'Reports the steps, the console errors (messages the browser hides from visitors) and the requests that failed.',
        'يذكر الخطوات وأخطاء الـ console (رسائل يخفيها المتصفح عن الزوار) والطلبات الفاشلة.',
      ),
    ],
    result: [t('Pass or fail per step, with screenshots', 'نجاح أو فشل لكل خطوة، مع لقطات شاشة')],
    limits: [
      t(
        'Does not type your password, and tests only on your computer or the test environment. The safety checks refuse the live hosts you list in the settings.',
        'لا يكتب كلمة مرورك، ويختبر على جهازك أو في بيئة الاختبار فقط. وترفض فحوص الأمان المواقع الحية التي تحددها في الإعدادات.',
      ),
    ],
    related: ['dev', 'figma-match'],
    needs: t(
      'A browser tool: Claude in Chrome or the optional Chrome DevTools server (setup asks once).',
      'أداة متصفح: ⁦Claude in Chrome⁩ أو خادم Chrome DevTools الاختياري (يسألك الإعداد مرة).',
    ),
  },
  performance: {
    plain: t(
      'Makes your app faster on ordinary phones and slow connections. It measures first, so it fixes what is really slow.',
      'يجعل تطبيقك أسرع على الجوالات العادية والاتصالات البطيئة. يبدأ بالقياس، فيصلح ما هو بطيء فعلا.',
    ),
    ask: [
      t('this page is slow on phones', 'هذه الصفحة بطيئة على الجوال'),
      t('fix the layout shift and improve Lighthouse', 'أصلح تحرك التخطيط وحسن نتيجة Lighthouse'),
    ],
    steps: [
      t(
        'Measures against fixed limits: LCP (when the main content shows) under 2.5 s, INP (how fast it reacts to a tap) under 200 ms, CLS (how much the page jumps while loading) under 0.1.',
        'يقيس مقابل حدود ثابتة: LCP (متى يظهر المحتوى الرئيسي) أقل من 2.5 ثانية، وINP (سرعة الاستجابة للمسة) أقل من 200ms، وCLS (مقدار قفز الصفحة أثناء التحميل) أقل من 0.1.',
      ),
      t(
        'Fixes only what the numbers point at: loading, images, fonts, data or drawing the page.',
        'يصلح فقط ما تدل عليه الأرقام: التحميل أو الصور أو الخطوط أو البيانات أو رسم الصفحة.',
      ),
      t('Measures again.', 'يقيس مرة أخرى.'),
      t(
        'For a React change, it can also check a short list of React speed rules: requests that wait for each other, needless redrawing and a heavy bundle (the code sent to the browser).',
        'وفي تغيير على ⁦React⁩ يستطيع أيضا أن يفحص قائمة قصيرة من قواعد سرعة ⁦React⁩: طلبات ينتظر بعضها بعضا، وإعادة رسم بلا حاجة، وحزمة ثقيلة (الكود المرسل إلى المتصفح).',
      ),
    ],
    result: [t('Before and after numbers for each change', 'أرقام قبل التعديل وبعده لكل تغيير')],
    limits: [
      t(
        'Does not stress-test your live site (sending it lots of traffic): tests only on your computer or the test environment. The safety checks refuse the live hosts you list in the settings.',
        'لا يجري اختبار ضغط على موقعك الحي (أي إرسال حركة كثيفة إليه)، ويختبر على جهازك أو في بيئة الاختبار فقط. وترفض فحوص الأمان المواقع الحية التي تحددها في الإعدادات.',
      ),
    ],
    related: ['review', 'web-seo-page'],
  },
  'playwright-best-practices': {
    plain: t(
      'A guide for writing end-to-end tests (a robot that uses your app like a person) that do not fail at random.',
      'دليل لكتابة اختبارات end-to-end (روبوت يستخدم تطبيقك كما يفعل الإنسان) لا تفشل عشوائيا.',
    ),
    ask: [
      t('write a Playwright test for checkout', 'اكتب اختبار Playwright للدفع'),
      t('this test sometimes passes and sometimes fails', 'هذا الاختبار ينجح أحيانا ويفشل أحيانا'),
    ],
    steps: [
      t(
        'Opens the guide for the job: writing, fixing, faking data (mocking), signing in, or running on a server (CI).',
        'يفتح الدليل المناسب للمهمة: الكتابة أو التصحيح أو محاكاة البيانات (mocking) أو تسجيل الدخول أو التشغيل على خادم (CI).',
      ),
      t(
        'Uses stable ways to find things on the page, and proper waiting.',
        'يستخدم طرقا ثابتة للعثور على العناصر في الصفحة، وانتظارا مضبوطا.',
      ),
      t('Runs the test to prove it works.', 'يشغل الاختبار ليثبت أنه يعمل.'),
    ],
    result: [t('Stable end-to-end tests', 'اختبارات end-to-end مستقرة')],
    limits: [
      t(
        'A guide from another company. Your project’s own testing rule comes first.',
        'دليل من جهة أخرى. وقاعدة الاختبار في مشروعك أهم منه.',
      ),
    ],
    related: ['verify'],
  },
};
