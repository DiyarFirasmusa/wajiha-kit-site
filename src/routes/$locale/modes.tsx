import { createFileRoute } from '@tanstack/react-router';
import { ModesPage } from '@/features/website/modes';
import { loadModesPage } from '@/features/website/modes/load-modes-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/modes')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/modes', params.locale, context.i18n),
  loader: ({ params }) => loadModesPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/modes'),
  component: ModesPage,
});
