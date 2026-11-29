import { createFileRoute } from '@tanstack/react-router';
import { ModesPage } from '@/features/website/modes';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/modes')({
  head: ({ params }) => pageHead(params.locale, '/$locale/modes'),
  component: ModesPage,
});
