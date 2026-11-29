import { createFileRoute } from '@tanstack/react-router';
import { ConfigurationPage } from '@/features/website/configuration';
import { loadConfigurationPage } from '@/features/website/configuration/load-configuration-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/configuration')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) =>
    loadPageText('website/configuration', params.locale, context.i18n),
  loader: ({ params }) => loadConfigurationPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/configuration'),
  component: ConfigurationPage,
});
