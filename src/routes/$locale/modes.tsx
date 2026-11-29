import { createFileRoute } from '@tanstack/react-router';
import { ModesPage } from '@/features/website/modes';
import { loadModesPage } from '@/features/website/modes/load-modes-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/modes')({
  loader: ({ params }) => loadModesPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/modes'),
  component: ModesPage,
});
