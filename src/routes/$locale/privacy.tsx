import { createFileRoute } from '@tanstack/react-router';
import { PrivacyPage } from '@/features/website/privacy';
import { loadPrivacyPage } from '@/features/website/privacy/load-privacy-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/privacy')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/privacy', params.locale, context.i18n),
  loader: ({ params }) => loadPrivacyPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/privacy'),
  component: PrivacyPage,
});
