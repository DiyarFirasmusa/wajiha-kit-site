import { useTranslation } from 'react-i18next';
import { MoonIcon, SunIcon } from '@/shared/components/icons';
import { toggleTheme } from '@/shared/utils/theme';

export function ThemeToggle() {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t('common.switchTheme')}
      className="chrome-theme border-line-strong text-text hover:border-accent hover:text-accent inline-flex size-11 shrink-0 items-center justify-center rounded-md border transition-colors"
    >
      <SunIcon className="theme-icon-light" />
      <MoonIcon className="theme-icon-dark" />
    </button>
  );
}
