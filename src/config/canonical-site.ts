// What the server needs to know about the site's URLs to redirect to the one spelling of a page that exists
// (src/shared/server/canonical-redirect.ts). Static pages come from NAV; a page with a slug needs one line here:
// the parent segment and the function that finds a slug's stored spelling (and its depths, for a deeper slug). src/routing.test.ts fails when a
// route like /$locale/<parent>/$slug has no line.
import {
  resolveAgentSlug,
  resolveCheckSlug,
  resolveRuleSlug,
  resolveSkillSlug,
  RULE_SEGMENTS,
} from '@/content/guide';
import type { CanonicalSite } from '@/shared/server/canonical-redirect';
import { PAGE_PATHS, PAGE_SEGMENTS } from './nav.config';

export const CANONICAL_SITE: CanonicalSite = {
  staticSegments: PAGE_SEGMENTS,
  pagePaths: PAGE_PATHS,
  slugRoutes: {
    skills: resolveSkillSlug,
    agents: resolveAgentSlug,
    // /rules/<group>/<name> and /rules/<group>/<variant>/<name>: the slug is the path, joined with '/'.
    rules: { segments: RULE_SEGMENTS, resolve: resolveRuleSlug },
    checks: resolveCheckSlug,
  },
};
