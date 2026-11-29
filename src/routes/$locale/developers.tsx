import { createFileRoute } from '@tanstack/react-router';
import { DevelopersPage } from '@/features/website/developers';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/developers')({
  head: ({ params }) => pageHead(params.locale, '/$locale/developers'),
  component: DevelopersPage,
});
