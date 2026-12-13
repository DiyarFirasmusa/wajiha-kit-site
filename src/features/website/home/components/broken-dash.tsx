import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const ROWS = ['home.vsRowSara', 'home.vsRowAli', 'home.vsRowNoor', 'home.vsRowOmar'] as const;
const CHART_ERROR = 'TypeError: cannot read properties of undefined (reading "map")';
const LINKS = [
  { key: 'home.visualOrders', fault: '404 · /order' },
  { key: 'home.visualCustomers', fault: 'TypeError: customers.map is not a function' },
  { key: 'home.visualProducts', fault: '500 · /api/undefined' },
] as const;
const NEW_ORDER_FAULT = "TypeError: cannot read properties of undefined (reading 'id')";

export function BrokenDash() {
  const { t, i18n } = useTranslation();
  const [fault, setFault] = useState({ text: '', count: 0 });
  const fail = (text: string): void => setFault((now) => ({ text, count: now.count + 1 }));

  return (
    <div className="dash is-broken" dir={i18n.dir()}>
      <div className="dash-side">
        <b className="dash-logo">my-shop</b>
        {LINKS.map(({ key, fault: text }) => (
          <button key={key} type="button" onClick={() => fail(text)}>
            {t(key)}
          </button>
        ))}
        <button type="button" dir="ltr" onClick={() => fail('404 · /settings_page')}>
          settings_page
        </button>
      </div>
      <div className="dash-main">
        <p className="dash-error" data-n="1">
          <mark className="vs-pin" aria-hidden="true">
            1
          </mark>
          ✕ {t('home.vsError')}
        </p>
        <div className="dash-top">
          <span className="dash-title">
            <strong>{t('home.vsBroken')}</strong>
          </span>
          <button type="button" className="dash-button" onClick={() => fail(NEW_ORDER_FAULT)}>
            {t('home.vsNewOrder')}
          </button>
        </div>
        <div className="dash-stats" data-n="2">
          <mark className="vs-pin" aria-hidden="true">
            2
          </mark>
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
          <mark className="vs-pin" aria-hidden="true">
            3
          </mark>
          <div className="dash-table">
            <p className="dash-head" dir="ltr">
              <span>order_id</span>
              <span>customerName</span>
              <span>status_code</span>
            </p>
            {ROWS.map((row, index) => (
              <p key={row}>
                <span>{t(row)}</span>
                <button
                  type="button"
                  className="dash-pill"
                  onClick={() => fail("TypeError: cannot set 'status' of null")}
                >
                  {index % 2 ? 'status' : '...'}
                </button>
              </p>
            ))}
          </div>
          <div className="dash-chart">
            <code dir="ltr">{CHART_ERROR}</code>
          </div>
        </div>
      </div>
      <output className="dash-fault" dir="ltr">
        {fault.count > 0 && (
          <code key={fault.count}>
            ✕ {fault.count} · {fault.text}
          </code>
        )}
      </output>
    </div>
  );
}
