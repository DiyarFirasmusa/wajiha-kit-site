import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';
import { DashPage, type DashPageId, type OrderFilter } from './dash-page';

const SIDE = [
  { key: 'home.dashHome', page: 'home' },
  { key: 'home.visualOrders', page: 'orders' },
  { key: 'home.visualCustomers', page: 'customers' },
  { key: 'home.visualProducts', page: 'products' },
  { key: 'home.dashSettings', page: 'settings' },
] as const;
const KPIS = [
  { label: 'home.kpiOrdersToday', value: '128', trend: '+12%' },
  { label: 'home.kpiPreparing', value: '14', trend: '−3' },
  { label: 'home.kpiDelivered', value: '96%', trend: '+2%' },
  { label: 'home.kpiNewCustomers', value: '23', trend: '+5' },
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
  {
    id: '#1042',
    who: 'home.personSara',
    what: 'home.items3',
    state: 'home.stateDelivered',
    tone: 'is-ok',
  },
  {
    id: '#1041',
    who: 'home.personAli',
    what: 'home.items1',
    state: 'home.statePreparing',
    tone: 'is-wait',
  },
  {
    id: '#1040',
    who: 'home.personNoor',
    what: 'home.items5',
    state: 'home.stateDelivered',
    tone: 'is-ok',
  },
] as const;

/** The dashboard's main side: greeting, four numbers, the week's chart and the latest orders. */
function DashMain() {
  const { t } = useTranslation();
  return (
    <div className="sp-main">
      <div className="sp-top">
        <b>{t('home.dashHello')}</b>
        <span className="sp-search">⌕ {t('home.dashSearch')}</span>
        <i className="sp-avatar" />
      </div>
      <div className="sp-kpis">
        {KPIS.map(({ label, value, trend }) => (
          <span key={label}>
            <small>{t(label)}</small>
            <b dir="ltr">{value}</b>
            <em dir="ltr">{trend}</em>
          </span>
        ))}
      </div>
      <div className="sp-panels">
        <div className="sp-chart">
          <small>{t('home.dashChartTitle')}</small>
          <div className="sp-bars">
            {WEEK.map((day) => (
              <span key={day}>
                <i />
                <small>{t(day)}</small>
              </span>
            ))}
          </div>
        </div>
        <div className="sp-table">
          <small>{t('home.dashLatest')}</small>
          {ROWS.map(({ id, who, what, state, tone }) => (
            <span key={id} className="sp-row">
              <code dir="ltr">{id}</code>
              <span>{t(who)}</span>
              <span>{t(what)}</span>
              <b className={tone}>{t(state)}</b>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** "Both": the product editor whose change shows on the site above it. */
function DashEditor() {
  const { t } = useTranslation();
  return (
    <div className="sp-main sp-edit">
      <b className="sp-edit-title">{t('home.editTitle')}</b>
      <span className="sp-field">
        <small>{t('home.editName')}</small>
        <span className="sp-input">
          <span className="sp-old">{t('home.shopLavender')}</span>
          <span className="sp-new">{t('home.editNewName')}</span>
          <i className="sp-caret" />
        </span>
      </span>
      <span className="sp-field">
        <small>{t('home.editDescription')}</small>
        <span className="sp-area">
          <i />
          <i />
          <i />
        </span>
      </span>
      <span className="sp-field">
        <small>{t('home.editPhotos')}</small>
        <span className="sp-thumbs">
          <i />
          <i />
          <b>+</b>
        </span>
      </span>
      <span className="sp-switch">
        <i />
        {t('home.editInStock')}
      </span>
      <span className="sp-save">
        <span className="sp-save-idle">{t('home.editSave')}</span>
        <span className="sp-save-done">✓ {t('home.editSaved')}</span>
      </span>
    </div>
  );
}

/** The shop's dashboard (the live site's Showpiece, .sp-dash); in "Both" its main side is the product editor. */
interface ShowpieceDashProps {
  editor?: boolean;
  page?: DashPageId;
  filter?: OrderFilter;
}

export function ShowpieceDash({
  editor = false,
  page = 'home',
  filter = 'all',
}: ShowpieceDashProps) {
  const { t } = useTranslation();
  return (
    <div className="sp-dash">
      <div className="sp-side">
        <span className="sp-brand">
          <i />
        </span>
        {SIDE.map(({ key, page: to }, index) => (
          <span
            key={key}
            className={cx('sp-side-item', (editor ? index === 3 : page === to) && 'is-on')}
            data-go={editor ? undefined : `dash:${to}`}
          >
            {t(key)}
            {index === 1 && <b dir="ltr">14</b>}
          </span>
        ))}
      </div>
      {editor ? (
        <DashEditor />
      ) : page === 'home' ? (
        <DashMain />
      ) : (
        <DashPage page={page} filter={filter} />
      )}
    </div>
  );
}
