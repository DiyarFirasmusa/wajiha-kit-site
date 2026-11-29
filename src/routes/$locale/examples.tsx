import { createFileRoute } from '@tanstack/react-router';
import { ExamplesPage } from '@/features/website/examples';
import { loadExamplesPage } from '@/features/website/examples/load-examples-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/examples')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) =>
    loadPageText('website/examples', params.locale, context.i18n),
  loader: ({ params }) => loadExamplesPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/examples'),
  component: ExamplesPage,
});
