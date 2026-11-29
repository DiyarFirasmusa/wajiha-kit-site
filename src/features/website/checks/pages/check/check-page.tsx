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
        {check.runs.map(({ script, matcher, timeout, about, githubUrl }) => (
          <div key={`${script} ${matcher ?? ''}`} className="script">
            <h3>
              <code dir="ltr">{script}</code>
            </h3>
            <Glance
              items={[
                {
                  label: t('checks.matcher'),
                  value:
                    matcher === undefined ? (
                      t('checks.any')
                    ) : (
                      <code className="breaks" dir="ltr">
                        {matcher}
                      </code>
                    ),
                },
                { label: t('checks.limit'), value: `${String(timeout)} ${t('checks.seconds')}` },
              ]}
            />
            <pre className="script-about" lang={KIT_LANGUAGE} dir="ltr">
              {about}
            </pre>
            <a className="source-link" href={githubUrl} target="_blank" rel="noopener">
              {t('guideUi.onGitHub')}
              <span className="sr-only">: {script}</span>
            </a>
          </div>
        ))}
      </Block>
    </GuideFrame>
  );
}
