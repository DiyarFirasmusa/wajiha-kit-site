import { createFileRoute } from '@tanstack/react-router';
import { ProjectTypesPage } from '@/features/website/project-types';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/project-types')({
  head: ({ params }) => pageHead(params.locale, '/$locale/project-types'),
  component: ProjectTypesPage,
});
