import type agents from '@/features/website/agents/locales/en.json';
import type changelog from '@/features/website/changelog/locales/en.json';
import type checks from '@/features/website/checks/locales/en.json';
import type configuration from '@/features/website/configuration/locales/en.json';
import type developers from '@/features/website/developers/locales/en.json';
import type docs from '@/features/website/docs/locales/en.json';
import type examples from '@/features/website/examples/locales/en.json';
import type features from '@/features/website/features/locales/en.json';
import type getStarted from '@/features/website/get-started/locales/en.json';
import type guide from '@/features/website/guide/locales/en.json';
// Types every translation key from the default-language bundles (DEFAULT_LOCALE), so a typo in a key is a
// compile error. Add one line per bundle (a new page or feature): `npm run i18n:validate` fails when a
// locales/ folder is not listed here, and `npm run typecheck` fails on a key that is not typed. The other
// languages are checked against the default one by the validator (parity, plurals, {{variables}}).
import type home from '@/features/website/home/locales/en.json';
import type licence from '@/features/website/licence/locales/en.json';
import type modes from '@/features/website/modes/locales/en.json';
import type privacy from '@/features/website/privacy/locales/en.json';
import type projectTypes from '@/features/website/project-types/locales/en.json';
import type questions from '@/features/website/questions/locales/en.json';
import type refactor from '@/features/website/refactor/locales/en.json';
import type rules from '@/features/website/rules/locales/en.json';
import type skills from '@/features/website/skills/locales/en.json';
import type terms from '@/features/website/terms/locales/en.json';
import type guideUi from '@/shared/components/guide/locales/en.json';
import type shared from '@/shared/locales/en.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: {
      translation: typeof shared &
        typeof guideUi &
        typeof home &
        typeof docs &
        typeof modes &
        typeof changelog &
        typeof guide &
        typeof getStarted &
        typeof skills &
        typeof agents &
        typeof features &
        typeof projectTypes &
        typeof rules &
        typeof checks &
        typeof configuration &
        typeof refactor &
        typeof examples &
        typeof questions &
        typeof developers &
        typeof licence &
        typeof privacy &
        typeof terms;
    };
  }
}
