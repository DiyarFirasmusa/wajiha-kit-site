import { createFileRoute } from '@tanstack/react-router';
import { getCheck, resolveCheckSlug } from '@/content/guide';
import { NotFound } from '@/features/fallback/not-found';
import { CheckPage } from '@/features/website/checks/pages/check/check-page';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { loadEntry } from '@/features/website/guide-entry/load-entry';
import { loadPageText } from '@/shared/lib/i18n/page-text';

export const Route = createFileRoute('/$locale/checks/$check')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/checks', params.locale, context.i18n),
  loader: ({ params }) =>
    loadEntry('checks', params.check, params.locale, resolveCheckSlug, getCheck),
  head: ({ params, loaderData }) => entryHead(params.locale, 'checks', loaderData),
  component: CheckPage,
  notFoundComponent: NotFound,
});
