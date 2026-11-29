import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { Fold, Folds } from '@/shared/components/guide/fold';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { TermRows } from '@/shared/components/guide/term-rows';

const route = getRouteApi('/$locale/configuration');

/** A JSON file as written, left to right: a region that scrolls sideways (keyboard too), as on the live site. */
function JsonFile({ json, name }: { json: string; name: string }) {
  return (
    // A named <section> is a region: the keyboard reaches it to scroll, and its name is read. The <pre> inside
    // keeps the file's spacing.
    <section className="json-file" tabIndex={0} aria-label={name}>
      <pre dir="ltr">
        <code>{json}</code>
      </pre>
    </section>
  );
}

/** /configuration (Settings): why you rarely need it, an example, every key, and each project type's starting files. */
export function ConfigurationPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const toc = [
    { id: 'intro', title: t('configuration.intro') },
    { id: 'example', title: t('configuration.sample') },
    ...topic.groups.map(({ id, title }) => ({ id, title })),
    { id: 'shipped', title: t('configuration.shipped') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="intro" title={t('configuration.intro')} lead={t('configuration.introText')} />
      <Block id="example" title={t('configuration.sample')} lead={t('configuration.sampleLead')}>
        <JsonFile json={topic.sample} name=".claude/wajiha-kit.json" />
      </Block>
      {topic.groups.map(({ id, title, keys }) => (
        <Block key={id} id={id} title={title}>
          <TermRows
            rows={keys.map(({ key, text }) => ({
              key,
              term: <code dir="ltr">{key}</code>,
              text,
            }))}
          />
        </Block>
      ))}
      <Block id="shipped" title={t('configuration.shipped')} lead={t('configuration.shippedLead')}>
        <Folds>
          {topic.shipped.map(({ key, type, file, json }) => (
            <Fold key={key} label={<span>{type}</span>} name={file}>
              <JsonFile json={json} name={`${type}: ${file}`} />
            </Fold>
          ))}
        </Folds>
      </Block>
    </GuideFrame>
  );
}
