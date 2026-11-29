import { useTranslation } from 'react-i18next';

// The tools as they appear in the project's package.json, each with what it does.
const PACKAGES = [
  { dep: 'react', role: 'home.roleScreens', tone: 'is-a' },
  { dep: 'typescript', role: 'home.roleTypes', tone: 'is-b' },
  { dep: '@tanstack/react-router', role: 'home.rolePages', tone: 'is-a' },
  { dep: '@tanstack/react-query', role: 'home.roleData', tone: 'is-a' },
  { dep: 'zod', role: 'home.roleInput', tone: 'is-b' },
  { dep: 'react-hook-form', role: 'home.roleForms', tone: 'is-a' },
  { dep: 'tailwindcss', role: 'home.roleLook', tone: 'is-c' },
  { dep: 'vitest · playwright', role: 'home.roleTests', tone: 'is-b' },
] as const;
const RUN = ['typecheck', 'lint', 'i18n', 'test'] as const;
const HEADERS = [
  ['Content-Security-Policy', "default-src 'self'"],
  ['Strict-Transport-Security', 'max-age=…'],
  ['X-Frame-Options', 'DENY'],
  ['Referrer-Policy', 'strict-origin…'],
] as const;

/** The four developer panes of the foundation (the live site's .fd-pane), one per card. Drawings, left to right. */
export function FoundationPane({ index }: { index: number }) {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  if (index === 0) {
    return (
      <div className="fd-pane" dir="ltr">
        <p className="fd-tab">
          <i className="is-json" />
          package.json
        </p>
        <ol className="fd-json">
          <li>
            <span className="p">{'"dependencies": {'}</span>
          </li>
          {PACKAGES.map(({ dep, role, tone }) => (
            <li key={dep} className="in">
              <i className={tone} />
              <span className="k">"{dep}"</span>
              <small dir={dir}>{t(role)}</small>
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
    );
  }
  if (index === 1) {
    return (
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
            returns/<em>{t('home.paneNew')}</em>
          </li>
          <li className="d2 is-grow">
            <span className="file-ico" aria-hidden="true">
              ▤
            </span>
            ReturnsPage.tsx
          </li>
          <li className="d2 is-grow">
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
    );
  }
  if (index === 2) {
    return (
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
          {RUN.map((step) => (
            <li key={step}>
              <code>{step}</code>
              <span className="fd-run-bar">
                <i />
              </span>
              <b>{step === 'test' ? '38/38' : '✓'}</b>
            </li>
          ))}
        </ul>
        <p className="fd-foot">
          <b>✓</b> {t('home.paneAllPassed')}
        </p>
      </div>
    );
  }
  return (
    <div className="fd-pane" dir="ltr">
      <p className="fd-tab">
        <i className="is-lock" />
        {t('home.paneHeaders')}
      </p>
      <ul className="fd-guard">
        <li className="is-status">
          <code>HTTP/2 200</code>
        </li>
        {HEADERS.map(([header, value]) => (
          <li key={header}>
            <code>
              <span className="h">{header}:</span> {value}
            </code>
            <b>✓</b>
          </li>
        ))}
      </ul>
      <p className="fd-foot is-env">
        <b>●</b> .env <small dir={dir}>{t('home.paneEnv')}</small>
      </p>
    </div>
  );
}
