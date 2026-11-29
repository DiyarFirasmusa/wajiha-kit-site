import { createFileRoute } from '@tanstack/react-router';
import { ProjectTypesPage } from '@/features/website/project-types';
import { loadProjectTypesPage } from '@/features/website/project-types/load-project-types-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/project-types')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) =>
    loadPageText('website/project-types', params.locale, context.i18n),
  loader: ({ params }) => loadProjectTypesPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/project-types'),
  component: ProjectTypesPage,
});
