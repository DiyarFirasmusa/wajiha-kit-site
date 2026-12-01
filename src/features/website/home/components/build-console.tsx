import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BrowserFrame } from '@/shared/components/console/browser-frame';
import { ConsoleBox } from '@/shared/components/console/console-box';
import { ConsoleChanges } from '@/shared/components/console/console-changes';
import { ConsoleHead } from '@/shared/components/console/console-head';
import { cx } from '@/shared/utils/cx';
import { BRANCH, BUILD_CHANGES, PROJECT } from '../home-data';
import { useConsoleLabels } from '../hooks/use-console-labels';
import { useScene } from '../hooks/use-scene';
import type { KindId } from './build-panel';
import type { DashPageId, OrderFilter } from './dash-page';
import { ShowpieceDash } from './showpiece-dash';
import { ShowpieceSite } from './showpiece-site';
import type { SitePageId } from './site-page';

const SITE_PAGES: readonly SitePageId[] = ['home', 'shop', 'story', 'contact'];
const DASH_PAGES: readonly DashPageId[] = ['home', 'orders', 'customers', 'products', 'settings'];
const FILTERS: readonly OrderFilter[] = ['all', 'wait', 'ok'];

interface BuildConsoleProps {
  kind: KindId;
  url: string;
  ask: string;
  reply: string;
  yes: string;
  active: boolean;
  alive: boolean;
  still: boolean;
}

export function BuildConsole({
  kind,
  url,
  ask,
  reply,
  yes,
  active,
  alive,
  still,
}: BuildConsoleProps) {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const [replay, setReplay] = useState(0);
  const [sitePage, setSitePage] = useState<SitePageId>('home');
  const [dashPage, setDashPage] = useState<DashPageId>('home');
  const [filter, setFilter] = useState<OrderFilter>('all');
  const step = useScene(active, alive, still, replay);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = box.current;
    const again = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const go = target.closest('[data-go]')?.getAttribute('data-go');
      if (go !== null && go !== undefined) {
        const [scope, value] = go.split(':');
        setSitePage((now) =>
          scope === 'site' ? (SITE_PAGES.find((id) => id === value) ?? now) : now,
        );
        setDashPage((now) =>
          scope === 'dash' ? (DASH_PAGES.find((id) => id === value) ?? now) : now,
        );
        setFilter((now) =>
          scope === 'filter' ? (FILTERS.find((id) => id === value) ?? now) : now,
        );
        return;
      }
      if (target.closest('.browser') !== null) {
        return;
      }
      setReplay((value) => value + 1);
      setSitePage('home');
      setDashPage('home');
      setFilter('all');
    };
    element?.addEventListener('click', again);
    return () => element?.removeEventListener('click', again);
  }, []);

  const on = (from: number) => (step >= from ? '' : undefined);

  return (
    <div
      ref={box}
      className={cx('chat console bc', step === 4 && 'is-working')}
      data-step={step}
      data-alive={alive ? '' : undefined}
    >
      <ConsoleHead labels={labels} project={PROJECT} branch={BRANCH} />
      <div className="console-body">
        <div className="bc-side">
          <div className="bc-chat">
            <p className="bc-msg bc-you" data-in={on(1)} dir="auto">
              {ask}
            </p>
            <div className="bc-msg bc-ai" data-in={on(2)}>
              <i className="ce-spark" aria-hidden="true">
                ✻
              </i>
              <p dir="auto">{reply}</p>
              <b className="bc-dots" data-dots={step === 2 ? '' : undefined}>
                <i />
                <i />
                <i />
              </b>
            </div>
            <p className="bc-msg bc-you bc-yes" data-in={on(3)} dir="auto">
              {yes}
            </p>
          </div>
          <div className="bc-work" data-in={on(4)}>
            <ConsoleChanges label={labels.changes} changes={BUILD_CHANGES[kind]} />
          </div>
        </div>
        <div className="bc-stage">
          <div className="console-show bc-shot" data-in={on(5)}>
            <BrowserFrame url={url} page>
              <div className={`sp is-${kind}`}>
                {kind !== 'dashboard' && (
                  <ShowpieceSite edited={kind === 'fullstack'} page={sitePage} />
                )}
                {kind !== 'website' && (
                  <ShowpieceDash editor={kind === 'fullstack'} page={dashPage} filter={filter} />
                )}
                {kind === 'fullstack' && <span className="sp-sync">⟷ {t('home.editLive')}</span>}
              </div>
            </BrowserFrame>
          </div>
          <span className="bc-build" aria-hidden="true">
            <i />
          </span>
        </div>
      </div>
      <ConsoleBox labels={labels} />
    </div>
  );
}
