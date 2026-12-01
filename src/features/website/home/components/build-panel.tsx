import { useTranslation } from 'react-i18next';
import { BuildConsole } from './build-console';

export type KindId = 'website' | 'dashboard' | 'fullstack';

const WORDS = {
  website: {
    say: 'home.kindWebsiteSay',
    reply: 'home.kindWebsiteReply',
    yes: 'home.kindWebsiteYes',
    url: 'my-shop.com',
  },
  dashboard: {
    say: 'home.kindDashboardSay',
    reply: 'home.kindDashboardReply',
    yes: 'home.kindDashboardYes',
    url: 'admin.my-shop.com',
  },
  fullstack: {
    say: 'home.kindBothSay',
    reply: 'home.kindBothReply',
    yes: 'home.kindBothYes',
    url: 'my-shop.com/admin',
  },
} as const;

interface BuildPanelProps {
  kind: KindId;
  hidden: boolean;
  alive: boolean;
  still: boolean;
}

/**
 * One kind of project (the live site's .show-panel): its console playing the conversation that builds
 * it. The panel behind the selected tab is the only one that plays.
 */
export function BuildPanel({ kind, hidden, alive, still }: BuildPanelProps) {
  const { t } = useTranslation();
  const words = WORDS[kind];

  return (
    <div
      className="show-panel"
      role="tabpanel"
      id={`kind-${kind}`}
      aria-labelledby={`tab-${kind}`}
      data-hidden={hidden ? '' : undefined}
      hidden={hidden}
    >
      <div className="show-picture" aria-hidden="true">
        <BuildConsole
          kind={kind}
          url={words.url}
          ask={t(words.say)}
          reply={t(words.reply)}
          yes={t(words.yes)}
          active={!hidden}
          alive={alive}
          still={still}
        />
      </div>
    </div>
  );
}
