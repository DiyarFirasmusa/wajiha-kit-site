import { createFileRoute } from '@tanstack/react-router';
import { getAgent, resolveAgentSlug } from '@/content/guide';
import { NotFound } from '@/features/fallback/not-found';
import { AgentPage } from '@/features/website/agents/pages/agent/agent-page';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { loadEntry } from '@/features/website/guide-entry/load-entry';
import { loadPageText } from '@/shared/lib/i18n/page-text';

export const Route = createFileRoute('/$locale/agents/$agent')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/agents', params.locale, context.i18n),
  loader: ({ params }) =>
    loadEntry('agents', params.agent, params.locale, resolveAgentSlug, getAgent),
  head: ({ params, loaderData }) => entryHead(params.locale, 'agents', loaderData),
  component: AgentPage,
  notFoundComponent: NotFound,
});
