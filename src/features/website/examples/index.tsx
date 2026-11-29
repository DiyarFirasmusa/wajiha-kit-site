import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { Journey } from '@/shared/components/guide/journey';
import { Prompt } from '@/shared/components/guide/prompt';
import { TermRows } from '@/shared/components/guide/term-rows';

const route = getRouteApi('/$locale/examples');

/** /examples (What can I say?): wishes by kind with the sentence to type, one whole example, and the example projects. */
export function ExamplesPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic, journey } = route.useLoaderData();
  const toc = [
    ...topic.recipes.map(({ id, title }) => ({ id, title })),
    { id: 'full', title: t('examples.full') },
    { id: 'projects', title: t('examples.projects') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      {topic.recipes.map(({ id, title, items }) => (
        <Block key={id} id={id} tone="act" title={title}>
          <ul className="recipes">
            {items.map(({ want, say, skills }) => (
              <li key={want}>
                <h3>{want}</h3>
                <Prompt text={say} />
                {skills.length > 0 ? (
                  <p>
                    <span>{t('examples.uses')}</span>
                    {skills.map((name) => (
                      <GuideLink key={name} locale={locale} target={{ kind: 'skills', slug: name }}>
                        <bdi>{name}</bdi>
                      </GuideLink>
                    ))}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </Block>
      ))}
      <Block id="full" title={t('examples.full')}>
        <Journey steps={journey} />
      </Block>
      <Block id="projects" title={t('examples.projects')} lead={t('examples.projectsLead')}>
        <TermRows
          rows={topic.projects.map(({ name, text, href }) => ({
            key: name,
            term: (
              <a href={href}>
                <bdi>{name}</bdi>
              </a>
            ),
            text,
          }))}
        />
      </Block>
    </GuideFrame>
  );
}
