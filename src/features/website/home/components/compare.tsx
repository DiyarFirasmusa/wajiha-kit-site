import { useTranslation } from 'react-i18next';
import { BrowserFrame } from '@/shared/components/console/browser-frame';
import { ConsoleWindow } from '@/shared/components/console/console-window';
import { KitMark } from '@/shared/components/console/kit-mark';
import { Container } from '@/shared/components/container';
import { BRANCH, COMPARE_CHANGES, PROJECT } from '../home-data';
import { useAlive } from '../hooks/use-alive';
import { useConsoleLabels } from '../hooks/use-console-labels';
import { useCycle } from '../hooks/use-cycle';
import { CheckRows } from './check-rows';
import { CompareDash } from './compare-dash';
import { FloatCard } from './float-card';
import { PartHead } from './part-head';

const ORDERS_URL = 'localhost:3000/orders';

/** "Why not just ask an AI?": the same request twice, Claude alone and with the kit, marked from a lane between them. */
export function Compare() {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const { ref, alive } = useAlive<HTMLElement>({ threshold: 0.2 });
  const marks = useCycle(3, alive, 2200);
  const none = t('home.aloneNone');

  return (
    <section
      ref={ref}
      id="why"
      className="home-part py-section"
      data-alive={alive ? '' : undefined}
    >
      <Container>
        <PartHead
          mark={t('home.compareMark')}
          part={1}
          n={2}
          title={t('home.compareTitle')}
          lead={t('home.compareLead')}
        />
        <div
          className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:gap-6"
          onPointerLeave={marks.release}
        >
          <figure className="home-flip relative flex flex-1 flex-col gap-3">
            <figcaption className="flex items-center gap-3">
              <span
                className="border-border text-amber grid size-8 place-items-center rounded-sm border"
                aria-hidden="true"
              >
                ✻
              </span>
              <span className="flex flex-col">
                <b className="text-text">{t('home.compareWithout')}</b>
                <small className="rounded-pill border-danger/60 text-danger w-fit border px-2 text-xs">
                  {t('home.compareAloneSub')}
                </small>
              </span>
              <em
                className="rounded-pill border-danger text-danger ms-auto grid size-7 place-items-center border text-sm not-italic"
                aria-hidden="true"
              >
                ✕
              </em>
            </figcaption>
            <FloatCard
              className="-inset-s-24 top-40"
              icon="✕"
              title={t('home.aloneHead')}
              tone="broken"
            >
              <CheckRows values={[none, none, none]} broken />
            </FloatCard>
            <ConsoleWindow
              className="flex-1"
              labels={labels}
              project={PROJECT}
              branch={BRANCH}
              ask={t('home.compareAsk')}
              changes={COMPARE_CHANGES.bad}
              failed
            >
              <BrowserFrame url={ORDERS_URL}>
                <CompareDash broken on={marks.on} onPick={marks.hold} />
              </BrowserFrame>
            </ConsoleWindow>
          </figure>

          <div className="flex items-center justify-center gap-3 lg:flex-col" aria-hidden="true">
            <b className="rounded-pill border-danger/60 text-danger inline-flex items-center gap-1.5 border px-3 py-1 text-xs">
              <span className="icon-directional">←</span>
              {t('home.compareMidBad')}
            </b>
            <span className="text-faint text-xs">{t('home.compareMidOr')}</span>
            <b className="rounded-pill border-accent text-accent inline-flex items-center gap-1.5 border px-3 py-1 text-xs">
              {t('home.compareMidGood')}
              <span className="icon-directional">→</span>
            </b>
          </div>

          <figure className="home-turn relative flex flex-1 flex-col gap-3">
            <figcaption className="flex items-center gap-3">
              <span
                className="border-border grid size-8 place-items-center rounded-sm border"
                aria-hidden="true"
              >
                <KitMark className="size-5" />
              </span>
              <span className="flex flex-col">
                <b className="text-text">{t('home.compareWith')}</b>
                <small className="rounded-pill border-accent text-accent w-fit border px-2 text-xs">
                  {t('home.compareWithSub')}
                </small>
              </span>
              <em
                className="rounded-pill border-accent text-accent ms-auto grid size-7 place-items-center border text-sm not-italic"
                aria-hidden="true"
              >
                ✓
              </em>
            </figcaption>
            <FloatCard className="-inset-e-24 top-52" icon="✓" title={t('home.kitHead')}>
              <CheckRows values={[t('home.noErrors'), '38/38', '✓']} />
            </FloatCard>
            <ConsoleWindow
              className="flex-1"
              labels={labels}
              project={PROJECT}
              branch={BRANCH}
              ask={t('home.compareAsk')}
              changes={COMPARE_CHANGES.good}
            >
              <BrowserFrame url={ORDERS_URL}>
                <CompareDash broken={false} on={marks.on} onPick={marks.hold} />
              </BrowserFrame>
            </ConsoleWindow>
          </figure>
        </div>
      </Container>
    </section>
  );
}
