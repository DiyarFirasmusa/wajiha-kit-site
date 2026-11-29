import { createFileRoute } from '@tanstack/react-router';
import { TermsPage } from '@/features/website/terms';
import { loadTermsPage } from '@/features/website/terms/load-terms-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/terms')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/terms', params.locale, context.i18n),
  loader: ({ params }) => loadTermsPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/terms'),
  component: TermsPage,
});
