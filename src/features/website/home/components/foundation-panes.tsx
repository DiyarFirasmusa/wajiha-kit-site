import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

// The tools as they appear in a project's package.json, each with what it does.
const PACKAGES = [
  { dep: 'react', role: 'home.roleScreens', tone: 'bg-accent' },
  { dep: 'typescript', role: 'home.roleTypes', tone: 'bg-amber' },
  { dep: '@tanstack/react-router', role: 'home.rolePages', tone: 'bg-accent' },
  { dep: '@tanstack/react-query', role: 'home.roleData', tone: 'bg-accent' },
  { dep: 'zod', role: 'home.roleInput', tone: 'bg-amber' },
  { dep: 'react-hook-form', role: 'home.roleForms', tone: 'bg-accent' },
  { dep: 'tailwindcss', role: 'home.roleLook', tone: 'bg-turquoise-soft' },
  { dep: 'vitest · playwright', role: 'home.roleTests', tone: 'bg-amber' },
] as const;
const RUN = ['typecheck', 'lint', 'i18n', 'test'] as const;
const HEADERS = [
  ['Content-Security-Policy', "default-src 'self'"],
  ['Strict-Transport-Security', 'max-age=…'],
  ['X-Frame-Options', 'DENY'],
  ['Referrer-Policy', 'strict-origin…'],
] as const;

const pane =
  'mt-4 flex flex-1 flex-col rounded-sm border border-border bg-surface-sunken p-3 font-mono text-xs';
const tab = 'mb-2 flex items-center gap-2 text-faint';

/** The developer pane of each foundation card: package.json, the src tree, the terminal, the response headers. */
export function FoundationPane({ n }: { n: 1 | 2 | 3 | 4 }) {
  const { t } = useTranslation();

  if (n === 1) {
    return (
      <div className={pane} dir="ltr">
        <p className={tab}>
          <i className="bg-amber size-2.5 rounded-xs" aria-hidden="true" />
          package.json
        </p>
        <ol className="home-stagger flex flex-1 flex-col justify-between gap-1.5">
          <li className="text-faint">{'"dependencies": {'}</li>
          {PACKAGES.map(({ dep, role, tone }) => (
            <li key={dep} className="home-pop flex items-center gap-2 ps-3">
              <i className={cx('size-1.5 shrink-0 rounded-pill', tone)} aria-hidden="true" />
              <span className="text-accent">"{dep}"</span>
              <small className="text-faint ms-auto font-sans" dir="auto">
                {t(role)}
              </small>
            </li>
          ))}
          <li className="text-faint">{'}'}</li>
        </ol>
        <p className="border-border text-muted mt-2 border-t pt-2">
          <b className="text-accent">✓</b> npm install
        </p>
      </div>
    );
  }

  if (n === 2) {
    const line = 'flex items-center gap-2';
    return (
      <div className={pane} dir="ltr">
        <p className={tab}>
          <i className="bg-accent size-2.5 rounded-xs" aria-hidden="true" />
          src
        </p>
        <ul className="text-muted flex flex-col gap-1.5">
          <li className={line}>
            <b className="text-text">features/</b>
          </li>
          <li className={cx(line, 'ps-4 text-text')}>
            orders/<small className="text-faint font-sans">pages · api · hooks</small>
          </li>
          <li className={cx(line, 'ps-4')}>customers/</li>
          <li className={cx(line, 'ps-4 text-accent')}>
            returns/
            <em className="rounded-pill bg-accent-soft text-text px-1.5 font-sans not-italic">
              {t('home.paneNew')}
            </em>
          </li>
          <li className={cx(line, 'home-pop ps-8')}>▤ ReturnsPage.tsx</li>
          <li className={cx(line, 'home-pop ps-8')}>▤ returns.api.ts</li>
          <li className={line}>
            <b className="text-text">shared/</b>
            <small className="text-faint font-sans">ui · lib · i18n</small>
          </li>
          <li className={cx(line, 'text-accent')}>▤ STRUCTURE.md</li>
        </ul>
      </div>
    );
  }

  if (n === 3) {
    return (
      <div className={pane} dir="ltr">
        <p className={tab}>
          <i className="bg-turquoise-soft size-2.5 rounded-xs" aria-hidden="true" />
          terminal
        </p>
        <p className="text-text mb-2">
          <span className="text-faint">$</span> npm run check
          <i
            className="console-caret bg-text ms-1 inline-block h-3 w-1.5 align-middle"
            aria-hidden="true"
          />
        </p>
        <ul className="home-stagger flex flex-col gap-1.5">
          {RUN.map((step) => (
            <li key={step} className="flex items-center gap-3">
              <code className="text-muted w-20">{step}</code>
              <span className="rounded-pill bg-surface h-1 flex-1 overflow-hidden">
                <i className="home-fill bg-accent block h-full" />
              </span>
              <b className="text-accent">{step === 'test' ? '38/38' : '✓'}</b>
            </li>
          ))}
        </ul>
        <p className="border-border text-muted mt-3 border-t pt-2">
          <b className="text-accent">✓</b>{' '}
          <span className="font-sans">{t('home.paneAllPassed')}</span>
        </p>
      </div>
    );
  }

  return (
    <div className={pane} dir="ltr">
      <p className={tab}>
        <i className="bg-text size-2.5 rounded-xs" aria-hidden="true" />
        <span className="font-sans">{t('home.paneHeaders')}</span>
      </p>
      <ul className="home-stagger flex flex-col gap-1.5">
        <li className="text-accent">HTTP/2 200</li>
        {HEADERS.map(([header, value]) => (
          <li key={header} className="home-pop flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate">
              <span className="text-text">{header}:</span>{' '}
              <span className="text-faint">{value}</span>
            </code>
            <b className="text-accent">✓</b>
          </li>
        ))}
      </ul>
      <p className="border-border text-muted mt-3 border-t pt-2">
        <b className="text-accent">●</b> .env{' '}
        <small className="text-faint font-sans">{t('home.paneEnv')}</small>
      </p>
    </div>
  );
}
