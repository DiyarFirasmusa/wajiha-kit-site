import { createFileRoute } from '@tanstack/react-router';
import { AgentsPage } from '@/features/website/agents';
import { loadAgentsPage } from '@/features/website/agents/load-agents-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/agents/')({
  loader: ({ params }) => loadAgentsPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/agents'),
  component: AgentsPage,
});
