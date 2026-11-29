import { createFileRoute } from '@tanstack/react-router';
import { RulesPage } from '@/features/website/rules';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/rules/')({
  head: ({ params }) => pageHead(params.locale, '/$locale/rules'),
  component: RulesPage,
});
