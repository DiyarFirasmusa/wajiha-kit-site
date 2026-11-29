import { createFileRoute } from '@tanstack/react-router';
import { DevelopersPage } from '@/features/website/developers';
import { loadDevelopersPage } from '@/features/website/developers/load-developers-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/developers')({
  loader: ({ params }) => loadDevelopersPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/developers'),
  component: DevelopersPage,
});
