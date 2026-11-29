import { createFileRoute } from '@tanstack/react-router';
import { GetStartedPage } from '@/features/website/get-started';
import { loadGetStartedPage } from '@/features/website/get-started/load-get-started-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/get-started')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) =>
    loadPageText('website/get-started', params.locale, context.i18n),
  loader: ({ params }) => loadGetStartedPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/get-started'),
  component: GetStartedPage,
});
