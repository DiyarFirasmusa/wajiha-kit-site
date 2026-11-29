import type { Purpose } from './purpose.ts';
import { t } from './text.ts';

export const agentPurpose: Record<string, Purpose> = {
  planner: {
    why: t(
      'Specialists working at the same time collide unless someone first fixes the agreements between them and who owns each file. The planner does only that.',
      'المختصون الذين يعملون معا يتصادمون ما لم يحدد أحد من البداية الاتفاق بينهم وصاحب كل ملف. والمخطط يفعل هذا فقط.',
    ),
    when: t(
      'A task big enough for a team of specialists, or for a long run without supervision.',
      'مهمة كبيرة تكفي لفريق من المختصين، أو لتشغيل ذاتي طويل دون إشراف.',
    ),
  },
  'frontend-dev': {
    why: t(
      'A focused builder with a clean memory follows the rules more exactly than a long session does.',
      'باني مركز بذاكرة نظيفة يلتزم بالقواعد أكثر من جلسة طويلة.',
    ),
    when: t(
      'One well-scoped change or package (a bundle of related work). It does not write the tests.',
      'تغيير واحد محدد النطاق أو حزمة عمل واحدة. ولا يكتب الاختبارات.',
    ),
  },
  'ui-designer': {
    why: t(
      'A code review does not notice a weak visual order or uneven spacing. This specialist looks only at the design.',
      'مراجعة الكود لا تلاحظ ضعف الترتيب البصري أو اختلاف المسافات. أما هذا المختص فينظر إلى التصميم فقط.',
    ),
    when: t(
      'The screen works but looks off, or before you ship a visible change.',
      'الشاشة تعمل لكن شكلها غير مضبوط، أو قبل تسليم تغيير ظاهر.',
    ),
  },
  'test-engineer': {
    why: t(
      'Tests written by the author confirm what they meant, not what the code does. A separate writer finds more.',
      'الاختبارات التي يكتبها المؤلف تؤكد ما قصده، لا ما يفعله الكود. وكاتب آخر يكتشف أكثر.',
    ),
    when: t(
      'After a change is built, or to fill gaps in coverage (the parts of the code no test touches).',
      'بعد بناء التغيير، أو لسد النقص في التغطية (الأجزاء التي لا يلمسها أي اختبار).',
    ),
  },
  'bug-hunter': {
    why: t(
      'The first fix for a bug is often a patch over the symptom you can see. This specialist must name the root cause before proposing a fix.',
      'أول إصلاح للخطأ غالبا ترقيع للمشكلة الظاهرة. وعلى هذا المختص أن يسمي السبب الجذري قبل أن يقترح إصلاحا.',
    ),
    when: t('Something is broken and the cause is unknown.', 'شيء معطل وسببه مجهول.'),
  },
  'frontend-reviewer': {
    why: t(
      'A reader who never saw the conversation judges only the code, the way a colleague would.',
      'قارئ لم ير المحادثة يحكم على الكود وحده، مثل زميل.',
    ),
    when: t(
      'After the final checks pass, or for any branch or diff (the list of changes) before you save a version.',
      'بعد نجاح الفحوص الأخيرة (الفحص الأخير)، أو لأي فرع أو diff (قائمة التغييرات) قبل حفظ نسخة.',
    ),
  },
  'accessibility-auditor': {
    why: t(
      'People who use a keyboard or a screen reader (software that reads the screen aloud) are shut out by mistakes nobody else sees. This specialist checks for them.',
      'أخطاء لا يراها غيرهم تمنع من يستخدمون لوحة المفاتيح أو قارئ الشاشة (برنامج يقرأ الشاشة بصوت عال) من استعمال الصفحة. هذا المختص يبحث عنها.',
    ),
    when: t(
      'Building or reviewing any page or screen piece that people use.',
      'عند بناء أو مراجعة أي صفحة أو جزء من الشاشة يستخدمه الناس.',
    ),
  },
  'performance-optimizer': {
    why: t(
      'Speed problems stay hidden until real phones meet real networks. This specialist measures before it advises.',
      'مشاكل السرعة تبقى مخفية حتى تلتقي هواتف حقيقية بشبكات حقيقية. هذا المختص يقيس قبل أن ينصح.',
    ),
    when: t(
      'A slow page, a falling score, or before you ship something heavy.',
      'صفحة بطيئة، أو نتيجة تنخفض، أو قبل تسليم شيء ثقيل.',
    ),
  },
  'refactor-architect': {
    why: t(
      'Restructuring code across many files needs a map and an order, or the project fails to build for days.',
      'إعادة ترتيب الكود في ملفات كثيرة تحتاج إلى خريطة وترتيب، وإلا بقي المشروع عاجزا عن البناء أياما.',
    ),
    when: t(
      'A restructure bigger than one screen piece, or moving a whole layer of the project.',
      'إعادة ترتيب أكبر من جزء واحد من الشاشة، أو نقل طبقة كاملة من المشروع.',
    ),
  },
  'qa-engineer': {
    why: t(
      'Passing tests can still ship broken screens. This specialist opens every changed page in both languages, sizes and themes (light and dark).',
      'قد تنجح الاختبارات وتصل مع ذلك شاشات معطلة. هذا المختص يفتح كل صفحة تغيرت في كل لغة وكل حجم وكل مظهر (فاتح وداكن).',
    ),
    when: t(
      'The last gate before you are asked to save a version.',
      'نظرة أخيرة على الصفحات قبل أن يطلب منك حفظ نسخة.',
    ),
  },
  'frontend-security-reviewer': {
    why: t(
      'A leak or an open redirect (a link that can send visitors to any site) looks like normal code in a review. This specialist reports only what it can show an attack path for.',
      'التسريب أو التحويل المفتوح (رابط يمكن أن يرسل الزوار إلى أي موقع) يبدو في المراجعة كأي كود عادي. ولا يبلغ هذا المختص إلا عن الثغرات التي يستطيع أن يبين لها طريق هجوم.',
    ),
    when: t(
      'Before a release, or when sign-in, redirects, secrets, headers (extra information sent with each page) or server code change.',
      'قبل الإصدار، أو عند تغيير تسجيل الدخول أو التحويلات أو الأسرار أو الـ headers (معلومات إضافية ترسل مع كل صفحة) أو كود الخادم.',
    ),
  },
  'i18n-rtl-reviewer': {
    why: t(
      'A missing plural form or a margin fixed to the left or right is invisible to whoever does not read that language. This specialist compares the languages of the project with each other.',
      'من لا يقرأ اللغة لا يرى صيغة جمع ناقصة أو هامشا ثابتا على اليسار أو اليمين. يقارن هذا المختص لغات المشروع بعضها ببعض.',
    ),
    when: t(
      'Text, translation files or text direction changed, in a project with several languages or a right-to-left (Arabic) one.',
      'تغير نص أو ملفات ترجمة أو اتجاه الكتابة، في مشروع متعدد اللغات أو مشروع يكتب من اليمين إلى اليسار (العربية).',
    ),
  },
  'upgrade-analyst': {
    why: t(
      'An upgrade planned from memory misses silent changes. This specialist reads the official guides and maps them to your files.',
      'ترقية مخططة من الذاكرة تفوتها التغييرات الصامتة. يقرأ هذا المختص الأدلة الرسمية ويربطها بملفاتك.',
    ),
    when: t(
      'Before a major upgrade. Not for a routine minor update.',
      'قبل ترقية رئيسية. وليس لتحديث صغير عادي.',
    ),
  },
  'seo-auditor': {
    why: t(
      'A page can look perfect and still tell search engines to stay out. This specialist reads what a crawler (the program a search engine sends to read pages) receives.',
      'قد تبدو الصفحة مثالية وهي تطلب من محركات البحث ألا تفهرسها. يقرأ هذا المختص ما يصل إلى الزاحف (البرنامج الذي يرسله محرك البحث ليقرأ الصفحات).',
    ),
    when: t(
      'A public page changed, or before a launch. Not for a dashboard that needs a sign-in.',
      'تغيرت صفحة عامة، أو قبل الإطلاق. وليس للوحة تحكم تحتاج تسجيل دخول.',
    ),
  },
};
