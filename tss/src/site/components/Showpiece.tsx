import { mockWords as m } from '../content/home9/mock.ts';
import type { Locale } from '../content/types.ts';
import { cx, v } from './util.ts';

const chart = [42, 58, 50, 74, 66, 88, 96];

/** A detailed drawing of each kind of project: a real-looking shop, its dashboard, and the dashboard changing the shop. */
export function Showpiece({ locale, kind }: { locale: Locale; kind: string }) {
  return (
    <div className={cx('sp', `is-${kind}`)}>
      {(kind === 'website' || kind === 'fullstack') && (
        <div className="sp-site">
          <div className="sp-nav">
            <span className="sp-brand">
              <i />
              {m.shop[locale]}
            </span>
            <span className="sp-links">
              {m.nav.map((link, i) => (
                <span key={i}>{link[locale]}</span>
              ))}
            </span>
            <span className="sp-cart">
              <i />
              <b dir="ltr">2</b>
            </span>
          </div>
          <div className="sp-hero">
            <div className="sp-hero-words">
              <span className="sp-tag">{m.tag[locale]}</span>
              <b className="sp-headline">{m.headline[locale]}</b>
              <span className="sp-sub">{m.sub[locale]}</span>
              <span className="sp-buttons">
                <span className="sp-btn is-main">{m.shopNow[locale]}</span>
                <span className="sp-btn">{m.story[locale]}</span>
              </span>
            </div>
            <div className="sp-hero-picture">
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="sp-products">
            {m.products.map((name, i) => (
              <span
                key={i}
                className={cx('sp-product', kind === 'fullstack' && i === 0 && 'is-edited')}
                style={v({ '--i': i })}
              >
                <i className="sp-photo" />
                <b>
                  {kind === 'fullstack' && i === 0 ? (
                    <>
                      <span className="sp-old">{name[locale]}</span>
                      <span className="sp-new">{m.newName[locale]}</span>
                    </>
                  ) : (
                    name[locale]
                  )}
                </b>
                <small className="sp-stars" dir="ltr">
                  ★★★★★
                </small>
                <span className="sp-add">{m.add[locale]}</span>
              </span>
            ))}
          </div>
          {kind === 'website' && <span className="sp-toast">✓ {m.added[locale]}</span>}
          {kind === 'website' && <i className="sp-cursor" />}
        </div>
      )}
      {(kind === 'dashboard' || kind === 'fullstack') && (
        <div className="sp-dash">
          <div className="sp-side">
            <span className="sp-brand">
              <i />
            </span>
            {m.side.map((item, i) => (
              <span
                key={i}
                className={cx(
                  'sp-side-item',
                  (kind === 'dashboard' ? i === 0 : i === 3) && 'is-on',
                )}
              >
                {item[locale]}
                {i === 1 && <b dir="ltr">14</b>}
              </span>
            ))}
          </div>
          {kind === 'dashboard' ? (
            <div className="sp-main">
              <div className="sp-top">
                <b>{m.hello[locale]}</b>
                <span className="sp-search">⌕ {m.search[locale]}</span>
                <i className="sp-avatar" />
              </div>
              <div className="sp-kpis">
                {m.kpis.map(({ label, value, trend }, i) => (
                  <span key={i} style={v({ '--i': i })}>
                    <small>{label[locale]}</small>
                    <b dir="ltr">{value}</b>
                    <em dir="ltr">{trend}</em>
                  </span>
                ))}
              </div>
              <div className="sp-panels">
                <div className="sp-chart">
                  <small>{m.chartTitle[locale]}</small>
                  <div className="sp-bars">
                    {chart.map((h, i) => (
                      <span key={i} style={v({ '--h': `${h}%`, '--i': i })}>
                        <i />
                        <small>{m.week[i]?.[locale]}</small>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="sp-table">
                  <small>{m.latest[locale]}</small>
                  {m.rows.map(({ id, who, what, state, tone }, i) => (
                    <span key={i} className="sp-row" style={v({ '--i': i })}>
                      <code dir="ltr">{id}</code>
                      <span>{who[locale]}</span>
                      <span>{what[locale]}</span>
                      <b className={`is-${tone}`}>{state[locale]}</b>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="sp-main sp-edit">
              <b className="sp-edit-title">{m.editTitle[locale]}</b>
              <span className="sp-field">
                <small>{m.nameLabel[locale]}</small>
                <span className="sp-input">
                  <span className="sp-old">{m.products[0]![locale]}</span>
                  <span className="sp-new">{m.newName[locale]}</span>
                  <i className="sp-caret" />
                </span>
              </span>
              <span className="sp-field">
                <small>{m.descLabel[locale]}</small>
                <span className="sp-area">
                  <i />
                  <i />
                  <i />
                </span>
              </span>
              <span className="sp-field">
                <small>{m.photoLabel[locale]}</small>
                <span className="sp-thumbs">
                  <i />
                  <i />
                  <b>+</b>
                </span>
              </span>
              <span className="sp-switch">
                <i />
                {m.inStock[locale]}
              </span>
              <span className="sp-save">
                <span className="sp-save-idle">{m.save[locale]}</span>
                <span className="sp-save-done">✓ {m.saved[locale]}</span>
              </span>
            </div>
          )}
        </div>
      )}
      {kind === 'fullstack' && <span className="sp-sync">⟷ {m.live[locale]}</span>}
    </div>
  );
}
