import { useTranslation } from 'react-i18next';
import { ConsoleHead } from '@/shared/components/console/console-head';
import { Container } from '@/shared/components/container';
import { cx } from '@/shared/utils/cx';
import { BRANCH, PROJECT } from '../home-data';
import { useAlive } from '../hooks/use-alive';
import { useConsoleLabels } from '../hooks/use-console-labels';
import { useRoad } from '../hooks/use-road';
import { PartHead } from './part-head';
import { StopPicture } from './stop-picture';

// One road per page: a fixed id for its colour.
const GRADIENT = 'home-road-colour';

const STOPS = [
  { name: 'home.stop1', text: 'home.stop1Text', place: '' },
  { name: 'home.stop2', text: 'home.stop2Text', place: '' },
  { name: 'home.stop3', text: 'home.stop3Text', place: '' },
  // Claude's three steps run back along the second row, so one line can join all six.
  { name: 'home.stop4', text: 'home.stop4Text', place: 'lg:col-start-3 lg:row-start-2' },
  { name: 'home.stop5', text: 'home.stop5Text', place: 'lg:col-start-2 lg:row-start-2' },
  { name: 'home.stop6', text: 'home.stop6Text', place: 'lg:col-start-1 lg:row-start-2' },
] as const;

/** "How it works": six steps in two rows of consoles, joined by one line that draws with the scroll. */
export function Example() {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const { ref, alive } = useAlive<HTMLElement>();
  const road = useRoad();

  return (
    <section
      ref={ref}
      id="example"
      className="home-part py-section"
      data-alive={alive ? '' : undefined}
    >
      <Container>
        <PartHead
          mark={t('home.exampleMark')}
          part={2}
          n={4}
          title={t('home.exampleTitle')}
          lead={t('home.exampleLead')}
        />
        <ol
          ref={road.holder}
          data-road={road.road ? '' : undefined}
          className="home-road relative grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-20"
        >
          {road.road && (
            <li
              className="pointer-events-none absolute inset-0"
              role="presentation"
              aria-hidden="true"
            >
              <svg
                className="overflow-visible"
                width={road.road.width}
                height={road.road.height}
                viewBox={`0 0 ${String(road.road.width)} ${String(road.road.height)}`}
              >
                <defs>
                  <linearGradient
                    id={GRADIENT}
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1={road.road.from}
                    x2="0"
                    y2={road.road.to}
                  >
                    <stop offset="0" className="home-road-you" />
                    <stop offset="1" className="home-road-claude" />
                  </linearGradient>
                </defs>
                <path className="home-road-base" d={road.road.d} pathLength={1} />
                <path
                  ref={road.ink}
                  className="home-road-ink"
                  d={road.road.d}
                  pathLength={1}
                  stroke={`url(#${GRADIENT})`}
                />
                <circle
                  className="home-road-start"
                  cx={road.road.begin.x}
                  cy={road.road.begin.y}
                  r="5"
                />
                {road.road.heads.map((head, index) => (
                  <path
                    key={`${String(head.x)}-${String(head.y)}`}
                    ref={road.headRef(index)}
                    className={cx('home-road-head', head.yours && 'is-yours')}
                    d="M-6 -7 Q4 0 -6 7"
                    transform={`translate(${String(head.x)} ${String(head.y)}) rotate(${String(head.turn)})`}
                  />
                ))}
              </svg>
            </li>
          )}
          {STOPS.map(({ name, text, place }, index) => (
            <li key={name} className={cx('relative z-10 flex flex-col', place)}>
              <div
                ref={road.windowRef(index)}
                className="border-border bg-surface shadow-card flex h-56 flex-col overflow-hidden rounded-lg border"
                aria-hidden="true"
              >
                <ConsoleHead labels={labels} project={PROJECT} branch={BRANCH} />
                <div className="flex flex-1 flex-col gap-2.5 p-4">
                  <StopPicture step={index} />
                </div>
              </div>
              <div className="mt-6 flex flex-col items-center text-center">
                <span
                  ref={road.dotRef(index)}
                  className={cx(
                    'home-road-dot grid size-8 place-items-center rounded-sm border font-mono text-sm font-bold',
                    index < 3 ? 'is-yours' : 'is-claude',
                  )}
                  dir="ltr"
                >
                  {index + 1}
                </span>
                <div
                  ref={index === 2 ? road.words : undefined}
                  className="mt-3 flex max-w-xs flex-col items-center"
                >
                  <strong className="text-text text-lg font-semibold">{t(name)}</strong>
                  <p className="text-muted mt-1 text-sm">{t(text)}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
