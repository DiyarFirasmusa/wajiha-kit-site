import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

const FILES = ['orders/page.tsx', 'customers/page.tsx', 'sign-in/page.tsx'] as const;
const OPTIONS = ['home.pathDashboard', 'home.pathWebsite', 'home.pathBoth'] as const;
const NODES = ['home.visualOrders', 'home.visualCustomers', 'home.visualProducts'] as const;

const chip = 'w-fit rounded-pill border border-border px-2.5 py-0.5 text-xs text-muted';

/** What the small console of each step of "How it works" shows (0-based step). */
export function StopPicture({ step }: { step: number }) {
  const { t } = useTranslation();

  if (step === 0) {
    return (
      <>
        <p className="bg-surface-sunken text-text ms-auto rounded-md px-3 py-1.5 text-xs">
          {t('home.pathMessage')}
        </p>
        <ul className="home-stagger text-muted flex flex-col gap-1.5 text-xs">
          {(['home.pathSource', 'home.pathInstalled'] as const).map((key) => (
            <li key={key} className="home-pop flex items-center gap-2">
              <span className="bg-accent-soft text-accent grid size-4 place-items-center rounded-xs">
                ✓
              </span>
              {t(key)}
            </li>
          ))}
        </ul>
        <p className="mt-auto flex items-center gap-2">
          <span className="rounded-pill bg-surface-sunken h-1.5 flex-1" />
          <b className="bg-primary text-on-primary grid size-5 place-items-center rounded-xs text-xs">
            ↑
          </b>
        </p>
      </>
    );
  }

  if (step === 1) {
    return (
      <>
        <p className="text-text text-xs font-semibold">{t('home.pathAsk')}</p>
        <ul className="flex flex-col gap-1 text-xs">
          {OPTIONS.map((key, index) => (
            <li
              key={key}
              className={cx(
                'flex items-center gap-2 rounded-sm border px-2 py-1',
                index === 0
                  ? 'border-accent bg-accent-soft text-text'
                  : 'border-transparent text-muted',
              )}
            >
              <span className="text-faint font-mono" dir="ltr">
                {index + 1}
              </span>
              {t(key)}
            </li>
          ))}
        </ul>
        <p className={chip}>{t('home.pathLanguages')}</p>
      </>
    );
  }

  if (step === 2) {
    return (
      <>
        <div className="flex flex-col items-center">
          <span className="border-accent bg-accent-soft text-text rounded-sm border px-2.5 py-0.5 text-xs">
            {t('home.pathSignIn')}
          </span>
          <svg
            className="h-5 w-full"
            viewBox="0 0 300 30"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="stroke-border fill-none"
              strokeWidth="2"
              d="M150 0 V10 M150 10 H50 V30 M150 10 V30 M150 10 H250 V30"
            />
          </svg>
          <span className="home-stagger grid w-full grid-cols-3 gap-1.5">
            {NODES.map((key) => (
              <span
                key={key}
                className="home-pop border-border text-text truncate rounded-sm border px-1 py-0.5 text-center text-xs"
              >
                {t(key)}
              </span>
            ))}
          </span>
        </div>
        <p className="bg-surface-sunken text-text ms-auto mt-auto rounded-md px-3 py-1 text-xs">
          {t('home.runYes')}
        </p>
      </>
    );
  }

  if (step === 3) {
    return (
      <>
        <p className="flex items-center gap-2">
          <span className="rounded-pill bg-surface-sunken h-1.5 flex-1 overflow-hidden">
            <i className="home-fill bg-accent block h-full" />
          </span>
        </p>
        <ul className="home-stagger text-muted flex flex-col gap-1 font-mono text-xs" dir="ltr">
          {FILES.map((file) => (
            <li key={file} className="home-pop flex gap-2">
              <span className="text-accent">✓</span>
              {file}
            </li>
          ))}
        </ul>
        <p className={chip}>{t('home.pathFiles')}</p>
      </>
    );
  }

  if (step === 4) {
    const checks = [
      ['home.pathMistakes', '0'],
      ['home.checkTests', '38/38'],
      ['home.checkReviewer', '✓'],
    ] as const;
    return (
      <>
        <ul className="home-stagger flex flex-col gap-1 text-xs">
          {checks.map(([key, value]) => (
            <li
              key={key}
              className="home-pop border-border flex items-center gap-2 rounded-sm border px-2 py-1"
            >
              <span className="text-accent">✓</span>
              <span className="text-muted flex-1">{t(key)}</span>
              <b className="text-accent font-mono" dir="ltr">
                {value}
              </b>
            </li>
          ))}
        </ul>
        <p className="rounded-pill bg-accent-soft text-text w-fit px-2.5 py-0.5 text-xs">
          ✓ {t('home.pathReady')}
        </p>
      </>
    );
  }

  return (
    <>
      <div className="flex items-end gap-2">
        <b className="border-border text-text rounded-sm border px-2 py-1 text-sm">128</b>
        <b className="border-border text-text rounded-sm border px-2 py-1 text-sm">96%</b>
        <span className="home-stagger ms-auto flex h-8 items-end gap-1">
          {['h-1/2', 'h-3/4', 'h-3/5', 'h-full'].map((height) => (
            <i key={height} className={cx('home-grow block w-3 rounded-t-xs bg-accent', height)} />
          ))}
        </span>
      </div>
      <p className="text-text text-xs font-semibold">{t('home.pathSave')}</p>
      <p className="flex gap-2 text-xs">
        <span className="bg-primary text-on-primary rounded-sm px-3 py-1 font-semibold">
          {t('home.pathYes')}
        </span>
        <span className="border-border text-muted rounded-sm border px-3 py-1">
          {t('home.pathNo')}
        </span>
      </p>
    </>
  );
}
