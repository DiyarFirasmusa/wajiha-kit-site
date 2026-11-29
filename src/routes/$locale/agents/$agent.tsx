import { createFileRoute } from '@tanstack/react-router';
import { getAgent, resolveAgentSlug } from '@/content/guide';
import { NotFound } from '@/features/fallback/not-found';
import { AgentPage } from '@/features/website/agents/pages/agent/agent-page';
import { entryHead } from '@/features/website/guide-entry/entry-head';
import { loadEntry } from '@/features/website/guide-entry/load-entry';

export const Route = createFileRoute('/$locale/agents/$agent')({
  loader: ({ params }) =>
    loadEntry('agents', params.agent, params.locale, resolveAgentSlug, getAgent),
  head: ({ params, loaderData }) => entryHead(params.locale, 'agents', loaderData),
  component: AgentPage,
  notFoundComponent: NotFound,
});
