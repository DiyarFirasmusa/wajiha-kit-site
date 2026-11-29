import { createFileRoute } from '@tanstack/react-router';
import { FeaturesPage } from '@/features/website/features';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/features')({
  head: ({ params }) => pageHead(params.locale, '/$locale/features'),
  component: FeaturesPage,
});
