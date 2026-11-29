import { getRouteApi, Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { CommandBox } from '@/shared/components/guide/command-box';
import { Fold, Folds } from '@/shared/components/guide/fold';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { MarkedList } from '@/shared/components/guide/marked-list';

const route = getRouteApi('/$locale/get-started');

const PLAIN_NEEDS = [
  'getStarted.plainApp',
  'getStarted.plainComputer',
  'getStarted.plainHelpers',
] as const;

/** /get-started: what you need, the message that installs the kit, the setup's questions, and what comes after. */
export function GetStartedPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const toc = [
    { id: 'before', title: t('getStarted.before') },
    { id: 'install', title: t('getStarted.install') },
    { id: 'questions', title: t('getStarted.answer') },
    { id: 'approve', title: t('getStarted.approve') },
    { id: 'build', title: t('getStarted.built') },
    { id: 'after', title: t('getStarted.next') },
    { id: 'limits', title: t('getStarted.limits') },
    { id: 'keep', title: t('getStarted.keep') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="before" title={t('getStarted.before')} lead={t('getStarted.beforeLead')}>
        <MarkedList kind="ticks" items={PLAIN_NEEDS.map((key) => t(key))} />
        <Fold label={t('getStarted.details')}>
          <ul className="ticks">
            {topic.needs.map(({ name, why, link }) => (
              <li key={name}>
                <strong>{name}.</strong> {why}
                {link === undefined ? null : (
                  <>
                    {' '}
                    <a href={link.href} rel="noopener">
                      <bdi>{link.label}</bdi>
                    </a>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Fold>
      </Block>
      <Block id="install" tone="act" title={t('getStarted.install')}>
        <ol className="explained">
          {topic.install.map(({ title, text, copy }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              {copy === undefined ? null : (
                <CommandBox command={copy.text} message={copy.message} />
              )}
            </li>
          ))}
        </ol>
      </Block>
      <Block id="questions" tone="act" title={t('getStarted.answer')} lead={topic.questionsLead}>
        <Fold label={t('getStarted.seeQuestions')}>
          {topic.questions.map(({ question, answers }) => (
            <div key={question} className="question">
              <h3>{question}</h3>
              <MarkedList kind="dots" items={answers} />
            </div>
          ))}
        </Fold>
      </Block>
      <Block id="approve" tone="act" title={t('getStarted.approve')}>
        <h3>{topic.summary.title}</h3>
        <p className="big">{topic.summary.text}</p>
      </Block>
      <Block id="build" tone="get" title={t('getStarted.built')}>
        <p className="big">{topic.build}</p>
      </Block>
      <Block id="after" tone="act" title={t('getStarted.next')} lead={t('getStarted.nextLead')}>
        <MarkedList kind="numbered" items={topic.after} />
        <p>
          <Link to="/$locale/examples" params={{ locale }}>
            {t('getStarted.examples')}
          </Link>
        </p>
      </Block>
      <Block id="limits" title={t('getStarted.limits')}>
        <MarkedList kind="dots" items={topic.limits} />
      </Block>
      <Block id="keep" title={t('getStarted.keep')}>
        <Folds>
          {topic.maintenance.map(({ title, text, command }) => (
            <Fold key={title} label={title}>
              <p className="muted">{text}</p>
              <CommandBox command={command} />
            </Fold>
          ))}
        </Folds>
      </Block>
    </GuideFrame>
  );
}
