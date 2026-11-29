import { useTranslation } from 'react-i18next';
import { ConsoleHead } from '@/shared/components/console/console-head';
import { cx } from '@/shared/utils/cx';
import { BRANCH, PROJECT } from '../home-data';
import { useAlive } from '../hooks/use-alive';
import { useConsoleLabels } from '../hooks/use-console-labels';
import { useRoad } from '../hooks/use-road';
import { PartHead } from './part-head';
import { StopPicture } from './stop-picture';

// One road per page: a fixed id for its colour.
const GRADIENT = 'road-ink';

const STOPS = [
  { name: 'home.stop1', text: 'home.stop1Text' },
  { name: 'home.stop2', text: 'home.stop2Text' },
  { name: 'home.stop3', text: 'home.stop3Text' },
  { name: 'home.stop4', text: 'home.stop4Text' },
  { name: 'home.stop5', text: 'home.stop5Text' },
  { name: 'home.stop6', text: 'home.stop6Text' },
] as const;

/**
 * "How it works" (the live site's Example): six steps in two rows of Wajiha consoles, joined by one line that draws
 * with the scroll (useRoad, the live road.ts), with an arrow walking it once it is whole.
 */
export function Example() {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const { ref, alive } = useAlive<HTMLOListElement>();
  const road = useRoad(ref);
  const path = road.road?.d;
  // The walker follows the line: offset-path goes through CSSOM (the CSP refuses style attributes).
  const walker = (element: SVGPathElement | null): void => {
    if (element && path) {
      element.style.setProperty('offset-path', `path('${path}')`);
    }
  };

  return (
    <section id="example" className="example">
      <PartHead
        mark={t('home.exampleMark')}
        part={2}
        n={4}
        title={t('home.exampleTitle')}
        lead={t('home.exampleLead')}
      />
      <ol ref={ref} className="column path" data-alive={alive ? '' : undefined}>
        <li className="path-track" role="presentation" aria-hidden="true">
          <i />
        </li>
        <li className="path-wave" role="presentation" aria-hidden="true">
          {road.road && (
            <svg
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
                  <stop offset="0" className="road-you" />
                  <stop offset="1" className="road-claude" />
                </linearGradient>
              </defs>
              <path className="road-base is-one" d={road.road.d} pathLength={1} />
              <path ref={road.ink} className="road-ink is-one" d={road.road.d} pathLength={1} />
              <circle className="road-start" cx={road.road.begin.x} cy={road.road.begin.y} r="5" />
              {road.road.heads.map((head, index) => (
                <path
                  key={`${String(head.x)}-${String(head.y)}`}
                  ref={road.headRef(index)}
                  className={cx('road-head', head.yours && 'is-you')}
                  d="M-6 -7 Q4 0 -6 7"
                  transform={`translate(${String(head.x)} ${String(head.y)}) rotate(${String(head.turn)})`}
                />
              ))}
              <path ref={walker} className="road-walker" d="M-7 -8 L7 0 L-7 8 L-3 0 Z" />
            </svg>
          )}
        </li>
        {STOPS.map(({ name, text }, index) => (
          <li
            key={name}
            className={cx('path-stop', index === 0 && 'is-current')}
            aria-current={index === 0 ? 'step' : undefined}
          >
            <div ref={road.windowRef(index)} className="path-picture pp" aria-hidden="true">
              <ConsoleHead labels={labels} project={PROJECT} branch={BRANCH} />
              <StopPicture step={index} />
            </div>
            <div ref={index === 2 ? road.words : undefined} className="path-label">
              <span ref={road.dotRef(index)} className="path-dot" dir="ltr">
                {index + 1}
              </span>
              <strong>{t(name)}</strong>
              <p>{t(text)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
