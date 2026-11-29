import { useTranslation } from 'react-i18next';
import { KIT_BLOCKS } from '@/shared/components/console/kit-mark';
import { useAlive } from '../hooks/use-alive';
import { useCycle } from '../hooks/use-cycle';
import { FoundationPane } from './foundation-panes';
import { PartHead } from './part-head';

const PANES = [
  { name: 'home.pane1Name', text: 'home.pane1Text' },
  { name: 'home.pane2Name', text: 'home.pane2Text' },
  { name: 'home.pane3Name', text: 'home.pane3Text' },
  { name: 'home.pane4Name', text: 'home.pane4Text' },
] as const;

/**
 * "A foundation you can keep building on" (the live site's Foundation): four developer panes around the kit's mark.
 * One card is lit at a time with its line and its block of the mark (data-on on the hub, as the live hub.ts did):
 * it walks while the part is alive, and pointing at or focusing a card holds it.
 */
export function Foundation() {
  const { t } = useTranslation();
  const { ref, alive } = useAlive<HTMLDivElement>();
  const cards = useCycle(PANES.length, alive, 2600);

  return (
    <section id="foundation" className="foundation">
      <PartHead
        className="fd-head"
        mark={t('home.foundationMark')}
        part={2}
        n={3}
        title={t('home.foundationTitle')}
        lead={t('home.foundationLead')}
      />
      <div className="column fd-console">
        <div
          ref={ref}
          className="column fd-hub"
          data-alive={alive ? '' : undefined}
          data-on={alive || cards.holding ? String(cards.on) : undefined}
          onPointerLeave={cards.release}
        >
          {PANES.map(({ name, text }, index) => (
            <article
              key={name}
              className={`fd-card is-${String(index + 1)}`}
              data-n={index + 1}
              data-tilt=""
              onPointerEnter={() => cards.hold(index + 1)}
            >
              <span className="fd-line" aria-hidden="true" />
              <p className="fd-card-head">
                <b dir="ltr">{index + 1}</b>
                <strong>{t(name)}</strong>
                <span className="fd-live" aria-hidden="true">
                  <i />
                  <span className="is-run">{t('home.paneRunning')}</span>
                  <span className="is-done">{t('home.paneReady')}</span>
                </span>
              </p>
              <p className="fd-card-text">{t(text)}</p>
              <FoundationPane index={index} />
              {index === 3 && (
                <ul className="fd-mini">
                  <li>
                    <i aria-hidden="true">◆</i>
                    <code dir="ltr">npm audit</code>
                    <small>{t('home.paneAudit')}</small>
                  </li>
                  <li>
                    <i aria-hidden="true">◆</i>
                    <span>{t('home.paneWho')}</span>
                    <small>{t('home.paneWhoText')}</small>
                  </li>
                </ul>
              )}
            </article>
          ))}

          <div className="fd-core" aria-hidden="true">
            <div className="float-card is-next">
              <p className="fc-head">
                <i>+</i>
                {t('home.nextHead')}
              </p>
              <code dir="ltr">features/returns/</code>
              <ul>
                <li>
                  <span>{t('home.nextSame')}</span>
                  <b>✓</b>
                </li>
                <li>
                  <span>{t('home.nextChecks')}</span>
                  <b>✓</b>
                </li>
              </ul>
            </div>
            <svg className="fd-mark" viewBox="0 0 64 64">
              {KIT_BLOCKS.map((block, index) => (
                <rect
                  key={`${String(block.x)}-${String(block.y)}`}
                  className={`b${String(index + 1)}`}
                  x={block.x}
                  y={block.y}
                  width={block.w}
                  height={block.h}
                  rx="4"
                />
              ))}
            </svg>
            <p dir="ltr">
              npm run check <span>✓</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
