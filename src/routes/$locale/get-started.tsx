import { createFileRoute } from '@tanstack/react-router';
import { GetStartedPage } from '@/features/website/get-started';
import { loadGetStartedPage } from '@/features/website/get-started/load-get-started-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/get-started')({
  loader: ({ params }) => loadGetStartedPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/get-started'),
  component: GetStartedPage,
});
