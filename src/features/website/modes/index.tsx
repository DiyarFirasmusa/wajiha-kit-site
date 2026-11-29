import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { CommandBox } from '@/shared/components/guide/command-box';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { Source } from '@/shared/components/guide/source';
import { TermRows } from '@/shared/components/guide/term-rows';

const route = getRouteApi('/$locale/modes');

const LINK =
  'text-text mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4';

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
        <ol data-tone="act" className="guide-numbered space-y-4">
          {topic.commands.map((command) => (
            <li key={command}>
              <CommandBox command={command} />
            </li>
          ))}
        </ol>
      </Block>
      {topic.groups.map(({ id, title, lead, modes }) => (
        <Block key={id} id={id} title={title} lead={lead}>
          <div className="space-y-8">
            {modes.map(({ name, text, why, held }) => (
              <div key={name}>
                <h3
                  id={`mode-${name}`}
                  className="text-text mb-2 scroll-mt-24 text-lg font-semibold"
                >
                  <code dir="ltr" className="font-mono">
                    {name}
                  </code>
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
          </div>
        </Block>
      ))}
      <Block id="enforced" title={t('modes.honest')}>
        <p className="text-muted max-w-prose">{t('modes.honestText')}</p>
        <p className="flex flex-wrap gap-x-8">
          <GuideLink locale={locale} target={topic.skill} className={LINK}>
            {t('modes.skill')}
          </GuideLink>
          <GuideLink locale={locale} target={topic.settings} className={LINK}>
            {t('modes.config')}
          </GuideLink>
        </p>
      </Block>
      <Block id="report" title={t('modes.report')} lead={t('modes.reportLead')}>
        <div className="border-border border-t">
          {topic.reports.map(({ source, label }) => (
            <Source key={source.file} source={source} label={label} />
          ))}
        </div>
      </Block>
    </GuideFrame>
  );
}
