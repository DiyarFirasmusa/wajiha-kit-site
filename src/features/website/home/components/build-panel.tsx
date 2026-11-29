import { useTranslation } from 'react-i18next';
import { BrowserFrame } from '@/shared/components/console/browser-frame';
import { ConsoleWindow } from '@/shared/components/console/console-window';
import { cx } from '@/shared/utils/cx';
import { BRANCH, BUILD_CHANGES, PROJECT } from '../home-data';
import { useConsoleLabels } from '../hooks/use-console-labels';
import { useCycle } from '../hooks/use-cycle';
import { GetMini, type KindId } from './get-mini';
import { ShowpieceDash } from './showpiece-dash';
import { ShowpieceSite } from './showpiece-site';

const WORDS = {
  website: {
    title: 'home.kindWebsiteTitle',
    text: 'home.kindWebsiteText',
    say: 'home.kindWebsiteSay',
    url: 'my-shop.com',
    icons: ['◔', '⌕', '⤴', 'ع'],
    gets: [
      ['home.kindWebsiteGet1', 'home.kindWebsiteGet1Text'],
      ['home.kindWebsiteGet2', 'home.kindWebsiteGet2Text'],
      ['home.kindWebsiteGet3', 'home.kindWebsiteGet3Text'],
      ['home.kindWebsiteGet4', 'home.kindWebsiteGet4Text'],
    ],
  },
  dashboard: {
    title: 'home.kindDashboardTitle',
    text: 'home.kindDashboardText',
    say: 'home.kindDashboardSay',
    url: 'admin.my-shop.com',
    icons: ['☰', '✓', '⚿', '▥'],
    gets: [
      ['home.kindDashboardGet1', 'home.kindDashboardGet1Text'],
      ['home.kindDashboardGet2', 'home.kindDashboardGet2Text'],
      ['home.kindDashboardGet3', 'home.kindDashboardGet3Text'],
      ['home.kindDashboardGet4', 'home.kindDashboardGet4Text'],
    ],
  },
  fullstack: {
    title: 'home.kindBothTitle',
    text: 'home.kindBothText',
    say: 'home.kindBothSay',
    url: 'my-shop.com/admin',
    icons: ['⧉', '▣', '⇄', '◐'],
    gets: [
      ['home.kindBothGet1', 'home.kindBothGet1Text'],
      ['home.kindBothGet2', 'home.kindBothGet2Text'],
      ['home.kindBothGet3', 'home.kindBothGet3Text'],
      ['home.kindBothGet4', 'home.kindBothGet4Text'],
    ],
  },
} as const;

interface BuildPanelProps {
  kind: KindId;
  hidden: boolean;
  alive: boolean;
}

/** One kind of project: its words and four cards on the reading side, its console on the other, ending level. */
export function BuildPanel({ kind, hidden, alive }: BuildPanelProps) {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const words = WORDS[kind];
  const cards = useCycle(words.gets.length, alive && !hidden, 2600);

  return (
    <div
      id={`kind-${kind}`}
      role="tabpanel"
      aria-labelledby={`tab-${kind}`}
      tabIndex={0}
      hidden={hidden}
      className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2"
    >
      <div className="flex flex-col">
        <h3 className="text-text text-2xl font-bold">{t(words.title)}</h3>
        <p className="text-muted mt-3">{t(words.text)}</p>
        <ul className="mt-6 grid flex-1 gap-3 sm:grid-cols-2" onPointerLeave={cards.release}>
          {words.gets.map(([name, text], index) => (
            <li
              key={name}
              className={cx(
                'flex flex-col rounded-md border bg-surface p-4 transition-colors duration-300',
                cards.on === index + 1 ? 'border-accent' : 'border-border',
              )}
              onPointerEnter={() => cards.hold(index + 1)}
            >
              <span className="flex items-start gap-3">
                <i
                  className={cx(
                    'grid size-7 shrink-0 place-items-center rounded-sm text-sm not-italic transition-colors',
                    cards.on === index + 1 ? 'bg-accent text-bg' : 'bg-surface-sunken text-accent',
                  )}
                  aria-hidden="true"
                >
                  {words.icons[index]}
                </i>
                <span className="flex flex-col">
                  <b className="text-text text-sm font-semibold">{t(name)}</b>
                  <span className="text-muted text-sm">{t(text)}</span>
                </span>
              </span>
              <GetMini kind={kind} n={index} />
            </li>
          ))}
        </ul>
      </div>
      <ConsoleWindow
        className="home-zoom"
        labels={labels}
        project={PROJECT}
        branch={BRANCH}
        ask={t(words.say)}
        changes={BUILD_CHANGES[kind]}
      >
        <BrowserFrame url={words.url}>
          {kind !== 'dashboard' && <ShowpieceSite edited={kind === 'fullstack'} />}
          {kind !== 'website' && (
            <div className={cx(kind === 'fullstack' && 'border-t border-border')}>
              <ShowpieceDash editor={kind === 'fullstack'} />
            </div>
          )}
          {kind === 'fullstack' && (
            <p className="border-border text-accent border-t px-3 py-2 text-center text-xs">
              ⟷ {t('home.editLive')}
            </p>
          )}
        </BrowserFrame>
      </ConsoleWindow>
    </div>
  );
}
