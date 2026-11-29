import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

const KPIS = [
  { label: 'home.kpiOrdersToday', value: '128', trend: '+12%' },
  { label: 'home.kpiPreparing', value: '14', trend: '−3' },
  { label: 'home.kpiDelivered', value: '96%', trend: '+2%' },
] as const;

const DAYS = [
  'home.daySat',
  'home.daySun',
  'home.dayMon',
  'home.dayTue',
  'home.dayWed',
  'home.dayThu',
  'home.dayFri',
] as const;

const ROWS = [
  { who: 'home.personSara', what: 'home.items3', state: 'home.stateDelivered', done: true },
  { who: 'home.personAli', what: 'home.items1', state: 'home.statePreparing', done: false },
  { who: 'home.personNoor', what: 'home.items5', state: 'home.stateDelivered', done: true },
] as const;

interface MiniDashboardProps {
  /** One height class per day of the week. */
  bars: readonly string[];
}

/** The shop dashboard the opening run ends with: three numbers, a week of orders and the latest orders. */
export function MiniDashboard({ bars }: MiniDashboardProps) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-3" aria-hidden="true">
      <div className="home-stagger grid grid-cols-3 gap-2">
        {KPIS.map(({ label, value, trend }) => (
          <span
            key={label}
            className="home-pop border-border bg-surface flex flex-col rounded-sm border p-2"
          >
            <small className="text-faint truncate text-xs">{t(label)}</small>
            <b className="text-text text-lg leading-tight" dir="ltr">
              {value}
            </b>
            <em className="text-accent text-xs not-italic" dir="ltr">
              {trend}
            </em>
          </span>
        ))}
      </div>
      <div className="home-stagger border-border bg-surface flex h-20 items-end gap-1.5 rounded-sm border p-2">
        {bars.map((height, index) => (
          <span
            key={DAYS[index] ?? height}
            className="flex h-full flex-1 flex-col items-center justify-end gap-1"
          >
            <i className={cx('home-grow block w-full rounded-t-xs bg-accent', height)} />
            <small className="text-faint max-w-full truncate text-xs leading-none">
              {t(DAYS[index] ?? 'home.daySat')}
            </small>
          </span>
        ))}
      </div>
      <ul className="home-stagger flex flex-col gap-1">
        {ROWS.map(({ who, what, state, done }) => (
          <li key={who} className="home-pop flex items-center gap-2 text-xs">
            <span className="text-text flex-1">{t(who)}</span>
            <span className="text-muted flex-1">{t(what)}</span>
            <b
              className={cx(
                'rounded-pill px-2 py-0.5 font-medium',
                done ? 'bg-accent-soft text-text' : 'border border-border text-amber',
              )}
            >
              {t(state)}
            </b>
          </li>
        ))}
      </ul>
    </div>
  );
}
