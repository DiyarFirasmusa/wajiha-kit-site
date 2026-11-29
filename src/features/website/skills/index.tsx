import { getRouteApi } from '@tanstack/react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { fold } from '@/shared/components/guide-search-index';
import { Block } from '@/shared/components/guide/block';
import { EntryCards } from '@/shared/components/guide/entry-cards';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { MarkedList } from '@/shared/components/guide/marked-list';
import { Prompt } from '@/shared/components/guide/prompt';
import { queryWords } from '@/shared/components/guide/tree-filter';

const route = getRouteApi('/$locale/skills/');

const WAYS = [
  ['skills.way1Name', 'skills.way1Text', 'skills.way1Example'],
  ['skills.way2Name', 'skills.way2Text', 'skills.way2Example'],
  ['skills.way3Name', 'skills.way3Text', 'skills.way3Example'],
] as const;

/** /skills: three ways a skill starts, one skill up close, and every skill by group with a search. */
export function SkillsPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, listing } = route.useLoaderData();
  const [query, setQuery] = useState('');
  const words = queryWords(query);
  const all = listing.groups.flatMap(({ skills }) => skills);
  const hidden = new Set(
    all
      .filter(({ search }) => !words.every((word) => fold(search).includes(word)))
      .map(({ name }) => name),
  );
  const found = all.length - hidden.size;
  const toc = [
    { id: 'how', title: t('skills.howTitle') },
    { id: 'example', title: t('skills.anatomyTitle') },
    ...listing.groups.map(({ id, title }) => ({ id: `group-${id}`, title })),
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="how" tone="act" title={t('skills.howTitle')}>
        <ol className="grid gap-8 md:grid-cols-3">
          {WAYS.map(([name, text, example]) => (
            <li key={name}>
              <h3 className="text-text text-lg font-semibold">{t(name)}</h3>
              <p className="text-muted my-2 text-sm">{t(text)}</p>
              <Prompt text={t(example)} />
            </li>
          ))}
        </ol>
      </Block>
      <Block id="example" title={t('skills.anatomyTitle')} lead={t('skills.anatomy')}>
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-text mb-2 text-lg font-semibold">{t('guideUi.youType')}</h3>
            <Prompt text={listing.sample.ask} />
          </div>
          <div>
            <h3 className="text-text mb-3 text-lg font-semibold">{t('guideUi.whatHappens')}</h3>
            <MarkedList kind="numbered" items={listing.sample.steps} />
          </div>
          <div>
            <h3 className="text-text mb-2 text-lg font-semibold">{t('guideUi.youGet')}</h3>
            <MarkedList kind="ticks" items={listing.sample.result} />
          </div>
        </div>
      </Block>
      <div className="bg-bg sticky top-16 z-10 py-4">
        <label className="block">
          <span className="sr-only">{t('skills.search')}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('skills.search')}
            autoComplete="off"
            className="border-input-border bg-surface text-text placeholder:text-faint min-h-14 w-full rounded-md border px-4"
          />
        </label>
        <output className={found === 0 ? 'text-muted block pt-4' : 'sr-only'}>
          {words.length === 0
            ? ''
            : found === 0
              ? t('skills.noMatch')
              : t('skills.count', { count: found })}
        </output>
      </div>
      {listing.groups.map(({ id, title, skills }) =>
        skills.every(({ name }) => hidden.has(name)) ? null : (
          <Block key={id} id={`group-${id}`} title={title}>
            <EntryCards locale={locale} items={skills} hidden={hidden} />
          </Block>
        ),
      )}
    </GuideFrame>
  );
}
