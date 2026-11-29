import { useTranslation } from 'react-i18next';
import { Container } from '@/shared/components/container';
import { cx } from '@/shared/utils/cx';
import { useAlive } from '../hooks/use-alive';
import { useTabs } from '../hooks/use-tabs';
import { BuildPanel } from './build-panel';
import { PartHead } from './part-head';

const KINDS = [
  { id: 'website', tab: 'home.kindWebsiteTab' },
  { id: 'dashboard', tab: 'home.kindDashboardTab' },
  { id: 'fullstack', tab: 'home.kindBothTab' },
] as const;

/** "What can you build?": three tabs (site, dashboard, both); the words and four cards beside a console. */
export function Builds() {
  const { t } = useTranslation();
  const { ref, alive } = useAlive<HTMLElement>();
  const tabs = useTabs(KINDS.length);

  return (
    <section
      ref={ref}
      id="builds"
      className="home-part py-section"
      data-alive={alive ? '' : undefined}
    >
      <Container>
        <PartHead
          mark={t('home.buildsMark')}
          part={0}
          n={1}
          title={t('home.buildsTitle')}
          lead={t('home.buildsLead')}
        />
        <div
          className="border-border bg-surface mb-8 inline-flex gap-1 rounded-md border p-1"
          role="tablist"
          aria-label={t('home.buildsTitle')}
        >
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
              className={cx(
                'min-h-11 rounded-sm px-5 text-sm font-semibold transition-colors',
                tabs.selected === index
                  ? 'bg-primary text-on-primary'
                  : 'text-muted hover:text-text',
              )}
              onClick={() => tabs.select(index)}
              onKeyDown={tabs.onKeyDown}
            >
              {t(tab)}
            </button>
          ))}
        </div>
        {KINDS.map(({ id }, index) => (
          <BuildPanel key={id} kind={id} hidden={tabs.selected !== index} alive={alive} />
        ))}
      </Container>
    </section>
  );
}
