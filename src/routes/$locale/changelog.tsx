import { createFileRoute } from '@tanstack/react-router';
import { ChangelogPage } from '@/features/website/changelog';
import { loadChangelogPage } from '@/features/website/changelog/load-changelog-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/changelog')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) =>
    loadPageText('website/changelog', params.locale, context.i18n),
  loader: ({ params }) => loadChangelogPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/changelog'),
  component: ChangelogPage,
});
