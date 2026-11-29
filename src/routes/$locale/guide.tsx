import { createFileRoute } from '@tanstack/react-router';
import { GuidePage } from '@/features/website/guide';
import { loadGuidePage } from '@/features/website/guide/load-guide-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/guide')({
  loader: ({ params }) => loadGuidePage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/guide'),
  component: GuidePage,
});
