import { createFileRoute } from '@tanstack/react-router';
import { DocsPage } from '@/features/website/docs';
import { loadDocsPage } from '@/features/website/docs/load-docs-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/docs')({
  loader: ({ params }) => loadDocsPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/docs'),
  component: DocsPage,
});
