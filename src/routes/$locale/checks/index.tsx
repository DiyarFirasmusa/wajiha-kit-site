import { createFileRoute } from '@tanstack/react-router';
import { ChecksPage } from '@/features/website/checks';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/checks/')({
  head: ({ params }) => pageHead(params.locale, '/$locale/checks'),
  component: ChecksPage,
});
