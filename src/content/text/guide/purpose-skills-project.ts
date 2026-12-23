import type { Purpose } from './purpose.ts';
import { t } from './text.ts';

export const projectSkillPurpose: Record<string, Purpose> = {
  'build-from-reference': {
    why: t(
      'A screen built from memory of the design drifts: a gap here, a size there. This skill measures the screen against the reference after every round, so “matches” is a number and not an opinion.',
      'الشاشة المبنية من الذاكرة تبتعد عن التصميم: مسافة هنا وحجم هناك. تقيس هذه المهارة الشاشة مقابل المرجع بعد كل جولة، فتصبح «المطابقة» رقما لا رأيا.',
    ),
    when: t(
      'You ask for a page or a section like the reference, like the design or like another site. With a Figma link, figma-match reads the exact values beside it.',
      'تطلب صفحة أو قسما مثل المرجع أو مثل التصميم أو مثل موقع آخر. ومع رابط Figma تقرأ figma-match القيم الدقيقة معها.',
    ),
  },
  'print-report': {
    why: t(
      'A page that looks fine on screen often prints badly: a table cut at the edge, a row split between two sheets, the menu printed on the paper. Official papers cannot go out like that.',
      'الصفحة التي تبدو سليمة على الشاشة كثيرا ما تطبع بشكل سيئ: جدول مقطوع عند الحافة، صف منقسم بين ورقتين، القائمة مطبوعة على الورق. الأوراق الرسمية لا تخرج هكذا.',
    ),
    when: t(
      'Anything meant for paper or PDF: a report, a certificate, a receipt, an official letter, or when someone says the print comes out cut.',
      'أي شيء معد للورق أو PDF: تقرير أو شهادة أو وصل أو كتاب رسمي، أو عندما يقول أحد إن الطباعة تخرج مقطوعة.',
    ),
  },
  'pattern-miner': {
    why: t(
      'In a project that already exists, the assistant’s default style is a stranger. New code that looks different from the rest costs time in every review. This skill shows the assistant your own examples first.',
      'في مشروع قائم يكون أسلوب المساعد الافتراضي غريبا عنه. والكود الجديد الذي يختلف شكله عن الباقي يكلف وقتا في كل مراجعة. تعرض هذه المهارة على المساعد أمثلتك أنت أولا.',
    ),
    when: t(
      'Before writing code in an existing project, after setup on one, or when new code does not look like the code around it.',
      'قبل كتابة كود في مشروع قائم، وبعد الإعداد عليه، أو عندما لا يشبه الكود الجديد ما حوله.',
    ),
  },
  'contract-sync': {
    why: t(
      'An assistant can write a request to an address that sounds right and does not exist. Nobody notices until the screen fails. Comparing with the backend’s own file catches it in seconds.',
      'قد يكتب المساعد طلبا إلى عنوان يبدو صحيحا وهو غير موجود. ولا ينتبه أحد حتى تفشل الشاشة. المقارنة مع ملف الخادم نفسه تكشف ذلك في ثوان.',
    ),
    when: t(
      'Before and after writing requests to the backend, when the backend was updated, or when a request answers “not found”.',
      'قبل كتابة الطلبات إلى الخادم وبعدها، وعندما يتحدث الخادم، أو عندما يرد طلب بـ«غير موجود».',
    ),
  },
  'visual-qa': {
    why: t(
      'Tests can pass while the page is broken to the eye: a button off the screen on a phone, text over a picture. Only looking at the real page finds that.',
      'قد تنجح الاختبارات والصفحة مكسورة أمام العين: زر خارج الشاشة على الجوال، نص فوق صورة. لا يكشف ذلك إلا النظر إلى الصفحة الحقيقية.',
    ),
    when: t(
      'When work on a screen is finished, before “done” or a commit, or when you say it looks wrong or ask for a phone test.',
      'عند انتهاء العمل على شاشة، قبل «انتهيت» أو قبل الحفظ في git، أو عندما تقول إن الشكل غير صحيح أو تطلب اختبارا على الجوال.',
    ),
  },
};
