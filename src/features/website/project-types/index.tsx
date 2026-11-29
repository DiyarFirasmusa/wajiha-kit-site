import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { MarkedList } from '@/shared/components/guide/marked-list';
import { Prompt } from '@/shared/components/guide/prompt';
import { TermRows } from '@/shared/components/guide/term-rows';
import { Tags } from './tags';

const route = getRouteApi('/$locale/project-types');

const subheading = 'text-text mt-6 mb-2.5 text-lg font-semibold first:mt-0';

/** /project-types (What can I build?): the kinds of new project, and for each what you get, its tools, skills and rules. */
export function ProjectTypesPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const toc = [
    { id: 'which', title: t('projectTypes.which') },
    ...topic.map(({ id, name }) => ({ id, title: name })),
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="which" title={t('projectTypes.which')} lead={t('projectTypes.whichLead')}>
        <TermRows
          rows={topic.map(({ id, name, fits }) => ({
            key: id,
            term: (
              <a
                href={`#${id}`}
                className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {name}
              </a>
            ),
            text: fits,
          }))}
        />
      </Block>
      {topic.map((kind) => (
        <Block key={kind.id} id={kind.id} title={kind.name} lead={kind.fits}>
          <h3 className={subheading}>{t('projectTypes.describe')}</h3>
          <p className="text-text max-w-prose text-lg">{kind.example}</p>
          <h3 className={subheading}>{t('projectTypes.gets')}</h3>
          <MarkedList kind="ticks" items={kind.gets} />
          <h3 className={subheading}>{t('projectTypes.ask')}</h3>
          <Prompt text={kind.ask} />
          <h3 className={subheading}>{t('projectTypes.curious')}</h3>
          <p className="text-muted max-w-prose">{t('projectTypes.curiousText')}</p>
          <h3 className={subheading}>{t('projectTypes.stack')}</h3>
          <Tags items={kind.stack.map((item) => ({ key: item, label: <bdi>{item}</bdi> }))} />
          <h3 className={subheading}>{t('projectTypes.special')}</h3>
          {kind.ownSkills.length > 0 ? (
            <Tags
              items={kind.ownSkills.map((name) => ({
                key: name,
                label: (
                  <GuideLink
                    locale={locale}
                    target={{ kind: 'skills', slug: name }}
                    className="text-text inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                  >
                    <bdi>{name}</bdi>
                  </GuideLink>
                ),
              }))}
            />
          ) : (
            <p className="text-muted max-w-prose">{t('projectTypes.neutral')}</p>
          )}
          <h3 className={subheading}>{t('projectTypes.rules')}</h3>
          <Tags items={kind.rules.map((name) => ({ key: name, label: <bdi>{name}</bdi> }))} />
        </Block>
      ))}
    </GuideFrame>
  );
}
