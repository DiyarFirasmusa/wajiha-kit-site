import { getRouteApi, Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { MarkedList } from '@/shared/components/guide/marked-list';

const route = getRouteApi('/$locale/guide');

/** /guide (What is it?): the problem, what the kit does about it, your five steps, what you get, and when it fits. */
export function GuidePage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const toc = [
    { id: 'problem', title: topic.problem.title },
    { id: 'answer', title: topic.answer.title },
    { id: 'do', title: topic.youDo.title },
    { id: 'get', title: topic.youGet.title },
    { id: 'expect', title: topic.expect.title },
    { id: 'fit', title: topic.fit.title },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="problem" title={topic.problem.title}>
        <p className="big">{topic.problem.text}</p>
      </Block>
      <Block id="answer" title={topic.answer.title}>
        <p className="big">{topic.answer.text}</p>
      </Block>
      <Block id="do" tone="act" title={topic.youDo.title} lead={topic.youDo.lead}>
        <ol className="numbered">
          {topic.youDo.steps.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong> {text}
            </li>
          ))}
        </ol>
        <Link to="/$locale/get-started" params={{ locale }} className="source">
          {t('guide.readMore')}
        </Link>
      </Block>
      <Block id="get" tone="get" title={topic.youGet.title} lead={topic.youGet.lead}>
        <MarkedList kind="ticks" items={topic.youGet.items} />
      </Block>
      <Block id="expect" title={topic.expect.title}>
        <p className="big">{topic.expect.text}</p>
      </Block>
      <Block id="fit" title={topic.fit.title}>
        <MarkedList kind="dots" items={topic.fit.items} />
      </Block>
    </GuideFrame>
  );
}
