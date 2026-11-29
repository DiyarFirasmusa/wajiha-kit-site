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
        <ol className="ways">
          {WAYS.map(([name, text, example]) => (
            <li key={name}>
              <h3>{t(name)}</h3>
              <p>{t(text)}</p>
              <Prompt text={t(example)} />
            </li>
          ))}
        </ol>
      </Block>
      <Block id="example" title={t('skills.anatomyTitle')} lead={t('skills.anatomy')}>
        <div className="anatomy">
          <div>
            <h3>{t('guideUi.youType')}</h3>
            <Prompt text={listing.sample.ask} />
          </div>
          <div>
            <h3>{t('guideUi.whatHappens')}</h3>
            <MarkedList kind="numbered" items={listing.sample.steps} />
          </div>
          <div>
            <h3>{t('guideUi.youGet')}</h3>
            <MarkedList kind="ticks" items={listing.sample.result} />
          </div>
        </div>
      </Block>
      <div className="finder" id="all">
        <label>
          <span className="sr-only">{t('skills.search')}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('skills.search')}
            autoComplete="off"
          />
        </label>
        <output className={found === 0 ? 'muted' : 'sr-only'}>
          {words.length === 0
            ? ''
            : found === 0
              ? t('skills.noMatch')
              : t('skills.count', { count: found })}
        </output>
      </div>
      {listing.groups.map(({ id, title, skills }) =>
        skills.every(({ name }) => hidden.has(name)) ? null : (
          <section key={id} id={`group-${id}`} className="block">
            <h2>{title}</h2>
            <EntryCards locale={locale} items={skills} hidden={hidden} />
          </section>
        ),
      )}
    </GuideFrame>
  );
}
