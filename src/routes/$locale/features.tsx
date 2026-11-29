import { createFileRoute } from '@tanstack/react-router';
import { FeaturesPage } from '@/features/website/features';
import { loadFeaturesPage } from '@/features/website/features/load-features-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/features')({
  loader: ({ params }) => loadFeaturesPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/features'),
  component: FeaturesPage,
});
