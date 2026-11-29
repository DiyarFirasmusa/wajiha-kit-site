import { createFileRoute } from '@tanstack/react-router';
import { DocsPage } from '@/features/website/docs';
import { loadDocsPage } from '@/features/website/docs/load-docs-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/docs')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/docs', params.locale, context.i18n),
  loader: ({ params }) => loadDocsPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/docs'),
  component: DocsPage,
});
