import { createFileRoute } from '@tanstack/react-router';
import { RefactorPage } from '@/features/website/refactor';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/refactor')({
  head: ({ params }) => pageHead(params.locale, '/$locale/refactor'),
  component: RefactorPage,
});
