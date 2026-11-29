import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { Glance } from '@/shared/components/guide/glance';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { IN_SHORT_ID, InShort } from '@/shared/components/guide/in-short';
import { KIT_LANGUAGE } from '@/shared/components/guide/kit-language';
import { MarkedList } from '@/shared/components/guide/marked-list';
import { GuardLists } from '../../components/guard-lists';

const route = getRouteApi('/$locale/checks/$check');

/** One safety check (a hook event): what it can do, why, what happens, and each of its scripts as written. */
export function CheckPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, entry: check } = route.useLoaderData();
  const toc = [
    { id: IN_SHORT_ID, title: t('guideUi.inShort') },
    ...(check.guards.length > 0 ? [{ id: 'refuses', title: t('checks.refuses') }] : []),
    ...(check.gateSteps.length > 0 ? [{ id: 'gate', title: t('checks.gate') }] : []),
    { id: 'source', title: t('checks.scriptByScript') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Glance
        items={[
          { label: t('checks.effect'), value: check.effect },
          { label: t('checks.runs'), value: check.runs.length },
        ]}
      />
      <InShort
        rows={[
          { label: t('guideUi.whyHe'), text: check.why },
          { label: t('checks.does'), text: check.does },
        ]}
      />
      {check.guards.length === 0 ? null : (
        <Block id="refuses" title={t('checks.refuses')}>
          <GuardLists guards={check.guards} />
        </Block>
      )}
      {check.gateSteps.length === 0 ? null : (
        <Block id="gate" tone="get" title={t('checks.gate')}>
          <MarkedList kind="numbered" items={check.gateSteps} />
        </Block>
      )}
      <Block id="source" title={t('checks.scriptByScript')} lead={t('checks.scriptByScriptLead')}>
        <div className="space-y-10">
          {check.runs.map(({ script, matcher, timeout, about, githubUrl }) => (
            <div key={`${script} ${matcher ?? ''}`}>
              <h3 className="text-text text-lg font-semibold">
                <code dir="ltr" className="font-mono">
                  {script}
                </code>
              </h3>
              <Glance
                items={[
                  {
                    label: t('checks.matcher'),
                    value:
                      matcher === undefined ? (
                        t('checks.any')
                      ) : (
                        <code dir="ltr" className="font-mono break-all">
                          {matcher}
                        </code>
                      ),
                  },
                  { label: t('checks.limit'), value: `${String(timeout)} ${t('checks.seconds')}` },
                ]}
              />
              <pre
                lang={KIT_LANGUAGE}
                dir="ltr"
                className="border-border bg-surface-sunken text-muted my-3 rounded-sm border p-4 font-mono text-xs break-words whitespace-pre-wrap"
              >
                {about}
              </pre>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener"
                className="text-text inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
              >
                {t('guideUi.onGitHub')}
                <span className="sr-only">: {script}</span>
                <span aria-hidden="true" className="text-accent">
                  ↗
                </span>
              </a>
            </div>
          ))}
        </div>
      </Block>
    </GuideFrame>
  );
}
