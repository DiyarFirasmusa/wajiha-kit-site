import { createFileRoute } from '@tanstack/react-router';
import { TermsPage } from '@/features/website/terms';
import { loadTermsPage } from '@/features/website/terms/load-terms-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/terms')({
  loader: ({ params }) => loadTermsPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/terms'),
  component: TermsPage,
});
