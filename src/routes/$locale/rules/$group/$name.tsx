import { createFileRoute } from '@tanstack/react-router';
import { NotFound } from '@/features/fallback/not-found';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { loadRule } from '@/features/website/rules/load-rule';
import { RulePage } from '@/features/website/rules/pages/rule/rule-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';

// A rule file of a one-segment group: /rules/website/performance/.
export const Route = createFileRoute('/$locale/rules/$group/$name')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/rules', params.locale, context.i18n),
  loader: ({ params }) => loadRule(params.locale, [params.group, params.name]),
  head: ({ params, loaderData }) => entryHead(params.locale, 'rules', loaderData),
  component: RulePage,
  notFoundComponent: NotFound,
});
