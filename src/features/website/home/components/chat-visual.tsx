import { useTranslation } from 'react-i18next';
import { BUILD_FILES, LOCAL_URL, WEEK_BARS } from '../home-data';
import { MiniDashboard } from './mini-dashboard';

type ChatVisualProps =
  | { show: 'plan' | 'todo' | 'build' }
  | { show: 'ready'; title: string; text: string; label: string };

const card = 'rounded-md border border-border bg-surface-sunken p-3.5 text-sm';
const head = 'mb-3 flex items-center gap-2 font-semibold text-text';
const node =
  'home-pop rounded-sm border border-border bg-surface px-2.5 py-1 text-center text-xs text-text';

const PLAN_PAGES = ['home.visualOrders', 'home.visualCustomers', 'home.visualProducts'] as const;
const PLAN_CHIPS = [
  'home.visualChipLanguages',
  'home.visualChipThemes',
  'home.visualChipDevices',
] as const;
const TASKS = [
  'home.visualTask1',
  'home.visualTask2',
  'home.visualTask3',
  'home.visualTask4',
] as const;
const COUNTS = ['home.visualFiles', 'home.visualTests', 'home.visualErrors'] as const;

/** A card Claude draws inside the chat, like the visuals of the Claude app: the plan, the tasks, the build, the result. */
export function ChatVisual(props: ChatVisualProps) {
  const { t } = useTranslation();

  if (props.show === 'plan') {
    return (
      <div className={card}>
        <p className={head}>
          <span className="text-amber" aria-hidden="true">
            ✻
          </span>
          {t('home.visualPlan')}
          <span className="rounded-pill border-border text-faint ms-auto border px-2 text-xs font-normal">
            {t('home.visualDrawn')}
          </span>
        </p>
        <div className="flex flex-col items-center">
          <span className={`${node} border-accent`}>{t('home.visualSignIn')}</span>
          <svg
            className="h-6 w-full"
            viewBox="0 0 300 40"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="stroke-border fill-none"
              strokeWidth="2"
              d="M150 0 V14 M150 14 H50 V40 M150 14 V40 M150 14 H250 V40"
            />
          </svg>
          <span className="home-stagger grid w-full grid-cols-3 gap-2">
            {PLAN_PAGES.map((key) => (
              <span key={key} className={node}>
                {t(key)}
              </span>
            ))}
          </span>
        </div>
        <p className="home-stagger mt-3 flex flex-wrap gap-1.5">
          {PLAN_CHIPS.map((key) => (
            <span
              key={key}
              className="home-pop rounded-pill bg-accent-soft text-text px-2.5 py-0.5 text-xs"
            >
              {t(key)}
            </span>
          ))}
        </p>
      </div>
    );
  }

  if (props.show === 'todo') {
    return (
      <div className={card}>
        <p className={head}>
          <span className="text-amber" aria-hidden="true">
            ✻
          </span>
          {t('home.visualTodo')}
        </p>
        <ul className="home-stagger flex flex-col gap-1.5">
          {TASKS.map((key) => (
            <li key={key} className="home-pop text-muted flex items-center gap-2">
              <i className="border-accent size-3.5 rounded-xs border" aria-hidden="true" />
              {t(key)}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (props.show === 'build') {
    return (
      <div className={card}>
        <p className={head}>
          <span className="console-beat text-amber" aria-hidden="true">
            ✻
          </span>
          {t('home.visualBuild')}
        </p>
        <span
          className="rounded-pill bg-surface mb-3 block h-1.5 overflow-hidden"
          aria-hidden="true"
        >
          <i className="home-fill bg-accent block h-full" />
        </span>
        <ul className="home-stagger text-muted flex flex-col gap-1 font-mono text-xs" dir="ltr">
          {BUILD_FILES.map((file) => (
            <li key={file} className="home-pop flex gap-2">
              <span className="text-accent">✓</span>
              {file}
            </li>
          ))}
        </ul>
        <p className="mt-3 flex flex-wrap gap-1.5">
          {COUNTS.map((key) => (
            <span
              key={key}
              className="rounded-pill border-border text-text border px-2.5 py-0.5 text-xs"
            >
              {t(key)}
            </span>
          ))}
        </p>
      </div>
    );
  }

  if (props.show !== 'ready') {
    return null;
  }
  return (
    <div className={card}>
      <p className={head}>
        <span className="text-amber" aria-hidden="true">
          ✻
        </span>
        {props.title}
        <span
          className="bg-surface text-accent ms-auto rounded-sm px-2 font-mono text-xs font-normal"
          dir="ltr"
        >
          {LOCAL_URL}
        </span>
      </p>
      <MiniDashboard bars={WEEK_BARS} />
      <p className="text-muted mt-3 text-xs">
        <span className="text-accent">✓</span> {props.label} · <small>{props.text}</small>
      </p>
    </div>
  );
}
