import type { Bilingual } from '../catalogue.ts';
import { t } from './text.ts';

/** What `/wajiha-kit:mode list` prints, in plain words. */
export const modeGroups = [
  {
    title: t('Modes for the whole project', 'أنماط للمشروع كله'),
    lead: t(
      'Saved with your project, so everyone who works on it shares them.',
      'تُحفظ مع مشروعك، فيشترك فيها كل من يعمل عليه.',
    ),
    modes: [
      [
        'new',
        t('Build to the kit’s standards from the first file.', 'ابنِ حسب معايير الإضافة من أول ملف.'),
      ],
      [
        'existing',
        t(
          'The default. The assistant follows how your project already works and adds no extra limits.',
          'الافتراضي. يتبع المساعد ما يفعله مشروعك الآن، ولا يضيف أي قيود.',
        ),
      ],
      [
        'maintenance',
        t(
          'Keep an old app running. Only fixes and security updates, and no new libraries (code written by others).',
          'حافظ على تشغيل تطبيق قديم. إصلاحات وتحديثات أمان فقط، وبدون مكتبات جديدة (كود كتبه غيرك).',
        ),
      ],
      [
        'refactor',
        t(
          'Fix an old project step by step. You approve each step, and the aim is that what the app does stays the same.',
          'إصلاح مشروع قديم خطوة بخطوة. توافق على كل خطوة، والمقصود أن يبقى ما يفعله التطبيق كما هو.',
        ),
      ],
      [
        'upgrade',
        t(
          'Move one group of libraries to a newer version, step by step, with your approval at each step.',
          'انقل مجموعة مكتبات واحدة إلى إصدار أحدث، خطوة بخطوة، وبموافقتك في كل خطوة.',
        ),
      ],
      [
        'freeze',
        t(
          'For the days before a release: only fixes. No change to libraries or tool settings.',
          'لأيام ما قبل الإصدار: إصلاحات فقط، وبلا تغيير في المكتبات أو إعدادات الأدوات.',
        ),
      ],
    ],
  },
  {
    title: t('Modes for one job on this computer', 'أنماط لعمل واحد على هذا الجهاز'),
    lead: t(
      'For one task on one computer. They are never saved with the project.',
      'لمهمة واحدة على جهاز واحد. ولا تُحفظ مع المشروع أبدا.',
    ),
    modes: [
      [
        'hotfix',
        t(
          'The smallest safe fix for something already live. By default it touches at most five code files.',
          'أصغر إصلاح آمن لشيء منشور بالفعل. وهو افتراضيا لا يلمس أكثر من خمسة ملفات كود.',
        ),
      ],
      [
        'read-only',
        t(
          'Look and report, change nothing. It may only write in the reports folder.',
          'انظر واكتب تقريرا ولا تغير شيئا. يُسمح له بالكتابة في مجلد التقارير فقط.',
        ),
      ],
      [
        'prototype',
        t(
          'Try an idea in its own folder, away from the real code.',
          'جرّب فكرة في مجلد خاص بها، بعيدا عن الكود الحقيقي.',
        ),
      ],
    ],
  },
] as const;

export type ModeName = (typeof modeGroups)[number]['modes'][number][0];

const keepsTests = t(
  'No removed or skipped tests, and no refreshed test snapshots (saved results that tests compare with).',
  'لا يحذف المساعد أي اختبار ولا يتخطاه، ولا يجدد لقطات الاختبار (النتائج المحفوظة التي تقارن بها الاختبارات).',
);
// The shared first sentence, then the mode's own limit. Joined, not a template literal: the i18n validator reads
// a template literal inside t() as a dynamic translation key, and this t() is the bilingual pair helper.
const also = (en: string, ar: string): Bilingual =>
  t([keepsTests.en, en].join(' '), [keepsTests.ar, ar].join(' '));

