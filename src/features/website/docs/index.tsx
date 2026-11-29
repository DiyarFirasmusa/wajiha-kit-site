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
import { cx } from '@/shared/utils/cx';

const route = getRouteApi('/$locale/docs');

/** The four kinds laid out as the mark: rules the top bar, skills the orange block, specialists the column, checks the bottom bar. */
const KIND_CARD: Record<DocsHub['kinds'][number]['kind'], { lit: MarkBlock; place: string }> = {
  rules: { lit: 0, place: 'sm:col-span-3 border-border' },
  skills: { lit: 1, place: 'sm:col-span-2 border-primary' },
  agents: { lit: 2, place: 'sm:row-span-2 border-accent' },
  checks: { lit: 3, place: 'sm:col-span-2 border-border' },
};

function KindCards({ locale, hub }: { locale: Locale; hub: DocsHub }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {hub.kinds.map(({ kind, count, name, about, target }) => (
        <li key={kind} className={cx('bg-surface rounded-lg border', KIND_CARD[kind].place)}>
          <GuideLink
            locale={locale}
            target={target}
            className="group/card flex h-full flex-col gap-2 p-5"
          >
            <span className="flex items-center justify-between">
              <GuideMark lit={KIND_CARD[kind].lit} className="size-6" />
              <b dir="ltr" className="text-text text-2xl">
                {count}
              </b>
            </span>
            <strong className="text-text group-hover/card:underline">{name}</strong>
            <span className="text-muted text-sm">{about}</span>
            {kind === 'agents' ? (
              <span aria-hidden="true" className="mt-2 flex flex-col gap-2">
                {hub.agentNames.map((agent) => (
                  <bdi key={agent} className="text-text font-mono text-sm">
                    {agent}
                  </bdi>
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
        <ol data-tone="act" className="guide-numbered guide-numbered-rows">
          {hub.start.map(({ target, name, about }) => (
            <li
              key={name}
              className="border-border grid items-baseline gap-x-6 border-t py-3 sm:grid-cols-3"
            >
              <GuideLink
                locale={locale}
                target={target}
                className="text-text flex min-h-11 items-center font-semibold underline-offset-4 hover:underline"
              >
                {name}
              </GuideLink>
              <p className="text-muted text-sm sm:col-span-2">{about}</p>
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
          rows={GLOSSARY.map(([term, text]) => ({ key: term, term: t(term), text: t(text) }))}
        />
      </Block>
    </GuideFrame>
  );
}
