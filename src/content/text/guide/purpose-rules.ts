import type { Bilingual } from '../catalogue.ts';
import type { HookEvent } from '../types.ts';
import { t } from './text.ts';

export const rulePurpose: Record<string, Bilingual> = {
  'shared/accessibility.md': t(
    'So the app works with a keyboard, with a screen reader and on a 320 pixel wide screen, in the places that usually get forgotten.',
    'ليعمل التطبيق بلوحة المفاتيح وقارئ الشاشة وعلى عرض 320 بكسل، في الأماكن التي تنسى عادة.',
  ),
  'shared/dependencies.md': t(
    'So a package (a ready-made piece of code from other people) is checked before it runs on your machine and in your builds.',
    'لتفحص الحزمة (قطعة كود جاهزة كتبها آخرون) قبل أن تعمل على جهازك وفي عمليات البناء.',
  ),
  'shared/formatting.md': t(
    'So an amount, a date or a search is right in every language and time zone.',
    'ليظهر المبلغ والتاريخ والبحث صحيحا في كل لغة وكل منطقة زمنية.',
  ),
  'shared/git.md': t(
    'So branches, saved versions (commits) and pull requests stay under your control.',
    'لتبقى الفروع والنسخ المحفوظة (commits) والـ pull requests تحت سيطرتك.',
  ),
  'shared/i18n.md': t(
    'So no language is left behind and every text can be found by its key.',
    'حتى لا تتأخر أي لغة، ويسهل إيجاد كل نص بمفتاحه.',
  ),
  'shared/naming.md': t(
    'So the next person guesses a file’s name correctly the first time.',
    'ليخمن من يأتي بعدك اسم الملف صحيحا من أول مرة.',
  ),
  'shared/project.md': t(
    'So facts only your team knows are not rediscovered or guessed in every session.',
    'حتى لا يكتشف المساعد في كل جلسة ما يعرفه فريقك وحده، ولا يخمنه.',
  ),
  'shared/quality-bar.md': t(
    'So “done” means the same thing every time, with proof.',
    'لتعني «انتهيت» الشيء نفسه في كل مرة، مع دليل.',
  ),
  'shared/react.md': t(
    'So screen pieces stay small, hooks (small reusable pieces of logic) stay correct and any session writes React the same way.',
    'لتبقى أجزاء الشاشة صغيرة والـ hooks (قطع منطق صغيرة يعاد استخدامها) صحيحة، وتكتب كل جلسة React بالطريقة نفسها.',
  ),
  'shared/rtl.md': t(
    'So Arabic (right-to-left) and English are both right from the start, not patched afterwards.',
    'ليعمل كل شيء صحيحا بالعربية (من اليمين إلى اليسار) والإنجليزية من أول البناء، لا بترقيع بعده.',
  ),
  'shared/scope.md': t(
    'So the assistant neither stops halfway nor changes what you never asked for.',
    'حتى لا يتوقف المساعد في منتصف العمل، ولا يغير ما لم تطلبه.',
  ),
  'shared/security.md': t(
    'So what a user types cannot become a script, a redirect or a leaked token (a secret that proves who someone is).',
    'حتى لا يتحول ما يكتبه المستخدم إلى سكربت أو تحويل أو token مسرب (سر يثبت من هو الشخص).',
  ),
  'shared/styles.md': t(
    'So colour, type and spacing come from your design system and layouts do not jump.',
    'لتأتي الألوان والخطوط والمسافات من نظام التصميم عندك، ولا يقفز التخطيط.',
  ),
  'shared/testing.md': t(
    'So tests catch real breakage without becoming slow or flaky (failing at random).',
    'لتكشف الاختبارات الأعطال الحقيقية دون أن تصبح بطيئة أو غير مستقرة (تفشل عشوائيا).',
  ),

  'shared/typescript.md': t(
    'So the type check (which looks for mistakes in the code) really checks, whatever the TypeScript version.',
    'ليعمل فحص الأنواع (الذي يبحث عن أخطاء في الكود) فعلا مهما كان إصدار TypeScript.',
  ),

  'website/api-layer.md': t(
    'So the server and the browser call your backend (its API) safely, and an error is shown once.',
    'ليستدعي الخادم والمتصفح الخادم الخلفي (الـ API) بأمان، ويظهر الخطأ مرة واحدة فقط.',
  ),
  'website/data-loading.md': t(
    'So data is in the first HTML the server sends and is never fetched twice.',
    'لتكون البيانات في أول HTML يرسله الخادم، ولا تجلب مرتين أبدا.',
  ),
  'website/performance.md': t(
    'So speed on a cheap phone is a limit, not a hope.',
    'لتكون السرعة على هاتف رخيص حدا ثابتا، لا أمنية.',
  ),
  'website/routing-ssr.md': t(
    'So every page address is built, redirected and fails correctly on the server.',
    'ليعمل كل عنوان على الخادم بشكل صحيح، في العرض والتحويل والفشل.',
  ),
  'website/seo-share.md': t(
    'So each page can be found by search engines and looks right when shared.',
    'ليسهل على محركات البحث إيجاد كل صفحة، وتظهر بشكل صحيح عند مشاركتها.',
  ),

  'dashboard/api-layer.md': t(
    'So one client owns tokens (secrets that prove who is signed in), errors and keys instead of every screen.',
    'ليتولى عميل واحد الـ tokens (أسرار تثبت من سجل دخوله) والأخطاء والمفاتيح، بدل أن تتولاها كل شاشة.',
  ),
  'dashboard/data-tables.md': t(
    'So tables are paged by the server and keep working with a keyboard.',
    'لتُقسَّم الجداول إلى صفحات من الخادم وتبقى تعمل بلوحة المفاتيح.',
  ),
  'dashboard/error-monitoring.md': t(
    'So errors in the live app reach you without leaking personal data.',
    'لتصلك أخطاء التطبيق المنشور دون تسريب بيانات شخصية.',
  ),
  'dashboard/forms-crud.md': t(
    'So two admins editing at once, or a double click, is less likely to lose data.',
    'لتقل فرصة ضياع البيانات إذا عدّل أكثر من مدير في الوقت نفسه، أو ضغط أحدهم مرتين.',
  ),
  'dashboard/permissions.md': t(
    'So one list decides what each role sees and can do.',
    'لتحدد قائمة واحدة ما يراه كل دور وما يقدر على فعله.',
  ),
  'dashboard/routing.md': t(
    'So protection holds and a list’s state survives a reload or a shared link.',
    'لتصمد الحماية، وتبقى حالة القائمة بعد التحديث أو عبر رابط مشارك.',
  ),

  'dashboard/variants/next/error-monitoring.md': t(
    'So monitoring is right for both halves of a Next.js app: the server part and the browser part.',
    'لتعمل المراقبة بشكل صحيح في جزئي تطبيق Next.js: جزء الخادم وجزء المتصفح.',
  ),
  'dashboard/variants/next/routing.md': t(
    'So guards and data loading follow Next.js, which has no beforeLoad.',
    'لتتبع الحماية وتحميل البيانات طريقة Next.js، التي ليس فيها beforeLoad.',
  ),
  'dashboard/variants/next/structure.md': t(
    'So every shared rule knows where things live in a Next.js app.',
    'لتعرف كل قاعدة مشتركة أين توجد الأشياء في تطبيق Next.js.',
  ),
  'dashboard/variants/tanstack-start/framework.md': t(
    'So the admin runs as a client app (it works inside the browser) on Start without hydration errors.',
    'لتعمل لوحة التحكم كتطبيق يعمل في المتصفح على Start دون أخطاء hydration (عدم تطابق ما يعرضه الخادم مع ما يعرضه المتصفح).',
  ),
  'dashboard/variants/tanstack-start/structure.md': t(
    'So every shared rule knows where things live on TanStack Start.',
    'لتعرف كل قاعدة مشتركة أين توجد الأشياء في TanStack Start.',
  ),

  'react/auth.md': t(
    'So tokens (secrets that prove who is signed in), protection and sign-out are handled one way in any set of tools.',
    'لتعالج الـ tokens (أسرار تثبت من سجل دخوله) والحماية وتسجيل الخروج بطريقة واحدة في أي مجموعة أدوات.',
  ),
  'react/data-and-state.md': t(
    'So data from the server and the state of the screen are never mixed up.',
    'حتى لا تختلط بيانات الخادم بحالة الشاشة أبدا.',
  ),
  'react/forms.md': t(
    'So forms are labelled and checked, whatever library you use.',
    'لتكون للنماذج تسميات وفحص لما يكتب، مهما كانت المكتبة.',
  ),
  'react/nextjs.md': t(
    'So Next.js server code is treated as public and cached data never crosses users.',
    'ليعامل كود الخادم في Next.js على أنه عام، ولا تنتقل البيانات المخزنة في الكاش بين المستخدمين أبدا.',
  ),
  'react/react-router.md': t(
    'So a guard on a parent route really protects what is under it.',
    'حتى تكون الحماية على المسار الأب فعلية لكل ما تحته.',
  ),
  'react/routing.md': t(
    'So pages follow the router (the part that matches addresses to pages) you really have, not the one the assistant assumes.',
    'لتتبع الصفحات الـ router (الجزء الذي يربط العناوين بالصفحات) الموجود عندك فعلا، لا الذي يفترضه المساعد.',
  ),
  'react/structure.md': t(
    'So new code lands in a known shape, and restructuring has a target.',
    'ليأتي الكود الجديد بشكل معروف، ويكون لإعادة الترتيب هدف واضح.',
  ),
};

