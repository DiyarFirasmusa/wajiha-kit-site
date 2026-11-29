import { createFileRoute } from '@tanstack/react-router';
import { DocsPage } from '@/features/website/docs';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/docs')({
  head: ({ params }) => pageHead(params.locale, '/$locale/docs'),
  component: DocsPage,
});
