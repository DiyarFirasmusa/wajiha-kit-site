import type { KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { ConsoleHead } from '@/shared/components/console/console-head';
import { cx } from '@/shared/utils/cx';
import { BRANCH, PROJECT } from '../home-data';
import { useAlive } from '../hooks/use-alive';
import { useConsoleLabels } from '../hooks/use-console-labels';
import { usePinStage } from '../hooks/use-pin-stage';
import { useSpine } from '../hooks/use-spine';
import { PartHead } from './part-head';
import { PinDots } from './pin-dots';
import { StopPicture } from './stop-picture';

/** Steps 1, 2, 3 and 6 are yours (you send, answer, approve, decide); 4 and 5 are Claude's work. */
const STOPS = [
  { name: 'home.stop1', text: 'home.stop1Text', yours: true },
  { name: 'home.stop2', text: 'home.stop2Text', yours: true },
  { name: 'home.stop3', text: 'home.stop3Text', yours: true },
  { name: 'home.stop4', text: 'home.stop4Text', yours: false },
  { name: 'home.stop5', text: 'home.stop5Text', yours: false },
  { name: 'home.stop6', text: 'home.stop6Text', yours: true },
] as const;

/** Where an arrow key, Home or End takes the focus from a node: the step to go to, or undefined for any other key. */
function stepAfterKey(key: string, step: number): number | undefined {
  switch (key) {
    case 'ArrowDown':
    case 'ArrowRight':
    case 'ArrowLeft':
      return Math.min(STOPS.length - 1, step + 1);
    case 'ArrowUp':
      return Math.max(0, step - 1);
    case 'Home':
      return 0;
    case 'End':
      return STOPS.length - 1;
    default:
      return undefined;
  }
}

/**
 * "How it works": six steps on one thread. A line runs down the middle and fills as you scroll; its numbered nodes
 * light as it passes them (orange where the step is yours, turquoise where Claude works) and the console of the step
 * being read is alive. Consoles stand at their own size on the two sides of the thread, each beside its words. A
 * node (click or arrow keys) scrolls to its step. On a phone the thread moves to
 * the start edge and everything stacks on one side.
 */
export function Example() {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const { ref, alive } = useAlive<HTMLDivElement>();
  const { spine, lit, read, pairs, go } = useSpine(ref);
  const pin = usePinStage(STOPS.length);
  // Wide: two steps share a level and one node in the middle (1/2) stands for both. A phone: a node per step.
  const unit = (step: number) => (pairs ? Math.floor(step / 2) : step);
  const isReading = (step: number) => step === (pin.pinned ? pin.step : read);

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, step: number) => {
    const target = stepAfterKey(event.key, step);
    if (target === undefined) {
      return;
    }
    event.preventDefault();
    const nodes = event.currentTarget.closest('ol')?.querySelectorAll<HTMLElement>('.zz-node');
    nodes?.[target]?.focus({ preventScroll: true });
    go(target);
  };

  return (
    <section
      id="example"
      className="example pin"
      ref={pin.ref}
      data-n={String(STOPS.length)}
      data-pin={pin.pinned ? '' : undefined}
      data-step={String(pin.step)}
    >
      <div className="pin-stage">
        <PartHead
          mark={t('home.exampleMark')}
          part={2}
          n={4}
          title={t('home.exampleTitle')}
          lead={t('home.exampleLead')}
        />
        <div
          ref={ref}
          className="column zz"
          data-alive={alive ? '' : undefined}
          data-read={String(read)}
        >
          <div ref={spine} className="zz-spine" aria-hidden="true">
            <i className="zz-fill" />
          </div>
          <i className="zz-head" aria-hidden="true" />
          <ol className="zz-rows pin-grid">
            {STOPS.map(({ name, text, yours }, index) => (
              <li
                key={name}
                className={cx('zz-row', unit(index) < lit && 'is-lit', isReading(index) && 'is-on')}
                data-side={index % 2 === 0 ? 'a' : 'b'}
                data-n={index + 1}
                aria-current={isReading(index) ? 'step' : undefined}
              >
                {index % 2 === 0 && (
                  <button
                    type="button"
                    className="zz-node is-pair"
                    aria-label={`${String(index + 1)}/${String(index + 2)} ${t(name)}, ${t(STOPS[index + 1]?.name ?? name)}`}
                    onClick={() => go(index)}
                    onKeyDown={(event) => onKey(event, index)}
                  >
                    <span dir="ltr">
                      <i className={yours ? 'is-you' : 'is-ai'}>{index + 1}</i>/
                      <i className={STOPS[index + 1]?.yours ? 'is-you' : 'is-ai'}>{index + 2}</i>
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  className={cx('zz-node is-step', yours ? 'is-you' : 'is-ai')}
                  aria-label={`${String(index + 1)} ${t(name)}`}
                  onClick={() => go(index)}
                  onKeyDown={(event) => onKey(event, index)}
                >
                  <span dir="ltr">{index + 1}</span>
                </button>
                <div className="zz-item" data-pin-i={index}>
                  <div className="zz-words">
                    <p className="zz-wh">
                      <i className={cx('zz-dot', yours ? 'is-you' : 'is-ai')} aria-hidden="true" />
                      <strong>{t(name)}</strong>
                    </p>
                    <p className="zz-d">{t(text)}</p>
                  </div>
                  <div className="zz-cw">
                    <div
                      className={cx('path-picture pp', isReading(index) && 'is-on')}
                      aria-hidden="true"
                    >
                      <ConsoleHead labels={labels} project={PROJECT} branch={BRANCH} />
                      <StopPicture step={index} />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <PinDots count={STOPS.length} />
      </div>
    </section>
  );
}
