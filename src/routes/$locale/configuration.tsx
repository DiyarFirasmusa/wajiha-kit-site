import { createFileRoute } from '@tanstack/react-router';
import { ConfigurationPage } from '@/features/website/configuration';
import { loadConfigurationPage } from '@/features/website/configuration/load-configuration-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/configuration')({
  loader: ({ params }) => loadConfigurationPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/configuration'),
  component: ConfigurationPage,
});
