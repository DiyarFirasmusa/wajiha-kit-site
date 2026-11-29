import { createFileRoute, notFound } from '@tanstack/react-router';
import { resolveSkillSlug } from '@/content/guide';
import { NotFound } from '@/features/fallback/not-found';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { getFixedT } from '@/shared/lib/i18n/create-i18n';

export const Route = createFileRoute('/$locale/skills/$skill')({
  loader: async ({ params }) => {
    const slug = await resolveSkillSlug(params.skill);
    if (slug !== params.skill) {
      throw notFound();
    }
    const t = getFixedT(params.locale);
    return { slug, title: slug, description: t('skills.metaDescription') };
  },
  head: ({ params, loaderData }) => entryHead(params.locale, 'skills', loaderData),
  component: function Entry() {
    const { slug } = Route.useLoaderData();
    return <h1>{slug}</h1>;
  },
  notFoundComponent: NotFound,
});
