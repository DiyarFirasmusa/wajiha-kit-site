import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { CommandBox } from '@/shared/components/guide/command-box';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { MarkedList } from '@/shared/components/guide/marked-list';

const route = getRouteApi('/$locale/refactor');

const LINK =
  'text-text mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4';

/** /refactor: the refactor-mode commands, what the first look measures, and the seven phases. */
export function RefactorPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const toc = [
    { id: 'intro', title: t('refactor.intro') },
    { id: 'commands', title: t('refactor.how') },
    { id: 'audit', title: t('refactor.measured') },
    { id: 'phases', title: t('refactor.phases') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="intro" title={t('refactor.intro')} lead={t('refactor.introText')} />
      <Block id="commands" tone="act" title={t('refactor.how')}>
        <ol data-tone="act" className="guide-numbered space-y-7">
          {topic.steps.map(({ command, text }) => (
            <li key={command}>
              <CommandBox command={command} />
              <p className="text-muted mt-3 max-w-prose">{text}</p>
            </li>
          ))}
        </ol>
      </Block>
      <Block id="audit" title={t('refactor.measured')}>
        <MarkedList kind="ticks" items={topic.measures} className="text-muted" />
      </Block>
      <Block id="phases" title={t('refactor.phases')} lead={topic.note}>
        <MarkedList kind="numbered" items={topic.phases} className="text-muted" />
        <p className="flex flex-wrap gap-x-8">
          <a href={topic.exampleUrl} className={LINK}>
            {t('refactor.example')}
          </a>
          <GuideLink locale={locale} target={topic.skill} className={LINK}>
            {t('refactor.skill')}
          </GuideLink>
        </p>
      </Block>
    </GuideFrame>
  );
}
