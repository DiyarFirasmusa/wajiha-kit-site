import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { CommandBox } from '@/shared/components/guide/command-box';
import { Folds } from '@/shared/components/guide/fold';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { Source } from '@/shared/components/guide/source';
import { TermRows } from '@/shared/components/guide/term-rows';

const route = getRouteApi('/$locale/modes');

/** /modes: what each working mode is, why it exists, what the safety checks hold, and the report styles. */
export function ModesPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const toc = [
    { id: 'intro', title: t('modes.intro') },
    { id: 'switch', title: t('modes.switching') },
    ...topic.groups.map(({ id, title }) => ({ id, title })),
    { id: 'enforced', title: t('modes.honest') },
    { id: 'report', title: t('modes.report') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="intro" title={t('modes.intro')} lead={t('modes.introText')} />
      <Block id="switch" tone="act" title={t('modes.switching')} lead={t('modes.switchingLead')}>
        <ol className="explained">
          {topic.commands.map((command) => (
            <li key={command}>
              <CommandBox command={command} />
            </li>
          ))}
        </ol>
      </Block>
      {topic.groups.map(({ id, title, lead, modes }) => (
        <Block key={id} id={id} title={title} lead={lead}>
          {modes.map(({ name, text, why, held }) => (
            <div key={name} className="question">
              <h3 id={`mode-${name}`}>
                <code dir="ltr">{name}</code>
              </h3>
              <TermRows
                rows={[
                  { key: 'is', term: t('modes.is'), text },
                  { key: 'why', term: t('modes.why'), text: why },
                  { key: 'held', term: t('modes.held'), text: held },
                ]}
              />
            </div>
          ))}
        </Block>
      ))}
      <Block id="enforced" title={t('modes.honest')}>
        <p className="big">{t('modes.honestText')}</p>
        <p className="links">
          <GuideLink locale={locale} target={topic.skill} className="source">
            {t('modes.skill')}
          </GuideLink>
          <GuideLink locale={locale} target={topic.settings} className="source">
            {t('modes.config')}
          </GuideLink>
        </p>
      </Block>
      <Block id="report" title={t('modes.report')} lead={t('modes.reportLead')}>
        <Folds>
          {topic.reports.map(({ source, label }) => (
            <Source key={source.file} source={source} label={label} />
          ))}
        </Folds>
      </Block>
    </GuideFrame>
  );
}
