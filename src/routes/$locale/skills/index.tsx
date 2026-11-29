import { createFileRoute } from '@tanstack/react-router';
import { SkillsPage } from '@/features/website/skills';
import { loadSkillsPage } from '@/features/website/skills/load-skills-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/skills/')({
  loader: ({ params }) => loadSkillsPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/skills'),
  component: SkillsPage,
});
