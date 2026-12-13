import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';
import { useDemoOrders, type DemoView } from '../hooks/use-demo-orders';
import { DemoList } from './demo-list';

const LINKS = [
  { view: 'orders', key: 'home.visualOrders', icon: '▤' },
  { view: 'customers', key: 'home.visualCustomers', icon: '◉' },
  { view: 'products', key: 'home.visualProducts', icon: '▦' },
  { view: 'settings', key: 'home.dashSettings', icon: '⚙' },
] as const satisfies readonly { view: DemoView; key: string; icon: string }[];
const BARS = 7;

export function GoodDash() {
  const { t, i18n } = useTranslation();
  const demo = useDemoOrders();
  const query = demo.query.trim().toLowerCase();
  const rows = demo.orders.filter((order) => t(order.who).toLowerCase().includes(query));
  const title = LINKS.find((link) => link.view === demo.view)?.key ?? 'home.visualOrders';

  return (
    <div className="dash" dir={i18n.dir()}>
      <div className="dash-side">
        <b className="dash-logo">
          <i className="dash-mark" />
          my-shop
        </b>
        {LINKS.map(({ view, key, icon }) => (
          <button
            key={view}
            type="button"
            className={cx(demo.view === view && 'is-on')}
            aria-pressed={demo.view === view}
            onClick={() => demo.open(view)}
          >
            <i aria-hidden="true">{icon}</i>
            {t(key)}
            {view === 'orders' && <em>{demo.orders.length + 20}</em>}
          </button>
        ))}
        <span className="dash-user">
          <i className="dash-avatar">{t('home.vsOwner').slice(0, 1)}</i>
          {t('home.vsOwner')}
        </span>
      </div>
      <div className="dash-main">
        <div className="dash-top" data-n="1">
          <mark className="vs-pin" aria-hidden="true">
            1
          </mark>
          <span className="dash-title">
            <strong>{t(title)}</strong>
            <small>{t('home.vsToday')}</small>
          </span>
          <input
            className="dash-search"
            type="search"
            value={demo.query}
            placeholder={`⌕ ${t('home.dashSearch')}`}
            aria-label={t('home.dashSearch')}
            onChange={(event) => demo.search(event.target.value)}
          />
          <button type="button" className="dash-button" onClick={demo.add}>
            + {t('home.vsNewOrder')}
          </button>
        </div>
        <div className="dash-stats" data-n="2">
          <mark className="vs-pin" aria-hidden="true">
            2
          </mark>
          <span>
            <b>{124 + demo.orders.length}</b>
            {t('home.vsStatAll')}
            <em className="is-up" dir="ltr">
              +12%
            </em>
          </span>
          <span>
            <b>{23 + demo.orders.filter((order) => order.waiting).length}</b>
            {t('home.vsStatWait')}
            <em dir="ltr">−3</em>
          </span>
          <span>
            <b>96%</b>
            {t('home.vsStatDone')}
            <em className="is-up" dir="ltr">
              +2%
            </em>
          </span>
        </div>
        <div className="dash-panels" data-n="3">
          <mark className="vs-pin" aria-hidden="true">
            3
          </mark>
          {demo.view === 'orders' ? (
            <div className="dash-table">
              <p className="dash-head">
                <span>{t('home.vsColOrder')}</span>
                <span>{t('home.vsColCustomer')}</span>
                <span>{t('home.vsColStatus')}</span>
              </p>
              {rows.slice(0, 4).map((order) => (
                <p key={order.id}>
                  <code dir="ltr">#{order.id}</code>
                  <span>
                    <i className="dash-avatar">{t(order.who).slice(0, 1)}</i>
                    {t(order.who)}
                  </span>
                  <button
                    type="button"
                    className={cx('dash-pill', order.waiting ? 'is-wait' : 'is-done')}
                    onClick={() => demo.toggle(order.id)}
                  >
                    {t(order.waiting ? 'home.statePreparing' : 'home.stateDelivered')}
                  </button>
                </p>
              ))}
            </div>
          ) : (
            <DemoList view={demo.view} />
          )}
          <div className="dash-chart">
            <small>{t('home.dashChartTitle')}</small>
            <span className="dash-bars">
              {Array.from({ length: BARS }, (_, index) => (
                <i key={index} />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
