import { createFileRoute } from '@tanstack/react-router';
import { GetStartedPage } from '@/features/website/get-started';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/get-started')({
  head: ({ params }) => pageHead(params.locale, '/$locale/get-started'),
  component: GetStartedPage,
});
