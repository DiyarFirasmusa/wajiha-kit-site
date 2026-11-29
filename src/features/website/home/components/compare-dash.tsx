import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

const ROWS = ['home.vsRowSara', 'home.vsRowAli', 'home.vsRowNoor', 'home.vsRowOmar'] as const;
const CHART_ERROR = 'TypeError: cannot read properties of undefined (reading "map")';
const BARS = 7;

/** The orders page Claude alone made (the live site's .dash.is-broken): wrong names, an error, NaN, a broken chart. */
export function BrokenDash() {
  const { t, i18n } = useTranslation();
  return (
    <div className="dash is-broken" dir={i18n.dir()}>
      <div className="dash-side">
        <b className="dash-logo">my-shop</b>
        <span>{t('home.visualOrders')}</span>
        <span>{t('home.visualCustomers')}</span>
        <span>{t('home.visualProducts')}</span>
        <span>settings_page</span>
      </div>
      <div className="dash-main">
        <p className="dash-error" data-n="1">
          <mark className="vs-pin">1</mark>✕ {t('home.vsError')}
        </p>
        <div className="dash-top">
          <span className="dash-title">
            <strong>{t('home.vsBroken')}</strong>
          </span>
          <span className="dash-button">{t('home.vsNewOrder')}</span>
        </div>
        <div className="dash-stats" data-n="2">
          <mark className="vs-pin">2</mark>
          <span>
            <b>NaN</b>
            {t('home.vsStatAll')}
          </span>
          <span>
            <b>undefined</b>
          </span>
          <span>
            <b>0%</b>
            {t('home.vsStatDone')}
          </span>
        </div>
        <div className="dash-panels" data-n="3">
          <mark className="vs-pin">3</mark>
          <div className="dash-table">
            <p className="dash-head" dir="ltr">
              <span>order_id</span>
              <span>customerName</span>
              <span>status_code</span>
            </p>
            {ROWS.map((row, index) => (
              <p key={row}>
                <span>{t(row)}</span>
                <i className="dash-pill">{index % 2 ? 'status' : '...'}</i>
              </p>
            ))}
          </div>
          <div className="dash-chart">
            <code dir="ltr">{CHART_ERROR}</code>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The same page with the kit (the live site's .dash): a real sidebar, numbers, a table and the week's chart. */
export function GoodDash() {
  const { t, i18n } = useTranslation();
  return (
    <div className="dash" dir={i18n.dir()}>
      <div className="dash-side">
        <b className="dash-logo">
          <i className="dash-mark" />
          my-shop
        </b>
        <span className="is-on">
          <i>▤</i>
          {t('home.visualOrders')}
          <em>24</em>
        </span>
        <span>
          <i>◉</i>
          {t('home.visualCustomers')}
        </span>
        <span>
          <i>▦</i>
          {t('home.visualProducts')}
        </span>
        <span>
          <i>⚙</i>
          {t('home.dashSettings')}
        </span>
        <span className="dash-user">
          <i className="dash-avatar">{t('home.vsOwner').slice(0, 1)}</i>
          {t('home.vsOwner')}
        </span>
      </div>
      <div className="dash-main">
        <div className="dash-top" data-n="1">
          <mark className="vs-pin">1</mark>
          <span className="dash-title">
            <strong>{t('home.visualOrders')}</strong>
            <small>{t('home.vsToday')}</small>
          </span>
          <span className="dash-search">⌕ {t('home.dashSearch')}</span>
          <span className="dash-button">+ {t('home.vsNewOrder')}</span>
        </div>
        <div className="dash-stats" data-n="2">
          <mark className="vs-pin">2</mark>
          <span>
            <b>128</b>
            {t('home.vsStatAll')}
            <em className="is-up" dir="ltr">
              +12%
            </em>
          </span>
          <span>
            <b>24</b>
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
          <mark className="vs-pin">3</mark>
          <div className="dash-table">
            <p className="dash-head">
              <span>{t('home.vsColOrder')}</span>
              <span>{t('home.vsColCustomer')}</span>
              <span>{t('home.vsColStatus')}</span>
            </p>
            {ROWS.map((row, index) => (
              <p key={row}>
                <code dir="ltr">#{1042 - index}</code>
                <span>
                  <i className="dash-avatar">{t(row).slice(0, 1)}</i>
                  {t(row)}
                </span>
                <i className={cx('dash-pill', index === 1 ? 'is-wait' : 'is-done')}>
                  {index === 1 ? t('home.statePreparing') : t('home.stateDelivered')}
                </i>
              </p>
            ))}
          </div>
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
