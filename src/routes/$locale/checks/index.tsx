import { createFileRoute } from '@tanstack/react-router';
import { ChecksPage } from '@/features/website/checks';
import { loadChecksPage } from '@/features/website/checks/load-checks-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/checks/')({
  loader: ({ params }) => loadChecksPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/checks'),
  component: ChecksPage,
});
