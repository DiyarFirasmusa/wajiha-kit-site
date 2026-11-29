import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { Fold } from '@/shared/components/guide/fold';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { TermRows } from '@/shared/components/guide/term-rows';

const route = getRouteApi('/$locale/configuration');

/** A JSON file as written: left to right, its long lines wrapped so nothing scrolls sideways. */
function JsonFile({ json }: { json: string }) {
  return (
    <pre
      dir="ltr"
      className="border-border bg-surface text-text rounded-md border p-5 text-start font-mono text-sm break-words whitespace-pre-wrap"
    >
      <code>{json}</code>
    </pre>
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
        <JsonFile json={topic.sample} />
      </Block>
      {topic.groups.map(({ id, title, keys }) => (
        <Block key={id} id={id} title={title}>
          <TermRows
            rows={keys.map(({ key, text }) => ({
              key,
              term: (
                <code dir="ltr" className="font-mono text-sm break-all">
                  {key}
                </code>
              ),
              text,
            }))}
          />
        </Block>
      ))}
      <Block id="shipped" title={t('configuration.shipped')} lead={t('configuration.shippedLead')}>
        <div className="border-border border-t">
          {topic.shipped.map(({ key, type, file, json }) => (
            <Fold key={key} label={type} name={file}>
              <JsonFile json={json} />
            </Fold>
          ))}
        </div>
      </Block>
    </GuideFrame>
  );
}
