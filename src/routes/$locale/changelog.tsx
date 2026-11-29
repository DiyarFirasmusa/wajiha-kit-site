import { createFileRoute } from '@tanstack/react-router';
import { ChangelogPage } from '@/features/website/changelog';
import { loadChangelogPage } from '@/features/website/changelog/load-changelog-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/changelog')({
  loader: ({ params }) => loadChangelogPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/changelog'),
  component: ChangelogPage,
});
