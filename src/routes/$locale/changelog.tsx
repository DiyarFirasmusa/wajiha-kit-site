import { createFileRoute } from '@tanstack/react-router';
import { ChangelogPage } from '@/features/website/changelog';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/changelog')({
  head: ({ params }) => pageHead(params.locale, '/$locale/changelog'),
  component: ChangelogPage,
});
