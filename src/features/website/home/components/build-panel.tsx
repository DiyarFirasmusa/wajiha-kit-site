import { useTranslation } from 'react-i18next';
import { BrowserFrame } from '@/shared/components/console/browser-frame';
import { ConsoleWindow } from '@/shared/components/console/console-window';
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

/**
 * One kind of project (the live site's .show-panel): its words and four cards, its console with the shop it builds.
 * One card is lit at a time (data-on on the list, as the live hub.ts did): it walks while the part is alive, and
 * pointing at or focusing a card holds it.
 */
export function BuildPanel({ kind, hidden, alive }: BuildPanelProps) {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const words = WORDS[kind];
  const cards = useCycle(words.gets.length, alive && !hidden, 2600);

  return (
    <div
      className="show-panel"
      role="tabpanel"
      id={`kind-${kind}`}
      aria-labelledby={`tab-${kind}`}
      data-hidden={hidden ? '' : undefined}
      hidden={hidden}
    >
      <div className="show-words">
        <h3>{t(words.title)}</h3>
        <p>{t(words.text)}</p>
        <ul
          className="show-gets is-rich"
          data-on={alive || cards.holding ? String(cards.on) : undefined}
          onPointerLeave={cards.release}
        >
          {words.gets.map(([name, text], index) => (
            <li key={name} data-n={index + 1} onPointerEnter={() => cards.hold(index + 1)}>
              <i aria-hidden="true">{words.icons[index]}</i>
              <b>{t(name)}</b>
              <span>{t(text)}</span>
              <GetMini kind={kind} n={index} />
            </li>
          ))}
        </ul>
      </div>
      <div className="show-picture" aria-hidden="true">
        <ConsoleWindow
          labels={labels}
          project={PROJECT}
          branch={BRANCH}
          ask={t(words.say)}
          changes={BUILD_CHANGES[kind]}
        >
          <BrowserFrame url={words.url} page>
            <div className={`sp is-${kind}`}>
              {kind !== 'dashboard' && <ShowpieceSite edited={kind === 'fullstack'} />}
              {kind !== 'website' && <ShowpieceDash editor={kind === 'fullstack'} />}
              {kind === 'fullstack' && <span className="sp-sync">⟷ {t('home.editLive')}</span>}
            </div>
          </BrowserFrame>
        </ConsoleWindow>
      </div>
    </div>
  );
}
