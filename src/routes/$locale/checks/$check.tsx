import { createFileRoute, notFound } from '@tanstack/react-router';
import { resolveCheckSlug } from '@/content/guide';
import { NotFound } from '@/features/fallback/not-found';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { getFixedT } from '@/shared/lib/i18n/create-i18n';

export const Route = createFileRoute('/$locale/checks/$check')({
  loader: async ({ params }) => {
    const slug = await resolveCheckSlug(params.check);
    if (slug !== params.check) {
      throw notFound();
    }
    const t = getFixedT(params.locale);
    return { slug, title: slug, description: t('checks.metaDescription') };
  },
  head: ({ params, loaderData }) => entryHead(params.locale, 'checks', loaderData),
  component: function Entry() {
    const { slug } = Route.useLoaderData();
    return <h1>{slug}</h1>;
  },
  notFoundComponent: NotFound,
});
