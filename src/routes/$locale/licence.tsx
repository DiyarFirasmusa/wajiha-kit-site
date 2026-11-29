import { createFileRoute } from '@tanstack/react-router';
import { LicencePage } from '@/features/website/licence';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/licence')({
  head: ({ params }) => pageHead(params.locale, '/$locale/licence'),
  component: LicencePage,
});
