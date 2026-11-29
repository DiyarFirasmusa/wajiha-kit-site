import { createFileRoute } from '@tanstack/react-router';
import { ExamplesPage } from '@/features/website/examples';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/examples')({
  head: ({ params }) => pageHead(params.locale, '/$locale/examples'),
  component: ExamplesPage,
});
