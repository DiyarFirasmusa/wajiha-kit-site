import { createFileRoute } from '@tanstack/react-router';
import { ExamplesPage } from '@/features/website/examples';
import { loadExamplesPage } from '@/features/website/examples/load-examples-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/examples')({
  loader: ({ params }) => loadExamplesPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/examples'),
  component: ExamplesPage,
});
