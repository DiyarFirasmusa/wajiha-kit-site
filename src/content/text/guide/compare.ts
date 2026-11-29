import type { Bilingual } from '../catalogue.ts';
import type { ChatEvent } from './chat.ts';
import { t } from './text.ts';

/** Why use the kit and not an AI on its own: two pictures of the result, then six gains. */
export interface Gain {
  name: Bilingual;
  text: Bilingual;
  instead: Bilingual;
  /** Two or three words for the problem, and a short example of each side, as it looks in a project. */
  short: Bilingual;
  bad: string;
  good: string;
}

export const compare = {
  title: t('Why not just ask an AI?', 'لماذا لا تسأل الذكاء الاصطناعي وحده؟'),
  lead: t(
    'An AI on its own can write code. Wajiha Kit gives it a fixed way to build, and checks the result before you see it.',
    'الذكاء الاصطناعي وحده يستطيع كتابة الكود. وتعطيه واجهة طريقة بناء ثابتة، وتفحص النتيجة قبل أن تراها.',
  ),
  without: t('Claude on its own', '\u2066Claude\u2069 وحده'),
  with: t('Claude with Wajiha Kit', '\u2066Claude\u2069 مع واجهة'),
  broken: t('Build failed · broken on phones', 'فشل البناء · مكسور على الهاتف'),
  fine: t('No mistakes · tests passed', 'لا أخطاء · نجحت الاختبارات'),
  instead: t('Instead of', 'بدلا من'),
  /** The same request, two results: a frame with a line you drag between them. */
  slider: {
    lead: t(
      'The same request, two results. Drag the line to see the difference.',
      'الطلب نفسه، ونتيجتان. اسحب الخط لترى الفرق.',
    ),
    ask: t('“I want a dashboard to manage my shop orders”', '«أريد لوحة تحكم لإدارة طلبات متجري»'),
    drag: t('Move the line between the two results', 'حرّك الخط بين النتيجتين'),
    cue: t('Drag to compare', 'اسحب لتقارن'),
    orders: t('Orders', 'الطلبات'),
    customers: t('Customers', 'العملاء'),
    products: t('Products', 'المنتجات'),
    search: t('Search orders…', 'ابحث في الطلبات…'),
    newOrder: t('New order', 'طلب جديد'),
    statAll: t('orders', 'طلب'),
    statWait: t('being prepared', 'قيد التجهيز'),
    statDone: t('delivered', 'تم التسليم'),
    row1: t('Sara · 3 items', 'سارة · 3 قطع'),
    row2: t('Ali · 1 item', 'علي · قطعة واحدة'),
    row3: t('Noor · 5 items', 'نور · 5 قطع'),
    row4: t('Omar · 2 items', 'عمر · قطعتان'),
    done: t('Delivered', 'تم التسليم'),
    wait: t('Preparing', 'قيد التجهيز'),
    saved: t('Saved', 'تم الحفظ'),
    error: t('Error: could not load the data', 'خطأ: تعذر تحميل البيانات'),
    broken: t('Orders Page (copy)', 'صفحة الطلبات (نسخة)'),
    results: [
      t(
        'Claude looks for mistakes before you see the project',
        'يبحث Claude عن الأخطاء قبل أن ترى المشروع',
      ),
      t('Arabic and phones follow written rules', 'العربية والهاتف تتبعان قواعد مكتوبة'),
      t('Works on phones and in dark mode', 'يعمل على الهاتف وفي الوضع الداكن'),
      t('Every file is yours, on your computer', 'كل ملف ملكك، على حاسوبك'),
    ],
    resultsDetail: [
      t('It tests the pages and fixes what fails.', 'يختبر الصفحات ويصلح ما يفشل.'),
      t('Right-to-left and small screens are checked.', 'يفحص اتجاه الكتابة والشاشات الصغيرة.'),
      t('Both light and dark look right.', 'يبدو الوضعان الفاتح والداكن سليمين.'),
      t('Nothing is stored anywhere else.', 'لا يُخزَّن شيء في مكان آخر.'),
    ],
  },
  gains: [
    {
      name: t('Plain questions', 'أسئلة بسيطة'),
      text: t(
        'The kit picks the setup, the way a good team would.',
        'تقترح الإضافة الإعداد، كما يقترحه فريق جيد.',
      ),
      instead: t(
        'questions about libraries and frameworks you do not know',
        'أسئلة عن مكتبات وأطر عمل لا تعرفها',
      ),
      short: t('Technical questions', 'أسئلة تقنية'),
      bad: 'redux? zustand? vite? next?',
      good: '? dashboard · website · both',
    },
    {
      name: t('One clear structure', 'هيكل واحد واضح'),
      text: t(
        'Every file has its place, and it is the same every time.',
        'لكل ملف مكانه، وهو نفسه في كل مرة.',
      ),
      instead: t('a different layout every time you ask', 'ترتيب مختلف في كل مرة تطلب فيها'),
      short: t('A random layout', 'ترتيب عشوائي'),
      bad: 'src/new/stuff/page2.tsx',
      good: 'src/pages/orders.tsx',
    },
    {
      name: t('Checked before “done”', 'يُفحص قبل «تم»'),
      text: t(
        'It looks for mistakes and runs tests before it tells you it is finished.',
        'يبحث عن الأخطاء ويجري الاختبارات قبل أن يخبرك أنه انتهى.',
      ),
      instead: t('“done” while something is broken', '«تم» وهناك شيء معطل'),
      short: t('“Done”, but broken', '«تم» وهو معطل'),
      bad: 'done ✓ · build ✕',
      good: 'checks ✓ · tests ✓ · done',
    },
    {
      name: t('It reuses what you have', 'يعيد استخدام ما عندك'),
      text: t(
        'It finds the button you already have and uses it again.',
        'يجد الزر الموجود عندك ويعيد استخدامه.',
      ),
      instead: t('a third copy of the same button', 'نسخة ثالثة من الزر نفسه'),
      short: t('Copies', 'تكرار'),
      bad: 'Button2.tsx · button-new.tsx',
      good: 'components/Button.tsx ↺',
    },
    {
      name: t('Arabic and phones from day one', 'العربية والهاتف من البداية'),
      text: t(
        'Right to left and small screens work from the first page.',
        'الكتابة من اليمين إلى اليسار والشاشات الصغيرة تعمل من أول صفحة.',
      ),
      instead: t('a layout that breaks in Arabic or on a phone', 'شكل يختل بالعربية أو على الهاتف'),
      short: t('Arabic breaks', 'العربية تختل'),
      bad: '/ar → layout ✕',
      good: '/ar ✓ · /en ✓ · phone ✓',
    },
    {
      name: t('Stops known risky steps', 'توقف الخطوات الخطرة المعروفة'),
      text: t(
        'Known risky steps, like force pushes or publishing, are refused.',
        'الخطوات الخطرة المعروفة، مثل الرفع القسري والنشر، تُرفض.',
      ),
      instead: t('a risky step run without asking', 'خطوة خطرة تُنفذ دون سؤال'),
      short: t('Risky steps', 'خطوات خطرة'),
      bad: 'git push --force',
      good: 'git push --force → blocked',
    },
  ] as Gain[],
};

