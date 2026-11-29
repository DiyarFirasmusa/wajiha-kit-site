import { createFileRoute } from '@tanstack/react-router';
import { LicencePage } from '@/features/website/licence';
import { loadLicencePage } from '@/features/website/licence/load-licence-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/licence')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/licence', params.locale, context.i18n),
  loader: ({ params }) => loadLicencePage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/licence'),
  component: LicencePage,
});
