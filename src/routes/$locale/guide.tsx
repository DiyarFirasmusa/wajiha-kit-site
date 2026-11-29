import { createFileRoute } from '@tanstack/react-router';
import { GuidePage } from '@/features/website/guide';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/guide')({
  head: ({ params }) => pageHead(params.locale, '/$locale/guide'),
  component: GuidePage,
});
