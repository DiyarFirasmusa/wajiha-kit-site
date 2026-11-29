import { createFileRoute, notFound } from '@tanstack/react-router';
import { resolveAgentSlug } from '@/content/guide';
import { NotFound } from '@/features/fallback/not-found';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { getFixedT } from '@/shared/lib/i18n/create-i18n';

export const Route = createFileRoute('/$locale/agents/$agent')({
  loader: async ({ params }) => {
    const slug = await resolveAgentSlug(params.agent);
    if (slug !== params.agent) {
      throw notFound();
    }
    const t = getFixedT(params.locale);
    return { slug, title: slug, description: t('agents.metaDescription') };
  },
  head: ({ params, loaderData }) => entryHead(params.locale, 'agents', loaderData),
  component: function Entry() {
    const { slug } = Route.useLoaderData();
    return <h1>{slug}</h1>;
  },
  notFoundComponent: NotFound,
});
