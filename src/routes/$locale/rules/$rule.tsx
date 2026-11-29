import { createFileRoute } from '@tanstack/react-router';
import { getRule, resolveRuleSlug } from '@/content/guide';
import { NotFound } from '@/features/fallback/not-found';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { loadEntry } from '@/features/website/guide-entry/load-entry';
import { RulePage } from '@/features/website/rules/pages/rule/rule-page';

export const Route = createFileRoute('/$locale/rules/$rule')({
  loader: ({ params }) => loadEntry('rules', params.rule, params.locale, resolveRuleSlug, getRule),
  head: ({ params, loaderData }) => entryHead(params.locale, 'rules', loaderData),
  component: RulePage,
  notFoundComponent: NotFound,
});
