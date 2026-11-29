import { floats as fl } from '../content/home9/floats.ts';
import { foundation as f } from '../content/home9/foundation.ts';
import type { Locale } from '../content/types.ts';
import { SectionMark } from './SectionMark.tsx';
import { v } from './util.ts';

const blocks = [
  { x: 5, y: 5, w: 54, h: 12 },
  { x: 5, y: 21, w: 36, h: 20 },
  { x: 45, y: 21, w: 14, h: 38 },
  { x: 5, y: 45, w: 36, h: 14 },
];
// The tools as they appear in the project's package.json, each with what it does (checked against the starters).
const pkg = [
  { dep: 'react', role: { en: 'screens', ar: 'الواجهات' }, tone: 'a' },
  { dep: 'typescript', role: { en: 'strict types', ar: 'أنواع صارمة' }, tone: 'b' },
  { dep: '@tanstack/react-router', role: { en: 'pages', ar: 'الصفحات' }, tone: 'a' },
  { dep: '@tanstack/react-query', role: { en: 'data', ar: 'البيانات' }, tone: 'a' },
  { dep: 'zod', role: { en: 'input checks', ar: 'التحقق' }, tone: 'b' },
  { dep: 'react-hook-form', role: { en: 'forms', ar: 'النماذج' }, tone: 'a' },
  { dep: 'tailwindcss', role: { en: 'the look', ar: 'الشكل' }, tone: 'c' },
  { dep: 'vitest · playwright', role: { en: 'tests', ar: 'الاختبارات' }, tone: 'b' },
];
const headers = [
  ['Content-Security-Policy', "default-src 'self'"],
  ['Strict-Transport-Security', 'max-age=…'],
  ['X-Frame-Options', 'DENY'],
  ['Referrer-Policy', 'strict-origin…'],
];