export const hookPurpose: Record<HookEvent, Bilingual> = {
  SessionStart: t(
    'The assistant starts each session knowing nothing, and forgets after clear or compact (commands that wipe or shorten the conversation). This safety check hands the essentials back.',
    'يبدأ المساعد كل جلسة دون أي معرفة، وينسى بعد clear أو compact (أمران يمسحان المحادثة أو يختصرانها). يعيد إليه فحص الأمان هذا الأساسيات.',
  ),
  UserPromptSubmit: t(
    'Short requests are ambiguous, and the assistant does not always notice the skill that fits. This safety check names it before work starts.',
    'الطلبات القصيرة غير واضحة، والمساعد لا ينتبه دائما إلى المهارة المناسبة. يسميها فحص الأمان هذا قبل بدء العمل.',
  ),
  PreToolUse: t(
    'An instruction can be forgotten. A refusal before the assistant uses a tool cannot be, so the known dangerous actions are stopped here.',
    'التعليمات قد تنسى، أما الرفض قبل أن يستخدم المساعد الأداة فلا ينسى. لذلك يوقف فحص الأمان هذا هنا الأوامر الخطرة المعروفة.',
  ),
  PostToolUse: t(
    'A mistake is cheapest to fix the second it is written. This safety check returns it to the assistant at once.',
    'أرخص وقت لإصلاح الخطأ هو لحظة كتابته. يعيده فحص الأمان هذا إلى المساعد فورا.',
  ),
  SubagentStart: t(
    'A specialist the assistant starts never sees the opening briefing of the session. Without this safety check it would not know the branch rules, the live sites or the mode.',
    'المختص الذي يشغله المساعد لا يرى الشرح الذي بدأت به الجلسة. بدون فحص الأمان هذا لن يعرف قواعد الفروع ولا عناوين المواقع المباشرة ولا النمط.',
  ),
  SubagentStop: t(
    'Broken code from a specialist would spread into the main session. The specialist has to pass the code check (the typecheck) first.',
    'كود معطوب من مختص سينتقل إلى الجلسة الرئيسية. لذلك على المختص أن يمر أولا بفحص الكود (فحص الأنواع).',
  ),
  Stop: t(
    'The assistant says it is done before it is. This safety check makes it prove that with your own checks, then have another specialist read its work.',
    'يقول المساعد إنه انتهى قبل أن ينتهي فعلا. يجعله فحص الأمان هذا يثبت ذلك بفحوصك أنت، ثم يقرأ مختص آخر عمله.',
  ),
  SessionEnd: t(
    'Working files of old sessions would pile up in your project. This safety check clears them.',
    'ملفات عمل الجلسات القديمة تتراكم في مشروعك. ينظفها فحص الأمان هذا.',
  ),
};
