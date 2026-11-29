import { createFileRoute } from '@tanstack/react-router';
import { SkillsPage } from '@/features/website/skills';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/skills/')({
  head: ({ params }) => pageHead(params.locale, '/$locale/skills'),
  component: SkillsPage,
});
