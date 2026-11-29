import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { Fold, Folds } from '@/shared/components/guide/fold';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { KIT_LANGUAGE } from '@/shared/components/guide/kit-language';
import { SourceHtml } from '@/shared/components/guide/source';

const route = getRouteApi('/$locale/changelog');

/** /changelog: how to read it, the latest version open, and every earlier one folded. */
export function ChangelogPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const { latest, earlier, githubUrl } = topic;
  const toc = [
    { id: 'read', title: t('changelog.read') },
    ...(latest ? [{ id: 'latest', title: t('changelog.latest') }] : []),
    { id: 'earlier', title: t('changelog.earlier') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="read" title={t('changelog.read')}>
        <p>{t('changelog.note')}</p>
      </Block>
      {latest ? (
        <Block id="latest" title={t('changelog.latest')}>
          <article className="version" lang={KIT_LANGUAGE} dir="ltr">
            <h3>
              <code>{latest.version}</code>
            </h3>
            <SourceHtml html={latest.html} />
          </article>
        </Block>
      ) : null}
      <Block id="earlier" title={t('changelog.earlier')}>
        <Folds>
          {earlier.map(({ version, html }) => (
            <Fold key={version} label={<code dir="ltr">{version}</code>}>
              <SourceHtml html={html} />
            </Fold>
          ))}
        </Folds>
        <a className="source-link" href={githubUrl}>
          {t('guideUi.onGitHub')}
        </a>
      </Block>
    </GuideFrame>
  );
}
