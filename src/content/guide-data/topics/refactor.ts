// Builds /refactor from src/content/text/guide/refactor.ts and the guide's shared copy (the commands).
import type { Locale } from '@/shared/lib/i18n/languages';
import { REPO_URL } from '../../kit/plugin';
import { rescue } from '../../text/guide/refactor';
import { content } from '../../text/index';
import type { RefactorTopic } from '../../topics/refactor';
import { pick } from '../lookups';

export function buildRefactor(locale: Locale): RefactorTopic {
  const { steps, note } = content[locale].refactor;
  return {
    steps: steps.map(([command, text]) => ({ command, text })),
    measures: rescue.measures.map((item) => pick(item, locale)),
    phases: rescue.phaseList.map((item) => pick(item, locale)),
    note,
    exampleUrl: `${REPO_URL}/tree/main/examples/refactor-legacy`,
    skill: { kind: 'skills', slug: 'refactor-mode' },
  };
}
