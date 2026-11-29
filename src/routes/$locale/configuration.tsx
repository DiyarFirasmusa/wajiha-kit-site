import { createFileRoute } from '@tanstack/react-router';
import { ConfigurationPage } from '@/features/website/configuration';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/configuration')({
  head: ({ params }) => pageHead(params.locale, '/$locale/configuration'),
  component: ConfigurationPage,
});
