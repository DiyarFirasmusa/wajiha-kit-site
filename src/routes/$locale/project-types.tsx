import { createFileRoute } from '@tanstack/react-router';
import { ProjectTypesPage } from '@/features/website/project-types';
import { loadProjectTypesPage } from '@/features/website/project-types/load-project-types-page';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/project-types')({
  loader: ({ params }) => loadProjectTypesPage(params.locale),
  head: ({ params }) => pageHead(params.locale, '/$locale/project-types'),
  component: ProjectTypesPage,
});
