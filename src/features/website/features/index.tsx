import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { TermRows } from '@/shared/components/guide/term-rows';

const route = getRouteApi('/$locale/features');

/** The MCP servers setup can add: their names are the tools' own, their lines are this page's words. */
const SERVERS = [
  ['Chrome DevTools', 'features.chromeDevTools'],
  ['Playwright', 'features.playwright'],
  ['Context7', 'features.context7'],
] as const;

/** /features (Everything it does): what the kit holds in numbers, each group of features, and the extra tools. */
export function FeaturesPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const toc = [
    { id: 'inventory', title: topic.inventory.title },
    ...topic.groups.map(({ id, title }) => ({ id, title })),
    { id: 'tools', title: t('features.tools') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="inventory" title={topic.inventory.title}>
        <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {topic.inventory.items.map(({ amount, label }) => (
            <div key={label} className="flex flex-col gap-2">
              <dt className="text-text text-4xl font-semibold">{amount}</dt>
              <dd className="text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </Block>
      {topic.groups.map(({ id, title, items, detail }) => (
        <Block key={id} id={id} title={title}>
          <TermRows rows={items.map(({ name, text }) => ({ key: name, term: name, text }))} />
          {detail === undefined ? null : (
            <GuideLink
              locale={locale}
              target={{ kind: 'page', id: detail }}
              className="text-text mt-4 inline-flex min-h-11 items-center underline underline-offset-4"
            >
              {t('features.readMore')}
            </GuideLink>
          )}
        </Block>
      ))}
      <Block id="tools" title={t('features.tools')} lead={t('features.toolsLead')}>
        <TermRows
          rows={SERVERS.map(([name, key]) => ({
            key: name,
            term: <bdi>{name}</bdi>,
            text: t(key),
          }))}
        />
      </Block>
    </GuideFrame>
  );
}
