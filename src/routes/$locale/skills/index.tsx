import { createFileRoute } from '@tanstack/react-router';
import { SkillsPage } from '@/features/website/skills';
import { loadSkillsPage } from '@/features/website/skills/load-skills-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/skills/')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/skills', params.locale, context.i18n),
  loader: ({ params }) => loadSkillsPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/skills'),
  component: SkillsPage,
});
