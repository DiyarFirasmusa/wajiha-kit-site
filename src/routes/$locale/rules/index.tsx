import { createFileRoute } from '@tanstack/react-router';
import { RulesPage } from '@/features/website/rules';
import { loadRulesPage } from '@/features/website/rules/load-rules-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/rules/')({
  loader: ({ params }) => loadRulesPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/rules'),
  component: RulesPage,
});
