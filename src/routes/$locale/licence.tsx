import { createFileRoute } from '@tanstack/react-router';
import { LicencePage } from '@/features/website/licence';
import { loadLicencePage } from '@/features/website/licence/load-licence-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/licence')({
  loader: ({ params }) => loadLicencePage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/licence'),
  component: LicencePage,
});
