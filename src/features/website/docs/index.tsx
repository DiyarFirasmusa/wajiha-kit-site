import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import type { DocsHub } from '@/content/guide-types';
import { Block } from '@/shared/components/guide/block';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { GuideMark, type MarkBlock } from '@/shared/components/guide/guide-mark';
import { LinkIndex } from '@/shared/components/guide/link-index';
import { TermRows } from '@/shared/components/guide/term-rows';
import type { Locale } from '@/shared/lib/i18n/languages';

const route = getRouteApi('/$locale/docs');

/** The four kinds laid out as the mark: rules the top bar, skills the orange block, specialists the column, checks the bottom bar. */
const KIND_CARD: Record<DocsHub['kinds'][number]['kind'], { lit: MarkBlock; kind: string }> = {
  rules: { lit: 0, kind: 'rule' },
  skills: { lit: 1, kind: 'skill' },
  agents: { lit: 2, kind: 'agent' },
  checks: { lit: 3, kind: 'hook' },
};

function KindCards({ locale, hub }: { locale: Locale; hub: DocsHub }) {
  return (
    <ul className="hub-kinds">
      {hub.kinds.map(({ kind, count, name, about, target }) => (
        <li key={kind} data-kind={KIND_CARD[kind].kind}>
          <GuideLink locale={locale} target={target}>
            <span className="hub-kind-top">
              <GuideMark lit={KIND_CARD[kind].lit} size={24} />
              <b dir="ltr">{count}</b>
            </span>
            <strong>{name}</strong>
            <span className="hub-kind-about">{about}</span>
            {kind === 'agents' ? (
              <span className="hub-kind-rows" aria-hidden="true">
                {hub.agentNames.map((agent) => (
                  <span key={agent}>
                    <bdi>{agent}</bdi>
                  </span>
                ))}
              </span>
            ) : null}
          </GuideLink>
        </li>
      ))}
    </ul>
  );
}

const GLOSSARY = [
  ['docs.termKit', 'docs.termKitText'],
  ['docs.termClaude', 'docs.termClaudeText'],
  ['docs.termSpecialist', 'docs.termSpecialistText'],
  ['docs.termSkill', 'docs.termSkillText'],
  ['docs.termRule', 'docs.termRuleText'],
  ['docs.termMode', 'docs.termModeText'],
  ['docs.termBackend', 'docs.termBackendText'],
  ['docs.termCommandWindow', 'docs.termCommandWindowText'],
  ['docs.termSafetyCheck', 'docs.termSafetyCheckText'],
] as const;

/** /docs: where to start, the four parts of the kit with their counts, the other pages, and the guide's words. */
export function DocsPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, hub } = route.useLoaderData();
  const toc = [
    { id: 'start', title: t('docs.start') },
    { id: 'kinds', title: t('docs.behind') },
    { id: 'more', title: t('docs.more') },
    { id: 'words', title: t('docs.glossaryTitle') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="start" tone="act" title={t('docs.start')}>
        <ol className="hub-path">
          {hub.start.map(({ target, name, about }) => (
            <li key={name}>
              <GuideLink locale={locale} target={target}>
                {name}
              </GuideLink>
              <p>{about}</p>
            </li>
          ))}
        </ol>
      </Block>
      <Block id="kinds" title={t('docs.behind')} lead={t('docs.behindLead')}>
        <KindCards locale={locale} hub={hub} />
      </Block>
      <Block id="more" title={t('docs.more')}>
        <LinkIndex locale={locale} items={hub.more} />
      </Block>
      <Block id="words" title={t('docs.glossaryTitle')}>
        <TermRows
          variant="about"
          rows={GLOSSARY.map(([term, text]) => ({ key: term, term: t(term), text: t(text) }))}
        />
      </Block>
    </GuideFrame>
  );
}