/** "A foundation you can keep building on": four developer panes that keep working while on screen (hub.ts lights them). */
export function Foundation({ locale, n, of }: { locale: Locale; n: number; of: number }) {
  const ar = locale === 'ar';
  return (
    <section id="foundation" className="foundation">
      <div className="column section-head fd-head">
        <SectionMark locale={locale} part={2} n={n} of={of} label={f.label[locale]} />
        <h2>{f.title[locale]}</h2>
        <p>{f.lead[locale]}</p>
      </div>

      <div className="column fd-console">
        <div className="column fd-hub" data-hub="" data-alive="" data-aim="hub">
          {f.tabs.map(({ name, text }, i) => (
            <article
              key={i}
              className={`fd-card is-${i + 1}`}
              data-n={i + 1}
              tabIndex={0}
              data-tilt=""
            >
              <span className="fd-line" aria-hidden="true" />
              <p className="fd-card-head">
                <b dir="ltr">{i + 1}</b>
                <strong>{name[locale]}</strong>
                <span className="fd-live" aria-hidden="true">
                  <i />
                  <span className="is-run">{ar ? 'يعمل' : 'running'}</span>
                  <span className="is-done">{ar ? 'جاهز' : 'ready'}</span>
                </span>
              </p>
              <p className="fd-card-text">{text[locale]}</p>
              {i === 0 && (
                <div className="fd-pane" dir="ltr">
                  <p className="fd-tab">
                    <i className="is-json" />
                    package.json
                  </p>
                  <ol className="fd-json">
                    <li>
                      <span className="p">{'"dependencies": {'}</span>
                    </li>
                    {pkg.map(({ dep, role, tone }, k) => (
                      <li key={dep} className="in" style={v({ '--k': k })}>
                        <i className={`is-${tone}`} />
                        <span className="k">"{dep}"</span>
                        <small dir={ar ? 'rtl' : 'ltr'}>{role[locale]}</small>
                      </li>
                    ))}
                    <li>
                      <span className="p">{'}'}</span>
                    </li>
                  </ol>
                  <p className="fd-foot">
                    <b>✓</b> npm install
                  </p>
                </div>
              )}
              {i === 1 && (
                <div className="fd-pane" dir="ltr">
                  <p className="fd-tab">
                    <i className="is-dir" />
                    src
                  </p>
                  <ul className="fd-files">
                    <li>
                      <i className="dir" />
                      <b>features/</b>
                    </li>
                    <li className="d1 is-hot">
                      <i className="dir" />
                      orders/<small>pages · api · hooks</small>
                    </li>
                    <li className="d1">
                      <i className="dir" />
                      customers/
                    </li>
                    <li className="d1 is-new">
                      <i className="dir" />
                      returns/<em>{ar ? 'جديد' : 'new'}</em>
                    </li>
                    <li className="d2 is-grow" style={v({ '--k': 0 })}>
                      <span className="file-ico" aria-hidden="true">
                        ▤
                      </span>
                      ReturnsPage.tsx
                    </li>
                    <li className="d2 is-grow" style={v({ '--k': 1 })}>
                      <span className="file-ico" aria-hidden="true">
                        ▤
                      </span>
                      returns.api.ts
                    </li>
                    <li>
                      <i className="dir" />
                      <b>shared/</b>
                      <small>ui · lib · i18n</small>
                    </li>
                    <li className="is-map">
                      <span className="file-ico" aria-hidden="true">
                        ▤
                      </span>
                      STRUCTURE.md
                    </li>
                  </ul>
                </div>
              )}
              {i === 2 && (
                <div className="fd-pane" dir="ltr">
                  <p className="fd-tab">
                    <i className="is-term" />
                    terminal
                  </p>
                  <p className="fd-cmdline">
                    <span>$</span> npm run check
                    <i className="fd-caret" aria-hidden="true" />
                  </p>
                  <ul className="fd-run">
                    {['typecheck', 'lint', 'i18n', 'test'].map((step, k) => (
                      <li key={step} style={v({ '--k': k })}>
                        <code>{step}</code>
                        <span className="fd-run-bar">
                          <i />
                        </span>
                        <b>{step === 'test' ? '38/38' : '✓'}</b>
                      </li>
                    ))}
                  </ul>
                  <p className="fd-foot">
                    <b>✓</b> {ar ? 'كل الفحوص نجحت' : 'all checks passed'}
                  </p>
                </div>
              )}
              {i === 3 && (
                <div className="fd-pane" dir="ltr">
                  <p className="fd-tab">
                    <i className="is-lock" />
                    {ar ? 'ترويسات كل صفحة' : 'response headers'}
                  </p>
                  <ul className="fd-guard">
                    <li className="is-status">
                      <code>HTTP/2 200</code>
                    </li>
                    {headers.map(([header, value], k) => (
                      <li key={header} style={v({ '--k': k })}>
                        <code>
                          <span className="h">{header}:</span> {value}
                        </code>
                        <b>✓</b>
                      </li>
                    ))}
                  </ul>
                  <p className="fd-foot is-env">
                    <b>●</b> .env{' '}
                    <small dir={ar ? 'rtl' : 'ltr'}>
                      {ar ? 'في .gitignore، لا يُرفع' : 'in .gitignore, never committed'}
                    </small>
                  </p>
                </div>
              )}
              {i === 3 && (
                <ul className="fd-mini">
                  <li>
                    <i aria-hidden="true">◆</i>
                    <code dir="ltr">npm audit</code>
                    <small>
                      {ar ? 'يكشف الحزم الخطيرة المعروفة' : 'flags known high-risk packages'}
                    </small>
                  </li>
                  <li>
                    <i aria-hidden="true">◆</i>
                    <span>{ar ? 'من يرى ماذا' : 'Who sees what'}</span>
                    <small>{ar ? 'الصفحات والأزرار حسب الدور' : 'pages and buttons by role'}</small>
                  </li>
                </ul>
              )}
            </article>
          ))}

          <div className="fd-core" aria-hidden="true">
            <div className="float-card is-next">
              <p className="fc-head">
                <i>+</i>
                {fl.next.head[locale]}
              </p>
              <code dir="ltr">{fl.next.path}</code>
              <ul>
                {fl.next.rows.map((row, k) => (
                  <li key={k}>
                    <span>{row[locale]}</span>
                    <b>✓</b>
                  </li>
                ))}
              </ul>
            </div>
            <svg className="fd-mark" viewBox="0 0 64 64">
              {blocks.map((b, k) => (
                <rect
                  key={k}
                  className={`b${k + 1}`}
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={b.h}
                  rx="4"
                />
              ))}
            </svg>
            <p dir="ltr">
              npm run check <span>✓</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
