import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Block } from '@/shared/components/guide/block';
import { GateDemo } from '@/shared/components/guide/gate-demo';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { MarkedList } from '@/shared/components/guide/marked-list';
import { GuardLists } from './components/guard-lists';

const route = getRouteApi('/$locale/checks/');

/** /checks: what a safety check is, a session moment by moment, what they refuse, the demo, the final check, the limits. */
export function ChecksPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, listing } = route.useLoaderData();
  const { gateWords } = listing;
  const toc = [
    { id: 'what', title: t('checks.what') },
    { id: 'timeline', title: t('checks.timeline') },
    { id: 'guards', title: t('checks.guards') },
    { id: 'try-guard', title: gateWords.title },
    { id: 'gate', title: t('checks.gate') },
    { id: 'limits', title: t('checks.limits') },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <Block id="what" title={t('checks.what')} lead={t('checks.whatText')} />
      <Block id="timeline" title={t('checks.timeline')}>
        <ol>
          {listing.moments.map(({ event, target, name, text, effect, scripts }) => (
            <li key={event} className="border-border border-t py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold">
                  <GuideLink
                    locale={locale}
                    target={target}
                    className="text-text inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                  >
                    {name}
                  </GuideLink>
                </h3>
                <span className="text-accent text-sm">{effect}</span>
              </div>
              <p className="text-muted max-w-prose">{text}</p>
              <small className="text-faint mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="sr-only">{t('guideUi.scripts')}: </span>
                {[event, ...scripts].map((label) => (
                  <code
                    key={label}
                    dir="ltr"
                    className="border-border rounded-sm border px-1.5 py-0.5 font-mono"
                  >
                    {label}
                  </code>
                ))}
              </small>
            </li>
          ))}
        </ol>
      </Block>
      <Block id="guards" title={t('checks.guards')} lead={t('checks.guardsLead')}>
        <GuardLists guards={listing.guards} />
      </Block>
      <Block id="try-guard" tone="act" title={gateWords.title} lead={gateWords.lead}>
        <GateDemo verdicts={listing.verdicts} words={gateWords} />
        <p className="text-muted mt-4 max-w-prose text-sm">{gateWords.after}</p>
      </Block>
      <Block id="gate" tone="get" title={t('checks.gate')} lead={t('checks.gateLead')}>
        <MarkedList kind="numbered" items={listing.gateSteps} />
      </Block>
      <Block id="limits" title={t('checks.limits')}>
        <MarkedList kind="crosses" items={listing.limits} />
      </Block>
    </GuideFrame>
  );
}
