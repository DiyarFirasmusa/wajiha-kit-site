import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Fold } from '@/shared/components/guide/fold';
import { Glance } from '@/shared/components/guide/glance';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { IN_SHORT_ID, InShort } from '@/shared/components/guide/in-short';
import { Source } from '@/shared/components/guide/source';
import { SOURCE_ID, SourceBlock } from '@/shared/components/guide/source-block';

const route = getRouteApi('/$locale/rules/$rule');

/** One rule file: who gets it, where it lands, why it exists, when it is read, and the file itself. */
export function RulePage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, entry: rule } = route.useLoaderData();
  const toc = [
    { id: IN_SHORT_ID, title: t('guideUi.inShort') },
    { id: SOURCE_ID, title: t('guideUi.theSource') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Glance
        items={[
          {
            label: t('rules.installed'),
            value:
              rule.installedFor.length === 0
                ? t('guideUi.everyType')
                : rule.installedFor.join(t('guideUi.listSeparator')),
          },
          {
            label: t('rules.becomes'),
            value: (
              <code dir="ltr" className="font-mono text-sm">
                .claude/rules/{rule.file}
              </code>
            ),
          },
        ]}
      />
      <InShort
        lead={t('rules.yours')}
        rows={[
          { label: t('guideUi.why'), text: rule.why },
          {
            label: t('rules.load'),
            text: rule.paths.length > 0 ? t('rules.loadLead') : t('rules.alwaysText'),
          },
        ]}
      />
      <SourceBlock href={rule.githubUrl}>
        {rule.paths.length === 0 ? null : (
          <Fold label={t('rules.exact')}>
            <ul className="flex flex-wrap gap-2">
              {rule.paths.map((path) => (
                <li key={path} className="max-w-full min-w-0">
                  <code
                    dir="ltr"
                    className="border-border text-text block rounded-sm border px-2 py-1 font-mono text-xs break-all"
                  >
                    {path}
                  </code>
                </li>
              ))}
            </ul>
          </Fold>
        )}
        <Source source={rule.source} label={t('guideUi.fullRule')} />
      </SourceBlock>
    </GuideFrame>
  );
}
