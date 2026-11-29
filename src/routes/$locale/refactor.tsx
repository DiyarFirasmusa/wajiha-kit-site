import { createFileRoute } from '@tanstack/react-router';
import { RefactorPage } from '@/features/website/refactor';
import { loadRefactorPage } from '@/features/website/refactor/load-refactor-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/refactor')({
  loader: ({ params }) => loadRefactorPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/refactor'),
  component: RefactorPage,
});
