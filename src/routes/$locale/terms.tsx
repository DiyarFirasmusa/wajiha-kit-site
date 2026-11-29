import { createFileRoute } from '@tanstack/react-router';
import { TermsPage } from '@/features/website/terms';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/terms')({
  head: ({ params }) => pageHead(params.locale, '/$locale/terms'),
  component: TermsPage,
});
