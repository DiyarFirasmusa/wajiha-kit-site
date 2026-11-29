import { useTranslation } from 'react-i18next';
import { BUILD_FILES, LOCAL_URL } from '../home-data';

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
const KPIS = [
  { label: 'home.kpiOrdersToday', value: '128', trend: '+12%' },
  { label: 'home.kpiPreparing', value: '14', trend: '−3' },
  { label: 'home.kpiDelivered', value: '96%', trend: '+2%' },
] as const;
const WEEK = [
  'home.daySat',
  'home.daySun',
  'home.dayMon',
  'home.dayTue',
  'home.dayWed',
  'home.dayThu',
  'home.dayFri',
] as const;
const ROWS = [
  { who: 'home.personSara', what: 'home.items3', state: 'home.stateDelivered', tone: 'is-ok' },
  { who: 'home.personAli', what: 'home.items1', state: 'home.statePreparing', tone: 'is-wait' },
  { who: 'home.personNoor', what: 'home.items5', state: 'home.stateDelivered', tone: 'is-ok' },
] as const;

/** A card Claude draws inside the chat (the live site's ce-visual): the plan, the tasks, the build. */
export function ChatVisual({
  show,
  className,
}: {
  show: 'plan' | 'todo' | 'build';
  className: string;
}) {
  const { t } = useTranslation();
  if (show === 'plan') {
    return (
      <div className={`ce ce-visual is-plan ${className}`} data-ev="visual">
        <p className="cv-head">
          <i aria-hidden="true">✻</i> {t('home.visualPlan')} <span>{t('home.visualDrawn')}</span>
        </p>
        <div className="cv-map" aria-hidden="true">
          <span className="cv-node is-root">{t('home.visualSignIn')}</span>
          <svg className="cv-links" viewBox="0 0 300 40" preserveAspectRatio="none">
            <path d="M150 0 V14 M150 14 H50 V40 M150 14 V40 M150 14 H250 V40" />
          </svg>
          <span className="cv-row">
            {PLAN_PAGES.map((key) => (
              <span key={key} className="cv-node">
                {t(key)}
              </span>
            ))}
          </span>
        </div>
        <p className="cv-chips">
          {PLAN_CHIPS.map((key) => (
            <span key={key}>{t(key)}</span>
          ))}
        </p>
      </div>
    );
  }
  if (show === 'todo') {
    return (
      <div className={`ce ce-visual is-todo ${className}`} data-ev="visual">
        <p className="cv-head">
          <i aria-hidden="true">✻</i> {t('home.visualTodo')} <b className="cv-count" dir="ltr" />
        </p>
        <ul className="cv-tasks">
          {TASKS.map((key) => (
            <li key={key}>
              <i aria-hidden="true" />
              {t(key)}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div className={`ce ce-visual is-build ${className}`} data-ev="visual">
      <p className="cv-head">
        <i className="is-busy" aria-hidden="true">
          ✻
        </i>{' '}
        {t('home.visualBuild')} <b className="cv-percent" dir="ltr" />
      </p>
      <span className="cv-bar" aria-hidden="true">
        <i />
      </span>
      <ul className="cv-files" dir="ltr">
        {BUILD_FILES.map((file) => (
          <li key={file}>
            <i aria-hidden="true">✓</i>
            {file}
          </li>
        ))}
      </ul>
      <p className="cv-counts">
        {COUNTS.map((key) => (
          <span key={key}>{t(key)}</span>
        ))}
      </p>
    </div>
  );
}

/** The last card of the run: the finished dashboard and the check report (the live site's ce-ready). */
export function ChatReady({
  title,
  text,
  className,
}: {
  title: string;
  text: string;
  className: string;
}) {
  const { t } = useTranslation();
  return (
    <div className={`ce ce-ready is-rich ${className}`} data-ev="ready">
      <p className="cv-head">
        <i aria-hidden="true">✻</i> {title}{' '}
        <span className="ce-open" dir="ltr">
          {LOCAL_URL}
        </span>
      </p>
      <div className="cv-dash" aria-hidden="true">
        <div className="cv-kpis">
          {KPIS.map(({ label, value, trend }) => (
            <span key={label}>
              <small>{t(label)}</small>
              <b dir="ltr">{value}</b>
              <em dir="ltr">{trend}</em>
            </span>
          ))}
        </div>
        <div className="cv-chart">
          {WEEK.map((day) => (
            <span key={day}>
              <i />
              <small>{t(day)}</small>
            </span>
          ))}
        </div>
        <ul className="cv-table">
          {ROWS.map(({ who, what, state, tone }) => (
            <li key={who}>
              <span>{t(who)}</span>
              <span>{t(what)}</span>
              <b className={tone}>{t(state)}</b>
            </li>
          ))}
        </ul>
      </div>
      <p className="cv-report">
        <i aria-hidden="true">✓</i> {t('home.visualReport')} · <small>{text}</small>
      </p>
    </div>
  );
}
