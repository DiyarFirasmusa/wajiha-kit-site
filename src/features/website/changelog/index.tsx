import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { Fold } from '@/shared/components/guide/fold';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { KIT_LANGUAGE } from '@/shared/components/guide/kit-language';

const route = getRouteApi('/$locale/changelog');

/** One version's notes: the kit's Markdown rendered at build time (trusted), in English, left to right. */
function VersionNotes({ html }: { html: string }) {
  return (
    <div
      className="guide-source text-sm"
      lang={KIT_LANGUAGE}
      dir="ltr"
      // Made from the kit's own CHANGELOG.md by scripts/kit-data.ts, never from visitor input.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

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
        <p className="text-muted max-w-prose">{t('changelog.note')}</p>
      </Block>
      {latest ? (
        <Block id="latest" title={t('changelog.latest')}>
          <article lang={KIT_LANGUAGE} dir="ltr">
            <h3 className="text-text mb-2 text-lg font-semibold">
              <code className="font-mono">{latest.version}</code>
            </h3>
            <VersionNotes html={latest.html} />
          </article>
        </Block>
      ) : null}
      <Block id="earlier" title={t('changelog.earlier')}>
        <div className="border-border border-t">
          {earlier.map(({ version, html }) => (
            <Fold key={version} label={version}>
              <VersionNotes html={html} />
            </Fold>
          ))}
        </div>
        <a
          href={githubUrl}
          className="text-text mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
        >
          {t('guideUi.onGitHub')}
          <span aria-hidden="true" className="text-accent">
            ↗
          </span>
        </a>
      </Block>
    </GuideFrame>
  );
}
