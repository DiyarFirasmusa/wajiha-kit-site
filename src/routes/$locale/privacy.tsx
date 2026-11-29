import { createFileRoute } from '@tanstack/react-router';
import { PrivacyPage } from '@/features/website/privacy';
import { loadPrivacyPage } from '@/features/website/privacy/load-privacy-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/privacy')({
  loader: ({ params }) => loadPrivacyPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/privacy'),
  component: PrivacyPage,
});
