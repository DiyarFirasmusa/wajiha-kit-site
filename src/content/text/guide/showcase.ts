import type { Bilingual } from '../catalogue.ts';
import type { ProfileId } from './projects.ts';
import { t } from './text.ts';

/** What can you build: one tab per kind, a short description, four things you get, and the address shown in the picture. */
export interface Feature {
  name: Bilingual;
  text: Bilingual;
}

export const showcase: {
  id: ProfileId;
  tab: Bilingual;
  title: Bilingual;
  text: Bilingual;
  features: Feature[];
  say: Bilingual;
  url: string;
}[] = [
  {
    id: 'website',
    tab: t('Website', 'موقع'),
    title: t('Pages your visitors open', 'صفحات يفتحها زوارك'),
    text: t(
      'A portfolio, a menu, a shop, a company site or a blog. You choose the colours and the logo. Once you put it online, anyone can open it from a link or a search, on a phone or a computer.',
      'معرض أعمال، أو قائمة طعام، أو متجر، أو موقع شركة، أو مدونة. تختار الألوان والشعار، وبعد أن تنشره يفتحه أي شخص من رابط أو من البحث، على الهاتف أو الحاسوب.',
    ),
    features: [
      {
        name: t('Fast on phones', 'سريع على الهاتف'),
        text: t(
          'Pages are built to a speed budget for slow phones.',
          'تُبنى الصفحات وفق حدود سرعة للهواتف البطيئة.',
        ),
      },
      {
        name: t('Found in search', 'يظهر في البحث'),
        text: t(
          'Once it is online, search engines can read your pages and show them.',
          'بعد نشره، تستطيع محركات البحث قراءة صفحاتك وعرضها.',
        ),
      },
      {
        name: t('Links share with a picture', 'الروابط تظهر بصورة'),
        text: t(
          'A shared link shows a title and an image in chat apps.',
          'الرابط المشارك يظهر بعنوان وصورة في تطبيقات المحادثة.',
        ),
      },
      {
        name: t('Arabic and English', 'العربية والإنجليزية'),
        text: t(
          'Both languages, with right-to-left done properly.',
          'اللغتان معا، والكتابة من اليمين إلى اليسار مضبوطة.',
        ),
      },
    ],
    say: t(
      '“A shop for handmade soap, with a page for each product.”',
      '«متجر لصابون يدوي، وفيه صفحة لكل منتج».',
    ),
    url: 'my-shop.com',
  },
  {
    id: 'dashboard',
    tab: t('Dashboard', 'لوحة تحكم'),
    title: t('A private place to run things', 'مكان خاص تدير فيه عملك'),
    text: t(
      'Orders, customers, products and reports, for you and your team. Each person sees only what they are allowed to. Without a backend (the program that stores your real data) it starts with sample data.',
      'الطلبات والعملاء والمنتجات والتقارير، لك ولفريقك. ويرى كل شخص ما يُسمح له به فقط. وبلا خادم خلفي (البرنامج الذي يحفظ بياناتك الحقيقية) تبدأ ببيانات تجريبية.',
    ),
    features: [
      {
        name: t('Tables with search', 'جداول مع بحث'),
        text: t(
          'Sort, search and filter, even with thousands of rows.',
          'ترتيب وبحث وتصفية، حتى مع آلاف الصفوف.',
        ),
      },
      {
        name: t('Forms that check input', 'نماذج تتحقق من الإدخال'),
        text: t(
          'Clear messages when something is missing or wrong.',
          'رسائل واضحة عندما ينقص شيء أو يكون خطأ.',
        ),
      },
      {
        name: t('Sign-in and permissions', 'دخول وصلاحيات'),
        text: t(
          'Each person sees only the pages and buttons for them.',
          'يرى كل شخص الصفحات والأزرار التي تخصه فقط.',
        ),
      },
      {
        name: t('Numbers at a glance', 'أرقام بنظرة واحدة'),
        text: t(
          'Totals and charts on the first page you open.',
          'المجاميع والرسوم في أول صفحة تفتحها.',
        ),
      },
    ],
    say: t(
      '“A page with my orders in a table, with filters.”',
      '«صفحة فيها طلباتي في جدول، مع فلاتر».',
    ),
    url: 'admin.my-shop.com',
  },
  {
    id: 'fullstack',
    tab: t('Both', 'الاثنان'),
    title: t('Your website and its dashboard', 'موقعك ولوحة التحكم الخاصة به'),
    text: t(
      'The public pages and the place where you run them, in one project: what you change in the dashboard shows on the site. Without a backend it starts with sample data.',
      'الصفحات العامة والمكان الذي تديرها منه في مشروع واحد: ما تغيّره في اللوحة يظهر في الموقع. وبلا خادم خلفي تبدأ ببيانات تجريبية.',
    ),
    features: [
      {
        name: t('Everything from both', 'كل ما في الاثنين'),
        text: t(
          'All the website gets, and all the dashboard gets.',
          'كل ما يحصل عليه الموقع، وكل ما تحصل عليه اللوحة.',
        ),
      },
      {
        name: t('One project', 'مشروع واحد'),
        text: t('One place to open, run and keep up to date.', 'مكان واحد تفتحه وتشغله وتحدّثه.'),
      },
      {
        name: t('Same data in both', 'بيانات واحدة في الاثنين'),
        text: t(
          'The same products, prices and texts in both.',
          'المنتجات والأسعار والنصوص نفسها في الاثنين.',
        ),
      },
      {
        name: t('Fast site, private dashboard', 'موقع سريع ولوحة خاصة'),
        text: t(
          'The site stays fast for visitors; the dashboard stays private.',
          'يبقى الموقع سريعا للزوار، وتبقى اللوحة خاصة.',
        ),
      },
    ],
    say: t(
      '“A blog on the site, and a page in the dashboard where I write the posts.”',
      '«مدونة في الموقع، وصفحة في اللوحة أكتب فيها المقالات».',
    ),
    url: 'my-shop.com/admin',
  },
];

