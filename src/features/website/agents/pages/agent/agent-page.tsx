import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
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

const route = getRouteApi('/$locale/agents/$agent');

/** One specialist: its role, what to type, what it does and hands back, the skills it reads, and its file. */
export function AgentPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, entry: agent } = route.useLoaderData();
  const toc = [
    { id: IN_SHORT_ID, title: t('guideUi.inShort') },
    { id: 'ask', title: t('guideUi.youType') },
    { id: 'does', title: t('guideUi.whatItChecks') },
    ...(agent.skills.length > 0 ? [{ id: 'skills-used', title: t('guideUi.skillsRead') }] : []),
    { id: SOURCE_ID, title: t('guideUi.theSource') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Glance
        items={[
          { label: t('guideUi.model'), value: <bdi>{agent.model}</bdi> },
          {
            label: t('guideUi.canEdit'),
            value: agent.edits ? t('guideUi.editsYes') : t('guideUi.editsNo'),
          },
          { label: t('guideUi.effort'), value: <bdi>{agent.effort}</bdi> },
        ]}
      />
      <InShort
        rows={[
          { label: t('guideUi.agentIs'), text: agent.plain },
          { label: t('guideUi.whyHe'), text: agent.why },
          { label: t('guideUi.whenHe'), text: agent.when },
        ]}
      />
      <Block id="ask" tone="act" title={t('guideUi.youType')} lead={t('guideUi.anyWords')}>
        <Prompt text={agent.ask} />
      </Block>
      <Block id="does" tone="get" title={t('guideUi.whatItChecks')}>
        <MarkedList kind="numbered" items={agent.checks} />
        <h3 className="text-text mt-6 mb-2 text-lg font-semibold">{t('guideUi.reports')}</h3>
        <p className="text-muted max-w-prose">{agent.returns}</p>
      </Block>
      {agent.skills.length === 0 ? null : (
        <Block id="skills-used" title={t('guideUi.skillsRead')}>
          <LinkIndex locale={locale} items={agent.skills} areNames />
        </Block>
      )}
      <SourceBlock href={agent.githubUrl}>
        <Fold label={t('guideUi.matches')}>
          <p className="text-muted">{t('guideUi.matchesHe')}</p>
          <p lang={KIT_LANGUAGE} dir="ltr" className="text-muted mt-3 max-w-prose break-words">
            {agent.matches}
          </p>
        </Fold>
        <Fold label={t('guideUi.tools')}>
          <p className="text-muted">{t('guideUi.toolsLead')}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {agent.tools.map((tool) => (
              <li key={tool}>
                <code
                  dir="ltr"
                  className="border-border text-text rounded-sm border px-2 py-1 font-mono text-xs break-all"
                >
                  {tool}
                </code>
              </li>
            ))}
          </ul>
        </Fold>
        <Source source={agent.source} label={t('guideUi.instructions')} />
      </SourceBlock>
    </GuideFrame>
  );
}
