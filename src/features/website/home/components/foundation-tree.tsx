import { useTranslation } from 'react-i18next';

/**
 * The project tree at the heart of the foundation: the files a visitor's project starts with, with the new
 * `returns/` feature in place. Four rows carry the number of the card that explains them (the cards are lines
 * away, see use-foundation-lines.ts): package.json (1 tools), STRUCTURE.md (2 structure), returns/ (3 checks:
 * a new feature goes through the same check) and .env (4 security).
 */
export function FoundationTree() {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  return (
    <div className="ft-tree" dir="ltr" aria-hidden="true" data-pin-i="0">
      <p className="fd-tab">
        <i className="is-dir" />
        src
      </p>
      <ul className="ft-rows">
        <li className="ft-row is-pin" data-n="1">
          <code>package.json</code>
          <b className="ft-badge">1</b>
        </li>
        <li className="ft-row">
          <code className="dir">src/</code>
        </li>
        <li className="ft-row d1">
          <code className="dir">features/</code>
        </li>
        <li className="ft-row d2">
          <code className="dir">orders/</code>
          <small>pages · api · hooks</small>
        </li>
        <li className="ft-row d2">
          <code className="dir">customers/</code>
        </li>
        <li className="ft-row d2 is-new" data-n="3">
          <code className="dir">returns/</code>
          <em dir={dir}>{t('home.paneNew')}</em>
          <b className="ft-badge">3</b>
        </li>
        <li className="ft-row d3">
          <code>ReturnsPage.tsx</code>
        </li>
        <li className="ft-row d3">
          <code>returns.api.ts</code>
        </li>
        <li className="ft-row d1">
          <code className="dir">shared/</code>
          <small>ui · lib · i18n</small>
        </li>
        <li className="ft-row is-pin" data-n="2">
          <code>STRUCTURE.md</code>
          <b className="ft-badge">2</b>
        </li>
        <li className="ft-row is-pin" data-n="4">
          <code>.env</code>
          <small dir={dir}>{t('home.paneEnv')}</small>
          <b className="ft-badge">4</b>
        </li>
      </ul>
    </div>
  );
}
