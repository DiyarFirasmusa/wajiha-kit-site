import { useTranslation } from 'react-i18next';
import type { ConsoleLabels } from '@/shared/components/console/types';

/** The words of Wajiha's console, in the page language. */
export function useConsoleLabels(): ConsoleLabels {
  const { t } = useTranslation();
  return {
    name: t('home.consoleName'),
    alone: t('home.consoleClaude'),
    ready: t('home.consoleReady'),
    working: t('home.consoleWorking'),
    failed: t('home.consoleFailed'),
    changes: t('home.consoleChanges'),
    write: t('home.consoleWrite'),
    checks: t('home.consoleChecks'),
    send: t('home.consoleSend'),
  };
}
