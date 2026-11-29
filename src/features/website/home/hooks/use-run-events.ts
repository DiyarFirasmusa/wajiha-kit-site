import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { COMMANDS } from '../home-data';
import type { RunEvent } from './run-frames';

/** The opening run, from installing the kit to a working project, in the page language. */
export function useRunEvents(): RunEvent[] {
  const { t } = useTranslation();
  return useMemo(
    () => [
      { kind: 'user', text: t('home.runInstall') },
      {
        kind: 'tool',
        text: t('home.runSource'),
        run: COMMANDS.marketplace,
        out: COMMANDS.marketplaceOut,
      },
      {
        kind: 'tool',
        text: t('home.runInstalled'),
        run: COMMANDS.install,
        out: COMMANDS.installOut,
      },
      { kind: 'claude', text: t('home.runHello') },
      {
        kind: 'ask',
        question: t('home.runAskBuild'),
        options: [t('home.runBuildDashboard'), t('home.runBuildWebsite'), t('home.runBuildBoth')],
        picked: 0,
      },
      { kind: 'claude', text: t('home.runTellMe') },
      { kind: 'user', text: t('home.runAnswer') },
      {
        kind: 'ask',
        question: t('home.runAskDesign'),
        options: [t('home.runDesignFigma'), t('home.runDesignSite'), t('home.runDesignNone')],
        picked: 1,
      },
      {
        kind: 'ask',
        question: t('home.runAskLanguages'),
        options: [t('home.runLangArabic'), t('home.runLangEnglish'), t('home.runLangBoth')],
        picked: 2,
      },
      { kind: 'claude', text: t('home.runPlan') },
      { kind: 'visual', show: 'plan' },
      { kind: 'user', text: t('home.runYes') },
      { kind: 'visual', show: 'todo' },
      { kind: 'visual', show: 'build' },
      { kind: 'ready', title: t('home.runReadyTitle'), text: t('home.runReadyText') },
    ],
    [t],
  );
}
