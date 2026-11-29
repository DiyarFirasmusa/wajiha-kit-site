import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

const OPTIONS = ['home.pathDashboard', 'home.pathWebsite', 'home.pathBoth'] as const;
const NODES = ['home.visualOrders', 'home.visualCustomers', 'home.visualProducts'] as const;
const FILES = ['orders/page.tsx', 'customers/page.tsx', 'sign-in/page.tsx'] as const;
const CHECKS = [
  { name: 'home.pathMistakes', value: '0' },
  { name: 'home.checkTests', value: '38/38' },
  { name: 'home.checkReviewer', value: '✓' },
] as const;

/** What one step of "How it works" shows inside its console (the live site's .pp-body). A drawing. */
export function StopPicture({ step }: { step: number }) {
  const { t } = useTranslation();
  switch (step) {
    case 0:
      return (
        <div className="pp-body">
          <p className="pp-user">{t('home.pathMessage')}</p>
          <p className="pp-tool">
            <i>✓</i>
            {t('home.pathSource')}
          </p>
          <p className="pp-tool">
            <i>✓</i>
            {t('home.pathInstalled')}
          </p>
          <p className="pp-input">
            <span />
            <b>↑</b>
          </p>
        </div>
      );
    case 1:
      return (
        <div className="pp-body">
          <p className="pp-q">{t('home.pathAsk')}</p>
          <ul className="pp-options">
            {OPTIONS.map((key, index) => (
              <li key={key} className={cx(index === 0 && 'is-pick')}>
                <span dir="ltr">{index + 1}</span>
                {t(key)}
              </li>
            ))}
          </ul>
          <p className="pp-chip">{t('home.pathLanguages')}</p>
        </div>
      );
    case 2:
      return (
        <div className="pp-body">
          <div className="pp-map">
            <span className="pp-node is-root">{t('home.pathSignIn')}</span>
            <svg viewBox="0 0 300 30" preserveAspectRatio="none">
              <path d="M150 0 V10 M150 10 H50 V30 M150 10 V30 M150 10 H250 V30" />
            </svg>
            <span className="pp-nodes">
              {NODES.map((key) => (
                <span key={key} className="pp-node">
                  {t(key)}
                </span>
              ))}
            </span>
          </div>
          <p className="pp-yes">{t('home.runYes')}</p>
        </div>
      );
    case 3:
      return (
        <div className="pp-body">
          <p className="pp-progress">
            <span>
              <i />
            </span>
            <b dir="ltr" />
          </p>
          <ul className="pp-files" dir="ltr">
            {FILES.map((file) => (
              <li key={file}>
                <i>✓</i>
                {file}
              </li>
            ))}
          </ul>
          <p className="pp-chip">{t('home.pathFiles')}</p>
        </div>
      );
    case 4:
      return (
        <div className="pp-body">
          <ul className="pp-checks">
            {CHECKS.map(({ name, value }) => (
              <li key={name}>
                <i>✓</i>
                <span>{t(name)}</span>
                <b dir="ltr">{value}</b>
              </li>
            ))}
          </ul>
          <p className="pp-ready">✓ {t('home.pathReady')}</p>
        </div>
      );
    default:
      return (
        <div className="pp-body">
          <div className="pp-shot">
            <span className="pp-kpi">
              <b>128</b>
            </span>
            <span className="pp-kpi">
              <b>96%</b>
            </span>
            <span className="pp-bars">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>
          <p className="pp-q">{t('home.pathSave')}</p>
          <p className="pp-buttons">
            <span className="is-yes">{t('home.pathYes')}</span>
            <span>{t('home.pathNo')}</span>
          </p>
        </div>
      );
  }
}
