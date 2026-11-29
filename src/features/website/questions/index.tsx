import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import type { QuestionAnswer } from '@/content/topics/questions';
import { Block } from '@/shared/components/guide/block';
import { GuideFrame } from '@/shared/components/guide/guide-frame';

const route = getRouteApi('/$locale/questions');

/** Questions that open on a click, each with its answer (the live site's .questions). */
function QuestionList({ items }: { items: readonly QuestionAnswer[] }) {
  return (
    <div className="questions">
      {items.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

/** /questions: what people ask before they start, fair questions, and what to do when something does not work. */
export function QuestionsPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const toc = [
    { id: 'before', title: t('questions.before') },
    { id: 'answers', title: topic.fair.title },
    { id: 'problems', title: t('questions.trouble') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="before" title={t('questions.before')} lead={t('questions.beforeLead')}>
        <QuestionList items={topic.before} />
      </Block>
      <Block id="answers" title={topic.fair.title}>
        <QuestionList items={topic.fair.items} />
      </Block>
      <Block id="problems" title={t('questions.trouble')}>
        <QuestionList items={topic.problems} />
        <p>{t('questions.stuck')}</p>
        <p className="links">
          <a className="source" href={topic.issuesUrl}>
            {t('questions.report')}
          </a>
        </p>
      </Block>
    </GuideFrame>
  );
}
