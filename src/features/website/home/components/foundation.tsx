import { useTranslation } from 'react-i18next';
import { useAlive } from '../hooks/use-alive';
import { useCycle } from '../hooks/use-cycle';
import { useFoundationLines } from '../hooks/use-foundation-lines';
import { usePinStage } from '../hooks/use-pin-stage';
import { FoundationPane } from './foundation-panes';
import { FoundationTree } from './foundation-tree';
import { PartHead } from './part-head';
import { PinDots } from './pin-dots';

const PANES = [
  { name: 'home.pane1Name', text: 'home.pane1Text' },
  { name: 'home.pane2Name', text: 'home.pane2Text' },
  { name: 'home.pane3Name', text: 'home.pane3Text' },
  { name: 'home.pane4Name', text: 'home.pane4Text' },
] as const;

/**
 * "A foundation you can keep building on": the project tree in the middle, four cards around it, each joined by a
 * dashed line to the row of the tree it is about (tools: package.json, structure: STRUCTURE.md, checks: the new
 * returns/ feature, security: .env). One card is lit at a time with its line and its row (data-on on the hub): it
 * walks while the part is alive, and pointing at or focusing a card holds it.
 */
export function Foundation() {
  const { t } = useTranslation();
  const { ref, alive } = useAlive<HTMLDivElement>();
  const cards = useCycle(PANES.length, alive, 2600);
  const { lines, size } = useFoundationLines(ref);
  const pin = usePinStage(PANES.length + 1);

  return (
    <section
      id="foundation"
      className="foundation pin"
      ref={pin.ref}
      data-n={String(PANES.length + 1)}
      data-pin={pin.pinned ? '' : undefined}
      data-step={String(pin.step)}
    >
      <div className="pin-stage">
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
            className="column fd-hub pin-grid"
            data-alive={alive ? '' : undefined}
            data-on={alive || cards.holding ? String(cards.on) : undefined}
            onPointerLeave={cards.release}
          >
            <svg
              className="ft-lines"
              aria-hidden="true"
              width={size.width}
              height={size.height}
              viewBox={`0 0 ${String(size.width)} ${String(size.height)}`}
            >
              {lines.map((line) => (
                <path key={line.n} data-n={line.n} d={line.d} />
              ))}
            </svg>
            {PANES.map(({ name, text }, index) => (
              <article
                key={name}
                className={`fd-card is-${String(index + 1)}`}
                data-n={index + 1}
                data-pin-i={index + 1}
                data-tilt=""
                onPointerEnter={() => cards.hold(index + 1)}
              >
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
            <FoundationTree />
          </div>
        </div>
        <PinDots count={PANES.length + 1} />
      </div>
    </section>
  );
}
