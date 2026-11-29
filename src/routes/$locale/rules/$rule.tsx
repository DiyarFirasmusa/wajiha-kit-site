import { createFileRoute, notFound } from '@tanstack/react-router';
import { resolveRuleSlug } from '@/content/guide';
import { NotFound } from '@/features/fallback/not-found';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { getFixedT } from '@/shared/lib/i18n/create-i18n';

export const Route = createFileRoute('/$locale/rules/$rule')({
  loader: async ({ params }) => {
    const slug = await resolveRuleSlug(params.rule);
    if (slug !== params.rule) {
      throw notFound();
    }
    const t = getFixedT(params.locale);
    return { slug, title: slug, description: t('rules.metaDescription') };
  },
  head: ({ params, loaderData }) => entryHead(params.locale, 'rules', loaderData),
  component: function Entry() {
    const { slug } = Route.useLoaderData();
    return <h1>{slug}</h1>;
  },
  notFoundComponent: NotFound,
});