/** What `/wajiha-kit:mode list` says is enforced. */
export const modeHeld: Record<ModeName, Bilingual> = {
  new: t('Nothing extra.', 'لا شيء إضافي.'),
  existing: t('Nothing extra. It is the default.', 'لا شيء إضافي. هذا هو النمط الافتراضي.'),
  maintenance: also('No new libraries.', 'ولا يضيف مكتبات جديدة.'),
  refactor: also('No new comments that hide warnings.', 'ولا يضيف تعليقات جديدة تخفي التحذيرات.'),
  upgrade: also(
    'No new comments that hide warnings, and no forced installs.',
    'ولا يضيف تعليقات جديدة تخفي التحذيرات، ولا يثبّت المكتبات بالإجبار.',
  ),
  freeze: also(
    'No edits to package.json (the list of libraries), lock files or tool settings.',
    'ولا يغير ⁦package.json⁩ (قائمة المكتبات)، ولا ملفات القفل، ولا إعدادات الأدوات.',
  ),
  hotfix: also(
    'No edits to package.json (the list of libraries), lock files or tool settings, and at most five code files unless you set another number.',
    'ولا يغير ⁦package.json⁩ (قائمة المكتبات)، ولا ملفات القفل، ولا إعدادات الأدوات، ولا يلمس أكثر من خمسة ملفات كود إلا إذا حددت رقما آخر.',
  ),
  'read-only': t(
    'No edit outside the report folder. In the command window and in tools that connect to other services, it only reads.',
    'لا يغير شيئا خارج مجلد التقارير. وفي نافذة الأوامر والأدوات التي تتصل بخدمات أخرى يقرأ فقط.',
  ),
  prototype: t(
    'No edit outside the prototype folder, no library changes, and no saving a version or uploading.',
    'لا يغير شيئا خارج مجلد النموذج الأولي، ولا يغير المكتبات، ولا يحفظ نسخة ولا يرفع شيئا.',
  ),
};

/** Why each mode exists. */
export const modeWhy: Record<ModeName, Bilingual> = {
  new: t(
    'An empty folder has no habits yet, so the shortcuts of day one become the structure.',
    'المجلد الفارغ لا عادات فيه بعد، فتصبح اختصارات اليوم الأول هي البنية.',
  ),
  existing: t(
    'A working project already has a shape. Forcing another shape turns each change into a rewrite.',
    'المشروع الذي يعمل له شكله. وإذا فرضت عليه شكلا آخر، صار كل تغيير إعادة كتابة.',
  ),
  maintenance: t(
    'An old app that earns money should not be modernised by accident.',
    'التطبيق القديم الذي يجلب المال يجب ألا يُحدَّث دون قصد.',
  ),
  refactor: t(
    'Cleaning the whole project while adding features breaks both.',
    'إذا نظفت المشروع كله وأنت تضيف ميزات، يفسد الأمر كله.',
  ),
  upgrade: t(
    'An upgrade mixed with other work cannot be tested on its own or undone.',
    'إذا اختلطت الترقية بعمل آخر، لا تستطيع اختبارها وحدها ولا التراجع عنها.',
  ),
  freeze: t(
    'The last days before a release are for making it stable, not bigger.',
    'الأيام الأخيرة قبل الإصدار لجعله مستقرا، لا لجعله أكبر.',
  ),
  hotfix: t(
    'When the live site is broken, every extra line adds risk.',
    'عندما يتعطل الموقع المنشور، كل سطر إضافي يزيد الخطر.',
  ),
  'read-only': t(
    'A review is worth more when the code cannot change while you read it.',
    'قيمة المراجعة أكبر حين لا يتغير الكود أثناء قراءتك له.',
  ),
  prototype: t(
    'An experiment is fast only when it cannot leak into real code.',
    'تكون التجربة سريعة فقط حين لا تختلط بالكود الحقيقي.',
  ),
};

/** The mode commands, in order. */
export const modeCommands = [
  '/wajiha-kit:mode list',
  '/wajiha-kit:mode status',
  '/wajiha-kit:mode off',
] as const;
