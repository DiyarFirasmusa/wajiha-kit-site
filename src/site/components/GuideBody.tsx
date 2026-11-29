import type { LegalId } from '../content/guide/legal.ts';
import type { PageId } from '../content/guide/pages.ts';
import type { Locale } from '../content/types.ts';
import type { GuideRoute } from '../guide.ts';
import { AgentList } from './pages/AgentList.tsx';
import { AgentPage } from './pages/AgentPage.tsx';
import { Changelog } from './pages/Changelog.tsx';
import { Checks } from './pages/Checks.tsx';
import { Configuration } from './pages/Configuration.tsx';
import { Developers } from './pages/Developers.tsx';
import { DocsHub } from './pages/DocsHub.tsx';
import { Examples } from './pages/Examples.tsx';
import { Features } from './pages/Features.tsx';
import { GetStarted } from './pages/GetStarted.tsx';
import { Guide } from './pages/Guide.tsx';
import { HookPage } from './pages/HookPage.tsx';
import { Legal } from './pages/Legal.tsx';
import { Modes } from './pages/Modes.tsx';
import { ProjectTypes } from './pages/ProjectTypes.tsx';
import { Questions } from './pages/Questions.tsx';
import { Refactor } from './pages/Refactor.tsx';
import { RulePage } from './pages/RulePage.tsx';
import { Rules } from './pages/Rules.tsx';
import { SkillList } from './pages/SkillList.tsx';
import { SkillPage } from './pages/SkillPage.tsx';

// Each topic page's body, as the Astro site's [...path].astro mapped them.
const BODIES = {
  docs: DocsHub,
  modes: Modes,
  changelog: Changelog,
  guide: Guide,
  'get-started': GetStarted,
  skills: SkillList,
  agents: AgentList,
  features: Features,
  'project-types': ProjectTypes,
  rules: Rules,
  checks: Checks,
  configuration: Configuration,
  refactor: Refactor,
  examples: Examples,
  questions: Questions,
  developers: Developers,
} satisfies Record<Exclude<PageId, LegalId>, unknown>;
const LEGAL = new Set<PageId>(['licence', 'privacy', 'terms']);

/** The body of a guide page: a topic page, a legal page, or one skill, specialist, rule or check. */
export function GuideBody({ locale, route }: { locale: Locale; route: GuideRoute }) {
  switch (route.kind) {
    case 'page': {
      if (LEGAL.has(route.id)) {
        return <Legal locale={locale} id={route.id as LegalId} />;
      }
      const Body = BODIES[route.id as Exclude<PageId, LegalId>];
      return <Body locale={locale} />;
    }
    case 'skill':
      return <SkillPage name={route.name} locale={locale} />;
    case 'agent':
      return <AgentPage name={route.name} locale={locale} />;
    case 'rule':
      return <RulePage group={route.group} name={route.name} locale={locale} />;
    case 'hook':
      return <HookPage event={route.event} locale={locale} />;
  }
}
