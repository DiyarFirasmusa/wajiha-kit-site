import { createFileRoute } from '@tanstack/react-router';
import { GuidePage } from '@/features/website/guide';
import { loadGuidePage } from '@/features/website/guide/load-guide-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/guide')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/guide', params.locale, context.i18n),
  loader: ({ params }) => loadGuidePage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/guide'),
  component: GuidePage,
});