/** The small live pictures on the six cards of the journey. */
export const journeyWords = {
  /** The six stops, two or three words each. */
  stops: [
    t('You send one message', 'ترسل رسالة'),
    t('You answer and say yes', 'تجيب وتوافق'),
    t('Claude builds and checks', 'يبني Claude ويفحص'),
    t('You decide', 'القرار لك'),
  ],
  lead: t(
    'From the first message to a project you can open and maintain.',
    'من أول رسالة إلى مشروع تفتحه وتصونه.',
  ),
  /** What happens at each stop, one sentence each. */
  details: [
    t('Claude installs the kit for you.', 'يثبّت ⁦Claude⁩ الإضافة لك.'),
    t(
      'A few plain questions, then a short plan. Nothing starts before your yes.',
      'أسئلة بسيطة، ثم خطة قصيرة. ولا يبدأ شيء قبل موافقتك.',
    ),
    t(
      'Pages, forms and sign-in, with sample data. It tests the work and fixes what fails.',
      'صفحات ونماذج وتسجيل دخول، ببيانات تجريبية. ويختبر العمل ويصلح ما يفشل.',
    ),
    t('You get a short report and decide what to keep.', 'يصلك تقرير قصير، وتقرر ما تحتفظ به.'),
  ],
  noteLine: t(
    'Four steps, from one message to a project you can open.',
    'أربع خطوات، من رسالة واحدة إلى مشروع تفتحه.',
  ),
  endTitle: t('At the end', 'في النهاية'),
  end: [
    t('Nothing is saved or published without your yes.', 'لا يُحفظ ولا يُنشر شيء دون موافقتك.'),
    t('It asks before risky steps.', 'يسألك قبل الخطوات الخطرة.'),
    t('You decide what to keep.', 'أنت تقرر ما تحتفظ به.'),
  ],
  endDetail: [
    t(
      'Everything stays in a folder on your computer until you say so.',
      'كل شيء يبقى في مجلد على حاسوبك حتى تقول.',
    ),
    t(
      'Installing programs and deleting files need your permission.',
      'تثبيت البرامج وحذف الملفات يحتاجان إذنك.',
    ),
    t(
      'Keep this version, change it, or start over.',
      'احتفظ بهذه النسخة أو عدّلها أو ابدأ من جديد.',
    ),
  ],
  install: t('Please install Wajiha Kit…', 'من فضلك ثبّت واجهة…'),
  ask: t('What are we building?', 'ماذا سنبني؟'),
  options: [t('Dashboard', 'لوحة تحكم'), t('Website', 'موقع'), t('Both', 'الاثنان')],
  plan: [
    t('Orders, customers, products', 'الطلبات والعملاء والمنتجات'),
    t('Arabic and English', 'العربية والإنجليزية'),
    t('Light and dark', 'فاتح وداكن'),
  ],
  start: t('Yes, start', 'نعم، ابدأ'),
  pages: [
    t('Orders page', 'صفحة الطلبات'),
    t('Customers page', 'صفحة العملاء'),
    t('Sign-in screen', 'شاشة الدخول'),
  ],
  checks: [
    t('Mistakes: none', 'الأخطاء: لا شيء'),
    t('Tests: passed', 'الاختبارات: نجحت'),
    t('Reviewer: done', 'المراجِع: تم'),
  ],
  save: t('Save this version?', 'هل أحفظ هذه النسخة؟'),
  yes: t('Yes', 'نعم'),
  no: t('Not yet', 'ليس الآن'),
};

