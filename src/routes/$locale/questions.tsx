import { createFileRoute } from '@tanstack/react-router';
import { QuestionsPage } from '@/features/website/questions';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/questions')({
  head: ({ params }) => pageHead(params.locale, '/$locale/questions'),
  component: QuestionsPage,
});
