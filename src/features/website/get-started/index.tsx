import { getRouteApi, Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { CommandBox } from '@/shared/components/guide/command-box';
import { Fold } from '@/shared/components/guide/fold';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { MarkedList } from '@/shared/components/guide/marked-list';

const route = getRouteApi('/$locale/get-started');

const PLAIN_NEEDS = [
  'getStarted.plainApp',
  'getStarted.plainComputer',
  'getStarted.plainHelpers',
] as const;

const subheading = 'text-text mb-2.5 text-lg font-semibold';
const big = 'text-text max-w-prose text-lg';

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
        <div className="mt-4">
          <Fold label={t('getStarted.details')}>
            <ul className="guide-ticks">
              {topic.needs.map(({ name, why, link }) => (
                <li key={name} className="max-w-prose py-1.5">
                  <strong className="text-text">{name}.</strong> <span>{why}</span>
                  {link === undefined ? null : (
                    <>
                      {' '}
                      <a
                        href={link.href}
                        rel="noopener"
                        className="text-text underline underline-offset-4"
                      >
                        <bdi>{link.label}</bdi>
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </Fold>
        </div>
      </Block>
      <Block id="install" tone="act" title={t('getStarted.install')}>
        <ol className="space-y-7">
          {topic.install.map(({ title, text, copy }) => (
            <li key={title} className="max-w-3xl">
              <h3 className={subheading}>{title}</h3>
              <p className="text-muted max-w-prose">{text}</p>
              {copy === undefined ? null : (
                <div className="mt-3">
                  <CommandBox command={copy.text} message={copy.message} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </Block>
      <Block id="questions" tone="act" title={t('getStarted.answer')} lead={topic.questionsLead}>
        <Fold label={t('getStarted.seeQuestions')}>
          <div className="space-y-8">
            {topic.questions.map(({ question, answers }) => (
              <div key={question}>
                <h3 className={subheading}>{question}</h3>
                <MarkedList kind="dots" items={answers} />
              </div>
            ))}
          </div>
        </Fold>
      </Block>
      <Block id="approve" tone="act" title={t('getStarted.approve')}>
        <h3 className={subheading}>{topic.summary.title}</h3>
        <p className={big}>{topic.summary.text}</p>
      </Block>
      <Block id="build" tone="get" title={t('getStarted.built')}>
        <p className={big}>{topic.build}</p>
      </Block>
      <Block id="after" tone="act" title={t('getStarted.next')} lead={t('getStarted.nextLead')}>
        <MarkedList kind="numbered" tone="act" items={topic.after} />
        <p className="mt-4">
          <Link
            to="/$locale/examples"
            params={{ locale }}
            className="text-text inline-flex min-h-11 items-center underline underline-offset-4"
          >
            {t('getStarted.examples')}
          </Link>
        </p>
      </Block>
      <Block id="limits" title={t('getStarted.limits')}>
        <MarkedList kind="dots" items={topic.limits} />
      </Block>
      <Block id="keep" title={t('getStarted.keep')}>
        <div className="border-border border-t">
          {topic.maintenance.map(({ title, text, command }) => (
            <Fold key={title} label={title}>
              <p className="text-muted mb-3 max-w-prose">{text}</p>
              <CommandBox command={command} />
            </Fold>
          ))}
        </div>
      </Block>
    </GuideFrame>
  );
}
