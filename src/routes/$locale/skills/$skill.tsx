import { createFileRoute } from '@tanstack/react-router';
import { getSkill, resolveSkillSlug } from '@/content/guide';
import { NotFound } from '@/features/fallback/not-found';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { loadEntry } from '@/features/website/guide-entry/load-entry';
import { SkillPage } from '@/features/website/skills/pages/skill/skill-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';

export const Route = createFileRoute('/$locale/skills/$skill')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/skills', params.locale, context.i18n),
  loader: ({ params }) =>
    loadEntry('skills', params.skill, params.locale, resolveSkillSlug, getSkill),
  head: ({ params, loaderData }) => entryHead(params.locale, 'skills', loaderData),
  component: SkillPage,
  notFoundComponent: NotFound,
});
