import { createFileRoute } from '@tanstack/react-router';
import { FeaturesPage } from '@/features/website/features';
import { loadFeaturesPage } from '@/features/website/features/load-features-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/features')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) =>
    loadPageText('website/features', params.locale, context.i18n),
  loader: ({ params }) => loadFeaturesPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/features'),
  component: FeaturesPage,
});
