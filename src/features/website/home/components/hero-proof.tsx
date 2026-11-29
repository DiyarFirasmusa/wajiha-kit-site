import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';
import { HELPER_TOOLS, PROJECT_TREE } from '../home-data';

/** Types, tests and the reviewer, each with its result (the live site's floats.kit rows). */
export function useCheckRows(): { name: string; value: string }[] {
  const { t } = useTranslation();
  return [
    { name: t('home.checkTypes'), value: t('home.noErrors') },
    { name: t('home.checkTests'), value: '38/38' },
    { name: t('home.checkReviewer'), value: '✓' },
  ];
}

/**
 * What the opening run leaves behind, hanging beside its console (the live site's .hero-proof): the tools, the
 * project, the checks. Decoration: the run's words carry the meaning.
 */
export function HeroProofs() {
  const { t } = useTranslation();
  const checks = useCheckRows();
  return (
    <>
      <div className="hero-proof is-tools" aria-hidden="true">
        <p className="hp-head">
          <i>✓</i>
          {t('home.toolsHead')}
        </p>
        <ul dir="ltr">
          {HELPER_TOOLS.map((tool) => (
            <li key={tool}>
              <span>{tool}</span>
              <b>✓</b>
            </li>
          ))}
        </ul>
      </div>
      <div className="hero-proof is-tree" aria-hidden="true">
        <p className="hp-head">
          <i>▣</i>
          {t('home.proofProject')}
        </p>
        <ul dir="ltr">
          {PROJECT_TREE.map((line, index) => (
            <li key={line} className={cx(index === PROJECT_TREE.length - 1 && 'is-map')}>
              {line}
            </li>
          ))}
        </ul>
      </div>
      <div className="hero-proof is-checks" aria-hidden="true">
        <p className="hp-head">
          <i>✓</i>
          {t('home.proofChecked')}
        </p>
        <ul>
          {checks.map(({ name, value }) => (
            <li key={name}>
              <span>{name}</span>
              <b dir="ltr">{value}</b>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
