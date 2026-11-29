import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { CommandBox } from '@/shared/components/guide/command-box';
import { Fold } from '@/shared/components/guide/fold';
import { Glance } from '@/shared/components/guide/glance';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { IN_SHORT_ID, InShort } from '@/shared/components/guide/in-short';
import { KIT_LANGUAGE } from '@/shared/components/guide/kit-language';
import { LinkIndex } from '@/shared/components/guide/link-index';
import { MarkedList } from '@/shared/components/guide/marked-list';
import { Prompt } from '@/shared/components/guide/prompt';
import { Source } from '@/shared/components/guide/source';
import { SOURCE_ID, SourceBlock } from '@/shared/components/guide/source-block';
import { TermRows } from '@/shared/components/guide/term-rows';

const route = getRouteApi('/$locale/skills/$skill');

/** One skill: what it is, what to type, what happens, what you get, what it works with, and its own files. */
export function SkillPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, entry: skill } = route.useLoaderData();
  const [playbook, ...references] = skill.sources;
  const toc = [
    { id: IN_SHORT_ID, title: t('guideUi.inShort') },
    { id: 'ask', title: t('guideUi.youType') },
    { id: 'steps', title: t('guideUi.whatHappens') },
    { id: 'result', title: t('guideUi.youGet') },
    { id: 'related', title: t('guideUi.related') },
    { id: SOURCE_ID, title: t('guideUi.theSource') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Glance
        items={[
          { label: t('guideUi.group'), value: skill.group },
          {
            label: t('guideUi.starts'),
            value: skill.starts === 'manual' ? t('guideUi.manual') : t('guideUi.auto'),
          },
          {
            label: t('guideUi.worksIn'),
            value:
              skill.projectTypes.length === 0
                ? t('guideUi.everyType')
                : skill.projectTypes.join(t('guideUi.listSeparator')),
          },
        ]}
      />
      <InShort
        rows={[
          { label: t('guideUi.whatItIs'), text: skill.plain },
          { label: t('guideUi.why'), text: skill.why },
          { label: t('guideUi.when'), text: skill.when },
          { label: t('guideUi.needs'), text: skill.needs },
        ]}
      />
      <Block id="ask" tone="act" title={t('guideUi.youType')} lead={t('guideUi.anyWords')}>
        {skill.ask.map((sentence) => (
          <Prompt key={sentence} text={sentence} />
        ))}
        <p className="text-muted mt-6 mb-2">{t('guideUi.byName')}</p>
        <CommandBox command={`/wajiha-kit:${skill.slug}`} />
      </Block>
      <Block id="steps" tone="get" title={t('guideUi.whatHappens')}>
        <MarkedList kind="numbered" items={skill.steps} />
      </Block>
      <Block id="result" tone="get" title={t('guideUi.youGet')}>
        <MarkedList kind="ticks" items={skill.result} />
        <h3 className="text-text mt-6 mb-2 text-lg font-semibold">{t('guideUi.wont')}</h3>
        <MarkedList kind="crosses" items={skill.limits} />
      </Block>
      <Block id="related" title={t('guideUi.related')}>
        <LinkIndex locale={locale} items={skill.related} areNames />
        {skill.mentionedBy.length === 0 ? null : (
          <>
            <h3 className="text-text mt-6 mb-2 text-lg font-semibold">{t('nav.agents')}</h3>
            <LinkIndex locale={locale} items={skill.mentionedBy} areNames />
          </>
        )}
      </Block>
      <SourceBlock
        href={skill.githubUrl}
        lead={skill.borrowed === undefined ? undefined : t('guideUi.borrowed')}
      >
        <Fold label={t('guideUi.matches')}>
          <p className="text-muted">{t('guideUi.matchesLead')}</p>
          <p lang={KIT_LANGUAGE} dir="ltr" className="text-muted mt-3 max-w-prose break-words">
            {skill.matches}
          </p>
          {skill.argument === undefined ? null : (
            <p className="text-muted mt-3">
              {t('guideUi.argument')}{' '}
              <code dir="ltr" className="text-text font-mono text-sm">
                {skill.argument}
              </code>
            </p>
          )}
        </Fold>
        {skill.borrowed === undefined ? null : (
          <TermRows
            rows={[
              {
                key: 'origin',
                term: t('guideUi.origin'),
                text: <bdi>{skill.borrowed.origin}</bdi>,
              },
              {
                key: 'licence',
                term: t('guideUi.licence'),
                text: <bdi>{skill.borrowed.licence}</bdi>,
              },
            ]}
          />
        )}
        {playbook === undefined ? null : <Source source={playbook} label={t('guideUi.playbook')} />}
        {references.map((source) => (
          <Source key={source.file} source={source} label={t('guideUi.referenceFile')} />
        ))}
      </SourceBlock>
    </GuideFrame>
  );
}
