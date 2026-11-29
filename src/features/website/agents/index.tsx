import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { EntryCards } from '@/shared/components/guide/entry-cards';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { MarkedList } from '@/shared/components/guide/marked-list';

const route = getRouteApi('/$locale/agents/');

/** /agents: how a specialist differs from a skill, how one starts, and the team. */
export function AgentsPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, listing } = route.useLoaderData();
  const toc = [
    { id: 'difference', title: t('agents.difference') },
    { id: 'start', title: t('agents.startTitle') },
    { id: 'team', title: t('agents.team') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="difference" title={t('agents.difference')}>
        <div className="grid gap-4 md:grid-cols-2">
          <p className="border-border text-text rounded-md border p-6 text-lg">
            {t('agents.skillIs')}
          </p>
          <p className="border-border text-text rounded-md border p-6 text-lg">
            {t('agents.agentIs')}
          </p>
        </div>
      </Block>
      <Block id="start" title={t('agents.startTitle')}>
        <MarkedList kind="dots" items={[t('agents.way1'), t('agents.way2'), t('agents.way3')]} />
      </Block>
      <Block id="team" title={t('agents.team')}>
        <EntryCards locale={locale} items={listing.agents} />
      </Block>
    </GuideFrame>
  );
}
