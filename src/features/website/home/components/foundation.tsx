import { useTranslation } from 'react-i18next';
import { Container } from '@/shared/components/container';
import { cx } from '@/shared/utils/cx';
import { useAlive } from '../hooks/use-alive';
import { useCycle } from '../hooks/use-cycle';
import { FoundationPane } from './foundation-panes';
import { PartHead } from './part-head';

const CARDS = [
  { n: 1, name: 'home.pane1Name', text: 'home.pane1Text', place: 'lg:row-span-2' },
  { n: 2, name: 'home.pane2Name', text: 'home.pane2Text', place: '' },
  { n: 3, name: 'home.pane3Name', text: 'home.pane3Text', place: '' },
  { n: 4, name: 'home.pane4Name', text: 'home.pane4Text', place: 'lg:col-span-2' },
] as const;

/** "A foundation you can keep building on": four developer panes that keep working while on screen. */
export function Foundation() {
  const { t } = useTranslation();
  const { ref, alive } = useAlive<HTMLElement>();
  const cards = useCycle(CARDS.length, alive, 2600);

  return (
    <section
      ref={ref}
      id="foundation"
      className="home-part py-section"
      data-alive={alive ? '' : undefined}
    >
      <Container>
        <PartHead
          mark={t('home.foundationMark')}
          part={2}
          n={3}
          title={t('home.foundationTitle')}
          lead={t('home.foundationLead')}
        />
        <div
          className="home-rise grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          onPointerLeave={cards.release}
        >
          {CARDS.map(({ n, name, text, place }) => {
            const lit = cards.on === n;
            return (
              <article
                key={n}
                className={cx(
                  'flex min-w-0 flex-col rounded-lg border bg-surface p-5 transition-colors duration-300',
                  lit ? 'border-accent' : 'border-border',
                  place,
                )}
                onPointerEnter={() => cards.hold(n)}
              >
                <p className="flex items-center gap-3">
                  <b
                    className={cx(
                      'grid size-7 place-items-center rounded-sm font-mono text-sm transition-colors',
                      lit ? 'bg-accent text-bg' : 'bg-surface-sunken text-muted',
                    )}
                    dir="ltr"
                  >
                    {n}
                  </b>
                  <strong className="text-text font-semibold">{t(name)}</strong>
                  <span
                    className="rounded-pill border-border text-faint ms-auto inline-flex items-center gap-1.5 border px-2 py-0.5 text-xs"
                    aria-hidden="true"
                  >
                    <i
                      className={cx(
                        'size-1.5 rounded-pill',
                        lit ? 'console-beat bg-accent' : 'bg-faint',
                      )}
                    />
                    {lit ? t('home.paneRunning') : t('home.paneReady')}
                  </span>
                </p>
                <p className="text-muted mt-3 text-sm">{t(text)}</p>
                {n === 4 ? (
                  <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
                    <ul className="mt-4 flex flex-col gap-2 text-sm">
                      <li className="border-border flex flex-col rounded-sm border p-3">
                        <span className="text-text flex items-center gap-2">
                          <i className="text-amber text-xs not-italic" aria-hidden="true">
                            ◆
                          </i>
                          <code className="font-mono" dir="ltr">
                            npm audit
                          </code>
                        </span>
                        <small className="text-faint">{t('home.paneAudit')}</small>
                      </li>
                      <li className="border-border flex flex-col rounded-sm border p-3">
                        <span className="text-text flex items-center gap-2">
                          <i className="text-amber text-xs not-italic" aria-hidden="true">
                            ◆
                          </i>
                          {t('home.paneWho')}
                        </span>
                        <small className="text-faint">{t('home.paneWhoText')}</small>
                      </li>
                    </ul>
                    <FoundationPane n={4} />
                  </div>
                ) : (
                  <FoundationPane n={n} />
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
