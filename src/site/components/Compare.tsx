import { compareChanges } from '../content/home9/console.ts';
import { floats as fl } from '../content/home9/floats.ts';
import { compare } from '../content/home9/showcase.ts';
import type { Locale } from '../content/types.ts';
import { Console } from './Console.tsx';
import { SectionMark } from './SectionMark.tsx';
import { cx, v } from './util.ts';
import { KitMark } from './WjHead.tsx';

const w = compare.slider;
const rows = [w.row1, w.row2, w.row3, w.row4];

function BrowserBar() {
  return (
    <div className="browser-bar">
      <span className="chat-lights">
        <i />
        <i />
        <i />
      </span>
      <span className="browser-url" dir="ltr">
        localhost:3000/orders
      </span>
    </div>
  );
}

export function Compare({ locale }: { locale: Locale }) {
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  return (
    <section id="why" className="compare-section">
      <div className="column section-head">
        <SectionMark
          locale={locale}
          part={1}
          n={2}
          of={5}
          label={locale === 'ar' ? 'قارن' : 'Compare'}
        />
        <h2>{compare.title[locale]}</h2>
        <p>{w.lead[locale]}</p>
      </div>

      <div className="column vs" data-alive="" data-aim="vs">
        <div className="vs-mid" aria-hidden="true">
          <b className="is-bad">
            <i>{locale === 'ar' ? '→' : '←'}</i>
            {w.midBad[locale]}
          </b>
          <span>{w.midOr[locale]}</span>
          <b className="is-good">
            {w.midGood[locale]}
            <i>{locale === 'ar' ? '←' : '→'}</i>
          </b>
        </div>
        <figure className="vs-side is-bad" data-vs="">
          <div className="float-card is-alone" aria-hidden="true">
            <p className="fc-head">
              <i>✕</i>
              {fl.alone.head[locale]}
            </p>
            <ul>
              {fl.alone.rows.map((row, i) => (
                <li key={i}>
                  <span>{row[locale]}</span>
                  <b className="is-none">{fl.alone.none[locale]}</b>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="vs-label">
            <i className="ba-spark" aria-hidden="true">
              ✻
            </i>
            <span>
              <b>{compare.without[locale]}</b>
              <small>{w.aloneSub[locale]}</small>
            </span>
            <em className="vs-verdict">✕</em>
          </figcaption>
          <Console locale={locale} ask={w.ask[locale]} changes={compareChanges.bad} failed>
            <div className="browser vs-window" aria-hidden="true">
              <BrowserBar />
              <div className="dash is-broken" dir={dir}>
                <div className="dash-side">
                  <b className="dash-logo">my-shop</b>
                  <span>{w.orders[locale]}</span>
                  <span>{w.customers[locale]}</span>
                  <span>{w.products[locale]}</span>
                  <span>settings_page</span>
                </div>
                <div className="dash-main">
                  <p className="dash-error" data-n="1">
                    <mark className="vs-pin">1</mark>✕ {w.error[locale]}
                  </p>
                  <div className="dash-top">
                    <span className="dash-title">
                      <strong>{w.broken[locale]}</strong>
                    </span>
                    <span className="dash-button">{w.newOrder[locale]}</span>
                  </div>
                  <div className="dash-stats" data-n="2">
                    <mark className="vs-pin">2</mark>
                    <span>
                      <b>NaN</b>
                      {w.statAll[locale]}
                    </span>
                    <span>
                      <b>undefined</b>
                    </span>
                    <span>
                      <b>0%</b>
                      {w.statDone[locale]}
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
                      {rows.map((row, i) => (
                        <p key={i} style={v({ '--n': i })}>
                          <span>{row[locale]}</span>
                          <i className="dash-pill">{i % 2 ? 'status' : '...'}</i>
                        </p>
                      ))}
                    </div>
                    <div className="dash-chart">
                      <code dir="ltr">{w.chartError}</code>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Console>
        </figure>

        <figure className="vs-side is-good" data-vs="">
          <div className="float-card is-kit" aria-hidden="true">
            <p className="fc-head">
              <i>✓</i>
              {fl.kit.head[locale]}
            </p>
            <ul>
              {fl.kit.rows.map(({ name, value }, i) => (
                <li key={i}>
                  <span>{name[locale]}</span>
                  <b dir="ltr">{value}</b>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="vs-label">
            <KitMark className="ba-mark" />
            <span>
              <b>{compare.with[locale]}</b>
              <small>{w.withSub[locale]}</small>
            </span>
            <em className="vs-verdict">✓</em>
          </figcaption>
          <Console locale={locale} ask={w.ask[locale]} changes={compareChanges.good}>
            <div className="browser vs-window" aria-hidden="true">
              <BrowserBar />
              <div className="dash" dir={dir}>
                <div className="dash-side">
                  <b className="dash-logo">
                    <i className="dash-mark" />
                    my-shop
                  </b>
                  <span className="is-on">
                    <i>▤</i>
                    {w.orders[locale]}
                    <em>24</em>
                  </span>
                  <span>
                    <i>◉</i>
                    {w.customers[locale]}
                  </span>
                  <span>
                    <i>▦</i>
                    {w.products[locale]}
                  </span>
                  <span>
                    <i>⚙</i>
                    {w.settings[locale]}
                  </span>
                  <span className="dash-user">
                    <i className="dash-avatar">ل</i>
                    {w.owner[locale]}
                  </span>
                </div>
                <div className="dash-main">
                  <div className="dash-top" data-n="1">
                    <mark className="vs-pin">1</mark>
                    <span className="dash-title">
                      <strong>{w.orders[locale]}</strong>
                      <small>{w.today[locale]}</small>
                    </span>
                    <span className="dash-search">⌕ {w.search[locale]}</span>
                    <span className="dash-button">+ {w.newOrder[locale]}</span>
                  </div>
                  <div className="dash-stats" data-n="2">
                    <mark className="vs-pin">2</mark>
                    <span>
                      <b>128</b>
                      {w.statAll[locale]}
                      <em className="is-up" dir="ltr">
                        +12%
                      </em>
                    </span>
                    <span>
                      <b>24</b>
                      {w.statWait[locale]}
                      <em dir="ltr">−3</em>
                    </span>
                    <span>
                      <b>96%</b>
                      {w.statDone[locale]}
                      <em className="is-up" dir="ltr">
                        +2%
                      </em>
                    </span>
                  </div>
                  <div className="dash-panels" data-n="3">
                    <mark className="vs-pin">3</mark>
                    <div className="dash-table">
                      <p className="dash-head">
                        <span>{w.colOrder[locale]}</span>
                        <span>{w.colCustomer[locale]}</span>
                        <span>{w.colStatus[locale]}</span>
                      </p>
                      {rows.map((row, i) => (
                        <p key={i}>
                          <code dir="ltr">#{1042 - i}</code>
                          <span>
                            <i className="dash-avatar">{row[locale].slice(0, 1)}</i>
                            {row[locale]}
                          </span>
                          <i className={cx('dash-pill', i === 1 ? 'is-wait' : 'is-done')}>
                            {i === 1 ? w.wait[locale] : w.done[locale]}
                          </i>
                        </p>
                      ))}
                    </div>
                    <div className="dash-chart">
                      <small>{w.week[locale]}</small>
                      <span className="dash-bars">
                        {[42, 58, 50, 74, 66, 88, 96].map((h, i) => (
                          <i key={i} style={v({ '--h': `${h}%` })} />
                        ))}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Console>
        </figure>
      </div>
    </section>
  );
}
