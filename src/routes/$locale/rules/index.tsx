import { createFileRoute } from '@tanstack/react-router';
import { RulesPage } from '@/features/website/rules';
import { loadRulesPage } from '@/features/website/rules/load-rules-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/rules/')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/rules', params.locale, context.i18n),
  loader: ({ params }) => loadRulesPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/rules'),
  component: RulesPage,
});
