import { createFileRoute } from '@tanstack/react-router';
import { NotFound } from '@/features/fallback/not-found';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { loadRule } from '@/features/website/rules/load-rule';
import { VariantRulePage } from '@/features/website/rules/pages/rule/rule-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';

// A rule file of a two-segment group (a framework variant): /rules/dashboard/next/routing/.
export const Route = createFileRoute('/$locale/rules/$group/$variant/$name')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/rules', params.locale, context.i18n),
  loader: ({ params }) => loadRule(params.locale, [params.group, params.variant, params.name]),
  head: ({ params, loaderData }) => entryHead(params.locale, 'rules', loaderData),
  component: VariantRulePage,
  notFoundComponent: NotFound,
});