/** "How it works": the whole first run, step by step, on one road. Each step has its screen, a line on what happens, and whose move it is. */
export interface HowStep {
  who: 'you' | 'kit';
  title: Bilingual;
  text: Bilingual;
  move: Bilingual;
  /** What the Claude window shows; the last step shows the project instead. */
  chat?: ChatEvent[];
}

export const howWords = {
  move: t('Your move', 'دورك'),
  kit: t('Claude’s turn', 'دور Claude'),
  steps: [
    {
      who: 'you',
      title: t('You send one message', 'ترسل رسالة واحدة'),
      text: t(
        'You paste it into the Claude app, and Claude installs the kit for you.',
        'تلصقها في تطبيق Claude، فيثبّت لك الإضافة.',
      ),
      move: t('Paste one message.', 'الصق رسالة واحدة.'),
      chat: [
        {
          kind: 'user',
          text: t(
            'Please install the Wajiha Kit plugin for this project.',
            'من فضلك ثبّت إضافة Wajiha Kit لهذا المشروع.',
          ),
        },
        { kind: 'tool', text: t('Added the kit’s source', 'أضفت مصدر الإضافة'), mark: 'ok' },
        { kind: 'tool', text: t('Installed Wajiha Kit', 'ثبّتُّ واجهة'), mark: 'ok' },
      ],
    },
    {
      who: 'you',
      title: t('You pick what to build', 'تختار ما تبنيه'),
      text: t(
        'A dashboard, a website, or both in one project.',
        'لوحة تحكم، أو موقع، أو الاثنان في مشروع واحد.',
      ),
      move: t('Pick one answer.', 'اختر إجابة واحدة.'),
      chat: [
        {
          kind: 'claude',
          text: t(
            'Let’s set up your project. A few quick questions, nothing technical.',
            'لنجهز مشروعك. بضعة أسئلة سريعة، ولا شيء تقني.',
          ),
        },
        {
          kind: 'ask',
          question: t('What are we building?', 'ماذا سنبني؟'),
          options: [t('A dashboard', 'لوحة تحكم'), t('A website', 'موقع'), t('Both', 'الاثنان')],
          picked: 0,
        },
      ],
    },
    {
      who: 'you',
      title: t('You describe your project', 'تصف مشروعك'),
      text: t(
        'In your own words: what it holds, and what people do in it.',
        'بكلماتك: ماذا يحتوي، وماذا يفعل الناس فيه.',
      ),
      move: t('Write a few lines, as you would to a person.', 'اكتب بضعة أسطر، كما تكتب لشخص.'),
      chat: [
        {
          kind: 'claude',
          text: t(
            'Tell me about your project: what it contains and what people can do in it.',
            'حدّثني عن مشروعك: ماذا يحتوي، وماذا يستطيع الناس أن يفعلوا فيه.',
          ),
        },
        {
          kind: 'user',
          text: t(
            'My team sees the orders, changes their status, and manages customers and products.',
            'يرى فريقي الطلبات ويغير حالتها، ويدير العملاء والمنتجات.',
          ),
        },
      ],
    },
    {
      who: 'you',
      title: t('Design and languages', 'التصميم واللغات'),
      text: t(
        'Share a design or a site you like, and choose Arabic, English or both.',
        'شارك تصميما أو موقعا يعجبك، واختر العربية أو الإنجليزية أو الاثنتين.',
      ),
      move: t('Answer two quick questions.', 'أجب عن سؤالين سريعين.'),
      chat: [
        {
          kind: 'ask',
          question: t('Do you have a design?', 'هل عندك تصميم؟'),
          options: [
            t('A Figma link or pictures', 'رابط Figma أو صور'),
            t('A site I like', 'موقع يعجبني'),
            t('Not yet', 'ليس بعد'),
          ],
          picked: 1,
        },
        {
          kind: 'ask',
          question: t('Which languages?', 'أي لغات؟'),
          options: [t('Arabic', 'العربية'), t('English', 'الإنجليزية'), t('Both', 'الاثنتان')],
          picked: 2,
        },
      ],
    },
    {
      who: 'you',
      title: t('You approve the plan', 'توافق على الخطة'),
      text: t(
        'You see a short plan first. Nothing starts before your yes.',
        'ترى خطة قصيرة أولا. ولا يبدأ شيء قبل موافقتك.',
      ),
      move: t('Say yes, or ask for a change.', 'قل نعم، أو اطلب تعديلا.'),
      chat: [
        {
          kind: 'claude',
          text: t(
            'The plan: a shop dashboard with orders, customers and products, in Arabic and English, light and dark. Shall I start?',
            'الخطة: لوحة متجر فيها الطلبات والعملاء والمنتجات، بالعربية والإنجليزية، بوضع فاتح وداكن. هل أبدأ؟',
          ),
        },
        { kind: 'user', text: t('Yes, start', 'نعم، ابدأ') },
      ],
    },
    {
      who: 'kit',
      title: t('Claude builds and checks', 'يبني Claude ويفحص'),
      text: t(
        'Pages, forms and sign-in, with sample data. It tests the work and fixes what fails.',
        'صفحات ونماذج وتسجيل دخول، ببيانات تجريبية. ويختبر العمل ويصلح ما يفشل.',
      ),
      move: t(
        'Wait a few minutes. It asks you before any risky step.',
        'انتظر بضع دقائق. ويسألك قبل أي خطوة خطرة.',
      ),
      chat: [
        {
          kind: 'tool',
          text: t('Made the pages and the sign-in screen', 'أنشأت الصفحات وشاشة الدخول'),
          mark: 'ok',
        },
        { kind: 'tool', text: t('Checked for mistakes: none', 'فحصت الأخطاء: لا شيء'), mark: 'ok' },
        {
          kind: 'tool',
          text: t('Ran the tests: all passed', 'أجريت الاختبارات: نجحت كلها'),
          mark: 'ok',
        },
        { kind: 'tool', text: t('A reviewer read the work', 'قرأ مراجع العمل'), mark: 'ok' },
      ],
    },
    {
      who: 'you',
      title: t('You open it and decide', 'تفتحه وتقرر'),
      text: t(
        'It opens on your computer. You click around, then keep it, change it or start over.',
        'يفتح على حاسوبك. تتصفحه، ثم تحتفظ به أو تعدّله أو تبدأ من جديد.',
      ),
      move: t('Look around, then choose what to keep.', 'تصفحه، ثم اختر ما تحتفظ به.'),
    },
  ] as HowStep[],
};
