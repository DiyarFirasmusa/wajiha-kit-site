import { createFileRoute } from '@tanstack/react-router';
import { RefactorPage } from '@/features/website/refactor';
import { loadRefactorPage } from '@/features/website/refactor/load-refactor-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/refactor')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) =>
    loadPageText('website/refactor', params.locale, context.i18n),
  loader: ({ params }) => loadRefactorPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/refactor'),
  component: RefactorPage,
});
