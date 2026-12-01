import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAlive } from '../hooks/use-alive';
import { useTabs } from '../hooks/use-tabs';
import { BuildPanel } from './build-panel';
import { PartHead } from './part-head';

const DWELL_MS = 12000;

const KINDS = [
  { id: 'website', tab: 'home.kindWebsiteTab' },
  { id: 'dashboard', tab: 'home.kindDashboardTab' },
  { id: 'fullstack', tab: 'home.kindBothTab' },
] as const;

/** "What can you build?" (the live site's Builds): three tabs, each kind's words and cards beside its console. */
export function Builds() {
  const { t } = useTranslation();
  const { ref, alive, still } = useAlive<HTMLDivElement>({ rest: false });
  const tabs = useTabs(KINDS.length);
  const [paused, setPaused] = useState(false);
  const { selected, select } = tabs;

  useEffect(() => {
    if (!alive || paused) {
      return undefined;
    }
    const timer = window.setTimeout(() => select((selected + 1) % KINDS.length), DWELL_MS);
    return () => window.clearTimeout(timer);
  }, [alive, paused, selected, select]);

  return (
    <section
      id="builds"
      className="builds is-live"
      data-alive={alive ? '' : undefined}
      data-paused={paused ? '' : undefined}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <PartHead
        mark={t('home.buildsMark')}
        part={0}
        n={1}
        title={t('home.buildsTitle')}
        lead={t('home.buildsLead')}
        aside={
          <div className="show-tabs head-aside" role="tablist" aria-label={t('home.buildsTitle')}>
            {KINDS.map(({ id, tab }, index) => (
              <button
                key={id}
                ref={tabs.tabRef(index)}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-controls={`kind-${id}`}
                aria-selected={tabs.selected === index}
                tabIndex={tabs.selected === index ? 0 : -1}
                onClick={() => tabs.select(index)}
                onKeyDown={tabs.onKeyDown}
              >
                {t(tab)}
              </button>
            ))}
          </div>
        }
      />
      <div ref={ref} className="column show" data-alive={alive ? '' : undefined}>
        {KINDS.map(({ id }, index) => (
          <BuildPanel
            key={id}
            kind={id}
            hidden={tabs.selected !== index}
            alive={alive}
            still={still}
          />
        ))}
      </div>
    </section>
  );
}
