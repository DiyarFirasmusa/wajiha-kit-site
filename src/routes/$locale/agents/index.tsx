import { createFileRoute } from '@tanstack/react-router';
import { AgentsPage } from '@/features/website/agents';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/agents/')({
  head: ({ params }) => pageHead(params.locale, '/$locale/agents'),
  component: AgentsPage,
});
