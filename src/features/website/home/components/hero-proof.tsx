import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';
import { HELPER_TOOLS, PROJECT_TREE } from '../home-data';
import { CheckRows } from './check-rows';

const proofRow = 'flex items-center justify-between gap-2 border-t border-border py-1';

/** What the opening run leaves behind, on the cards beside its console: the tools, the project, the checks. */
export function HeroProof({ kind }: { kind: 'tools' | 'tree' | 'checks' }) {
  const { t } = useTranslation();
  if (kind === 'tools') {
    return (
      <ul className="font-mono" dir="ltr">
        {HELPER_TOOLS.map((tool) => (
          <li key={tool} className={proofRow}>
            <span className="text-text">{tool}</span>
            <b className="text-accent">✓</b>
          </li>
        ))}
      </ul>
    );
  }
  if (kind === 'tree') {
    return (
      <ul className="font-mono" dir="ltr">
        {PROJECT_TREE.map((line, index) => (
          <li
            key={line}
            className={cx(
              proofRow,
              index === PROJECT_TREE.length - 1 ? 'text-accent' : 'text-muted',
            )}
          >
            {line}
          </li>
        ))}
      </ul>
    );
  }
  return <CheckRows values={[t('home.noErrors'), '38/38', '✓']} />;
}
