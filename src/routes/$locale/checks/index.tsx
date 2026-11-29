import { createFileRoute } from '@tanstack/react-router';
import { ChecksPage } from '@/features/website/checks';
import { loadChecksPage } from '@/features/website/checks/load-checks-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/checks/')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/checks', params.locale, context.i18n),
  loader: ({ params }) => loadChecksPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/checks'),
  component: ChecksPage,
});
