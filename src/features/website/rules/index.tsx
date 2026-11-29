import { getRouteApi } from '@tanstack/react-router';
import type { TFunction } from 'i18next';
import { useTranslation } from 'react-i18next';
import type { PathKind, RuleListing } from '@/content/guide-types';
import { Block } from '@/shared/components/guide/block';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { MarkedList } from '@/shared/components/guide/marked-list';
import type { Locale } from '@/shared/lib/i18n/languages';

const route = getRouteApi('/$locale/rules/');

/** When the assistant reads a rule, in plain words. */
function readWhen(t: TFunction, loads: 'always' | readonly PathKind[]): string {
  if (loads === 'always') {
    return t('guideUi.always');
  }
  const names: Record<PathKind, string> = {
    source: t('rules.kindSource'),
    screen: t('rules.kindScreen'),
    test: t('rules.kindTest'),
    style: t('rules.kindStyle'),
    data: t('rules.kindData'),
    settings: t('rules.kindSettings'),
    docs: t('rules.kindDocs'),
    code: t('rules.kindCode'),
  };
  const kinds = loads.length > 0 ? loads.map((kind) => names[kind]) : [t('rules.kindMatching')];
  return `${t('guideUi.loadsFor')}: ${kinds.join(t('guideUi.listSeparator'))}`;
}

function RuleGroup({
  locale,
  group,
  isFirst,
}: {
  locale: Locale;
  group: RuleListing['groups'][number];
  isFirst: boolean;
}) {
  const { t } = useTranslation();
  // The "read when" line is said once for each run of rules that share it.
  const lines = group.rules.map(({ loads }) => readWhen(t, loads));
  return (
    <details className="fold-all" open={isFirst}>
      <summary>{t('rules.show', { total: group.rules.length })}</summary>
      <dl className="rows">
        {group.rules.map(({ target, name, about }, index) => (
          <div key={name}>
            <dt>
              <GuideLink locale={locale} target={target}>
                <bdi>{name}</bdi>
              </GuideLink>
            </dt>
            <dd>
              {about}
              {lines[index] === lines[index - 1] ? null : <small>{lines[index]}</small>}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

const STEPS = ['rules.step1', 'rules.step2', 'rules.step3'] as const;
const BAR = [
  'rules.bar1',
  'rules.bar2',
  'rules.bar3',
  'rules.bar4',
  'rules.bar5',
  'rules.bar6',
] as const;

/** /rules: what a rule is, how one works, the quality bar, and every rule file by group. */
export function RulesPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, listing } = route.useLoaderData();
  const toc = [
    { id: 'what', title: t('rules.what') },
    { id: 'how', title: t('rules.how') },
    { id: 'quality-bar', title: t('rules.bar') },
    ...listing.groups.map(({ id, title }) => ({ id: `group-${id}`, title })),
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="what" title={t('rules.what')} lead={t('rules.whatText')} />
      <Block id="how" title={t('rules.how')}>
        <MarkedList kind="numbered" items={STEPS.map((key) => t(key))} />
      </Block>
      <Block id="quality-bar" title={t('rules.bar')}>
        <MarkedList kind="ticks" items={BAR.map((key) => t(key))} />
      </Block>
      {listing.groups.map((group, index) => (
        <Block key={group.id} id={`group-${group.id}`} title={group.title}>
          <RuleGroup locale={locale} group={group} isFirst={index === 0} />
        </Block>
      ))}
    </GuideFrame>
  );
}