/** The install panel. */
export const installWords = {
  title: t('Start in two steps', 'ابدأ بخطوتين'),
  lead: t(
    'Wajiha Kit is free. You send one message, and Claude installs the kit for you.',
    '«واجهة» مجانية. ترسل رسالة واحدة، ويثبّت ⁦Claude⁩ الإضافة بنفسه.',
  ),
  needsTitle: t('What you need', 'ما تحتاجه'),
  needsList: [
    t(
      'The Claude app, with a plan that includes the Code tab.',
      'تطبيق ⁦Claude⁩، بخطة تتضمن تبويب ⁦Code⁩.',
    ),
    t('A computer.', 'حاسوب.'),
    t(
      'Claude installs the small helper programs for you, after you say yes.',
      'يثبّت ⁦Claude⁩ البرامج الصغيرة بعد موافقتك.',
    ),
  ],
  helpers: t(
    'Claude checks that jq, Node and git are on your computer and helps you install them if they are not. Claude’s plans and prices are set by Anthropic, not by this kit.',
    'يتأكد ⁦Claude⁩ أن ⁦jq⁩ و⁦Node⁩ و⁦git⁩ على حاسوبك ويساعدك في تثبيتها إن لم تكن. وخطط ⁦Claude⁩ وأسعارها تحددها ⁦Anthropic⁩ لا الإضافة.',
  ),
  needsDetail: [
    t('The Code tab comes with some plans.', 'تبويب ⁦Code⁩ يأتي مع بعض الخطط.'),
    t('Windows, Mac or Linux. A phone is not enough.', 'ويندوز أو ماك أو لينكس. الهاتف لا يكفي.'),
    t('Claude checks them and asks first.', 'يتحقق ⁦Claude⁩ منها ويسألك أولا.'),
  ],
  stepsShort: [
    t(
      'Make an empty folder, like “my-shop”. In the Claude app, choose Code and open it.',
      'أنشئ مجلدا فارغا، مثل «⁦my-shop⁩». في تطبيق ⁦Claude⁩ اختر ⁦Code⁩ وافتح المجلد.',
    ),
    t(
      'Copy the message, paste it and send it. Allow the commands in it when Claude asks.',
      'انسخ الرسالة والصقها وأرسلها. واسمح بالأوامر التي فيها عندما يسألك ⁦Claude⁩.',
    ),
  ],
  caution: t(
    'If a command you do not recognise appears, press Deny and ask Claude why. When it asks what you are doing, choose “New project”.',
    'وإن ظهر أمر لا تعرفه فاضغط «رفض» واسأل ⁦Claude⁩ لماذا يحتاجه. وعندما يسألك ماذا تفعل، اختر «مشروع جديد».',
  ),
  moreTitle: t('Notes before you start', 'ملاحظات قبل أن تبدأ'),
  windows: t(
    'You can use it on Windows. Some of the safety checks were only tried by hand there, so some may not work as expected: keep a copy of any important file.',
    'تستطيع استخدامها على ويندوز. وبعض فحوص الأمان جُرّبت يدويا هناك فقط، فقد لا يعمل بعضها كما هو متوقع: احتفظ بنسخة من أي ملف مهم.',
  ),
  reopen: t(
    'If Claude installs jq for you, close the Claude app and open it again, then send: “Continue setting up my project.”',
    'وإن ثبّت ⁦Claude⁩ أداة ⁦jq⁩ لك، فأغلق تطبيق ⁦Claude⁩ وافتحه من جديد، ثم أرسل: «تابع تجهيز مشروعي».',
  ),
  tonight: t(
    'At the end you will see your site on your own computer only. Putting it online is a separate step, and a hosting service may charge for it.',
    'وفي النهاية سترى موقعك على حاسوبك وحده. ونشره على الإنترنت خطوة منفصلة، وقد تأخذ خدمة الاستضافة مقابلا عنها.',
  ),
  copy: t('Copy the message', 'انسخ الرسالة'),
  copied: t('Copied. Paste it in Claude', 'نُسخت. الصقها في Claude'),
  failed: t('Select it and copy', 'حدّدها وانسخها'),
  send: t('Paste it in the message box and press Enter.', 'الصقها في خانة الرسائل واضغط Enter.'),
  phone: t(
    'On your phone? Send yourself the link of this page, open it on your computer, and copy the message there.',
    'أنت على الهاتف؟ أرسل رابط هذه الصفحة إلى نفسك، وافتحه على حاسوبك، ثم انسخ الرسالة من هناك.',
  ),
  folder: t('Choose folder', 'اختر مجلدا'),
  reply: t('Reply to Claude…', 'رد على Claude…'),
  slash: t('Then type / and pick', 'ثم اكتب / واختر'),
  illustration: t(
    'An illustration, not a measurement. Wajiha Kit builds the files on your computer and publishes nothing.',
    'رسم توضيحي وليس قياسا. تبني «واجهة» الملفات على حاسوبك ولا تنشر شيئا.',
  ),
  differs: t(
    'Site builders host and publish your site for you. Wajiha Kit builds the files on your computer, inside Claude, and publishes nothing.',
    'منصات بناء المواقع تستضيف موقعك وتنشره لك. أما واجهة فتبني الملفات على حاسوبك داخل ⁦Claude⁩، ولا تنشر شيئا.',
  ),
  hint: t('Claude asks your permission before each command.', 'ويسألك ⁦Claude⁩ إذنك قبل كل أمر.'),
  source: t('This installs code from one source only:', 'يثبّت هذا الكود من مصدر واحد فقط:'),
  madeBy: t('Made by', 'صنعها'),
  other: t('Have a project already?', 'لديك مشروع؟'),
};

export { compare, howWords, type Gain, type HowStep } from './compare.ts';
