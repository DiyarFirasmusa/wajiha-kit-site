import { createFileRoute } from '@tanstack/react-router';
import { faqPage } from '@/content/topics/questions';
import { QuestionsPage } from '@/features/website/questions';
import { loadQuestionsPage } from '@/features/website/questions/load-questions-page';
import { loadPageText } from '@/shared/lib/i18n/page-text';
import { serializeJsonLd } from '@/shared/lib/seo/jsonld';
import { pageHead } from '@/shared/lib/seo/page-head';

export const Route = createFileRoute('/$locale/questions')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) =>
    loadPageText('website/questions', params.locale, context.i18n),
  loader: ({ params }) => loadQuestionsPage(params.locale),
  head: ({ params, loaderData }) => {
    const head = pageHead(params.locale, '/$locale/questions');
    // The live site also gave search engines every question of the page (schema.org FAQPage).
    return loaderData === undefined
      ? head
      : {
          ...head,
          scripts: [
            ...head.scripts,
            { type: 'application/ld+json', children: serializeJsonLd(faqPage(loaderData.topic)) },
          ],
        };
  },
  component: QuestionsPage,
});
