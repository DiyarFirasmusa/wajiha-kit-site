import { useTranslation } from 'react-i18next';
import { BrowserFrame } from '@/shared/components/console/browser-frame';
import { ConsoleWindow } from '@/shared/components/console/console-window';
import { KitMark } from '@/shared/components/console/kit-mark';
import { BRANCH, COMPARE_CHANGES, PROJECT } from '../home-data';
import { useAlive } from '../hooks/use-alive';
import { useConsoleLabels } from '../hooks/use-console-labels';
import { useCycle } from '../hooks/use-cycle';
import { usePinStage } from '../hooks/use-pin-stage';
import { BrokenDash, GoodDash } from './compare-dash';
import { useCheckRows } from './hero-proof';
import { PartHead } from './part-head';
import { PinDots } from './pin-dots';

const ORDERS_URL = 'localhost:3000/orders';

/**
 * "Why not just ask an AI?" (the live site's Compare): the same request twice, Claude alone and with the kit. One
 * of three numbered places is marked on both pages at a time (data-on, as the live vs.ts did): it walks while the
 * part is alive, and pointing at a place holds it.
 */
export function Compare() {
  const { t, i18n } = useTranslation();
  const labels = useConsoleLabels();
  const { ref, alive } = useAlive<HTMLDivElement>({ threshold: 0.2 });
  const marks = useCycle(3, alive, 2200);
  const checks = useCheckRows();
  const pin = usePinStage(2);
  const on = alive || marks.holding ? String(marks.on) : undefined;
  // The arrows point at each side on screen, so they swap in right-to-left.
  const [toBad, toGood] = i18n.dir() === 'rtl' ? ['→', '←'] : ['←', '→'];
  const pick = (event: { target: EventTarget }): void => {
    const place = event.target instanceof Element ? event.target.closest('[data-n]') : null;
    const n = Number(place?.getAttribute('data-n'));
    if (n > 0) {
      marks.hold(n);
    }
  };

  return (
    <section
      id="why"
      className="compare-section pin"
      ref={pin.ref}
      data-n={'2'}
      data-pin={pin.pinned ? '' : undefined}
      data-step={String(pin.step)}
    >
      <div className="pin-stage">
        <PartHead
          mark={t('home.compareMark')}
          part={1}
          n={2}
          title={t('home.compareTitle')}
          lead={t('home.compareLead')}
        />
        <div ref={ref} className="column vs" data-alive={alive ? '' : undefined}>
          <div className="vs-mid" aria-hidden="true">
            <b className="is-bad">
              <i>{toBad}</i>
              {t('home.compareMidBad')}
            </b>
            <span>{t('home.compareMidOr')}</span>
            <b className="is-good">
              {t('home.compareMidGood')}
              <i>{toGood}</i>
            </b>
          </div>
          <div className="pin-grid">
            <figure
              className="vs-side is-bad"
              data-pin-i="0"
              data-on={on}
              onPointerOver={pick}
              onPointerLeave={marks.release}
            >
              <div className="float-card is-alone" aria-hidden="true">
                <p className="fc-head">
                  <i>✕</i>
                  {t('home.aloneHead')}
                </p>
                <ul>
                  {checks.map(({ name }) => (
                    <li key={name}>
                      <span>{name}</span>
                      <b className="is-none">{t('home.aloneNone')}</b>
                    </li>
                  ))}
                </ul>
              </div>
              <figcaption className="vs-label">
                <i className="ba-spark" aria-hidden="true">
                  ✻
                </i>
                <span>
                  <b>{t('home.compareWithout')}</b>
                  <small>{t('home.compareAloneSub')}</small>
                </span>
                <em className="vs-verdict">✕</em>
              </figcaption>
              <ConsoleWindow
                labels={labels}
                project={PROJECT}
                branch={BRANCH}
                ask={t('home.compareAsk')}
                changes={COMPARE_CHANGES.bad}
                failed
              >
                <BrowserFrame url={ORDERS_URL} className="vs-window">
                  <BrokenDash />
                </BrowserFrame>
              </ConsoleWindow>
            </figure>

            <figure
              className="vs-side is-good"
              data-pin-i="1"
              data-on={on}
              onPointerOver={pick}
              onPointerLeave={marks.release}
            >
              <div className="float-card is-kit" aria-hidden="true">
                <p className="fc-head">
                  <i>✓</i>
                  {t('home.kitHead')}
                </p>
                <ul>
                  {checks.map(({ name, value }) => (
                    <li key={name}>
                      <span>{name}</span>
                      <b dir="ltr">{value}</b>
                    </li>
                  ))}
                </ul>
              </div>
              <figcaption className="vs-label">
                <KitMark className="ba-mark" />
                <span>
                  <b>{t('home.compareWith')}</b>
                  <small>{t('home.compareWithSub')}</small>
                </span>
                <em className="vs-verdict">✓</em>
              </figcaption>
              <ConsoleWindow
                labels={labels}
                project={PROJECT}
                branch={BRANCH}
                ask={t('home.compareAsk')}
                changes={COMPARE_CHANGES.good}
              >
                <BrowserFrame url={ORDERS_URL} className="vs-window">
                  <GoodDash />
                </BrowserFrame>
              </ConsoleWindow>
            </figure>
          </div>
        </div>
        <PinDots count={2} />
      </div>
    </section>
  );
}
