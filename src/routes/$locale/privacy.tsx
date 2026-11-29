import { createFileRoute } from '@tanstack/react-router';
import { PrivacyPage } from '@/features/website/privacy';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/privacy')({
  head: ({ params }) => pageHead(params.locale, '/$locale/privacy'),
  component: PrivacyPage,
});
