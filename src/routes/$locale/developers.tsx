import { createFileRoute } from '@tanstack/react-router';
import { DevelopersPage } from '@/features/website/developers';
import { loadDevelopersPage } from '@/features/website/developers/load-developers-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/developers')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) =>
    loadPageText('website/developers', params.locale, context.i18n),
  loader: ({ params }) => loadDevelopersPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/developers'),
  component: DevelopersPage,
});
