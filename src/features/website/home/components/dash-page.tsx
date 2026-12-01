import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

export type DashPageId = 'home' | 'orders' | 'customers' | 'products' | 'settings';
export type OrderFilter = 'all' | 'wait' | 'ok';

const ORDERS = [
  { id: '#1042', who: 'home.personSara', what: 'home.items3', state: 'ok', total: '15,000' },
  { id: '#1041', who: 'home.personAli', what: 'home.items1', state: 'wait', total: '5,000' },
  { id: '#1040', who: 'home.personNoor', what: 'home.items5', state: 'ok', total: '27,500' },
  { id: '#1039', who: 'home.personHassan', what: 'home.items3', state: 'wait', total: '16,500' },
  { id: '#1038', who: 'home.personSara', what: 'home.items1', state: 'ok', total: '7,000' },
  { id: '#1037', who: 'home.personAli', what: 'home.items5', state: 'ok', total: '22,000' },
] as const;
const FILTERS = [
  { id: 'all', label: 'home.filterAll' },
  { id: 'wait', label: 'home.statePreparing' },
  { id: 'ok', label: 'home.stateDelivered' },
] as const;
const PEOPLE = [
  { who: 'home.personSara', n: 9 },
  { who: 'home.personAli', n: 6 },
  { who: 'home.personNoor', n: 4 },
  { who: 'home.personHassan', n: 2 },
] as const;
const STOCK = [
  { name: 'home.shopLavender', level: 82 },
  { name: 'home.shopHoney', level: 54 },
  { name: 'home.shopCharcoal', level: 23 },
  { name: 'home.shopOlive', level: 67 },
] as const;
const SWITCHES = [
  { label: 'home.settingsArabic', on: true },
  { label: 'home.settingsDark', on: true },
  { label: 'home.settingsAlerts', on: false },
] as const;

interface DashPageProps {
  page: Exclude<DashPageId, 'home'>;
  filter: OrderFilter;
}

export function DashPage({ page, filter }: DashPageProps) {
  const { t } = useTranslation();

  if (page === 'orders') {
    const rows = ORDERS.filter((row) => filter === 'all' || row.state === filter);
    return (
      <div className="sp-main pg pg-orders" key="orders">
        <b className="pg-title">{t('home.visualOrders')}</b>
        <div className="pg-filters">
          {FILTERS.map(({ id, label }) => (
            <span
              key={id}
              className={cx('pg-filter', filter === id && 'is-on')}
              data-go={`filter:${id}`}
            >
              {t(label)}
            </span>
          ))}
        </div>
        <div className="sp-table pg-table" key={filter}>
          {rows.map(({ id, who, what, state, total }) => (
            <span key={id} className="sp-row pg-row">
              <code dir="ltr">{id}</code>
              <span>{t(who)}</span>
              <span>{t(what)}</span>
              <b className={state === 'ok' ? 'is-ok' : 'is-wait'}>
                {t(state === 'ok' ? 'home.stateDelivered' : 'home.statePreparing')}
              </b>
              <small dir="ltr">
                {total} {t('home.shopCurrency')}
              </small>
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (page === 'customers') {
    return (
      <div className="sp-main pg pg-customers" key="customers">
        <b className="pg-title">{t('home.visualCustomers')}</b>
        <div className="pg-people">
          {PEOPLE.map(({ who, n }) => (
            <span key={who} className="pg-person">
              <i className="sp-avatar" />
              <b>{t(who)}</b>
              <small>
                <span dir="ltr">{n}</span> {t('home.customerOrders')}
              </small>
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (page === 'products') {
    return (
      <div className="sp-main pg pg-products" key="products">
        <b className="pg-title">{t('home.visualProducts')}</b>
        <div className="pg-stock">
          {STOCK.map(({ name, level }, index) => (
            <span key={name} className={cx('pg-item', `pg-good-${String(index + 1)}`)}>
              <i className="sp-photo" />
              <b>{t(name)}</b>
              <small>{t('home.stockLeft')}</small>
              <em dir="ltr">
                <i className={`pg-bar-${String(level)}`} />
              </em>
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="sp-main pg pg-settings" key="settings">
      <b className="pg-title">{t('home.dashSettings')}</b>
      <div className="pg-switches">
        {SWITCHES.map(({ label, on }) => (
          <span key={label} className="pg-switch">
            {t(label)}
            <i className={cx(on && 'is-on')} />
          </span>
        ))}
      </div>
    </div>
  );
}
