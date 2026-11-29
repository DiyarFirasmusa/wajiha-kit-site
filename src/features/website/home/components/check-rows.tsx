import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

const row = 'flex items-center justify-between gap-2 border-t border-border py-1';

/** Types, tests and the reviewer, each with its result. */
export function CheckRows({ values, broken }: { values: readonly string[]; broken?: boolean }) {
  const { t } = useTranslation();
  const names = [t('home.checkTypes'), t('home.checkTests'), t('home.checkReviewer')];
  return (
    <ul>
      {names.map((name, index) => (
        <li key={name} className={row}>
          <span className="text-muted">{name}</span>
          <b className={cx('font-mono', broken ? 'text-danger' : 'text-accent')} dir="ltr">
            {values[index]}
          </b>
        </li>
      ))}
    </ul>
  );
}
