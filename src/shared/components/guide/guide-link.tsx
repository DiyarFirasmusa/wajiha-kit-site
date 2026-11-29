import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import type { PageRoute } from '@/config/nav.config';
import type { GuideTarget, PageId } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The route of each topic page: a page the guide lists without a route fails `npm run typecheck` here. */
const PAGE_ROUTES = {
  docs: '/$locale/docs',
  modes: '/$locale/modes',
  changelog: '/$locale/changelog',
  guide: '/$locale/guide',
  'get-started': '/$locale/get-started',
  skills: '/$locale/skills',
  agents: '/$locale/agents',
  features: '/$locale/features',
  'project-types': '/$locale/project-types',
  rules: '/$locale/rules',
  checks: '/$locale/checks',
  configuration: '/$locale/configuration',
  refactor: '/$locale/refactor',
  examples: '/$locale/examples',
  questions: '/$locale/questions',
  developers: '/$locale/developers',
  licence: '/$locale/licence',
  privacy: '/$locale/privacy',
  terms: '/$locale/terms',
} as const satisfies Record<PageId, PageRoute>;

interface GuideLinkProps {
  locale: Locale;
  target: GuideTarget;
  className?: string;
  children: ReactNode;
}

/**
 * A link to a guide page (a topic page, a skill, a specialist, a rule file or a check), with its typed route.
 * The router marks the link to the page being read with aria-current="page" and data-status="active". */
export function GuideLink({ locale, target, className, children }: GuideLinkProps) {
  const shared = { className, children };
  switch (target.kind) {
    case 'page':
      return <Link to={PAGE_ROUTES[target.id]} params={{ locale }} {...shared} />;
    case 'skills':
      return (
        <Link to="/$locale/skills/$skill" params={{ locale, skill: target.slug }} {...shared} />
      );
    case 'agents':
      return (
        <Link to="/$locale/agents/$agent" params={{ locale, agent: target.slug }} {...shared} />
      );
    case 'rules': {
      // A rule's slug is its path: "website/performance" or "dashboard/next/routing".
      const [group = '', second = '', third] = target.slug.split('/');
      return third === undefined ? (
        <Link
          to="/$locale/rules/$group/$name"
          params={{ locale, group, name: second }}
          {...shared}
        />
      ) : (
        <Link
          to="/$locale/rules/$group/$variant/$name"
          params={{ locale, group, variant: second, name: third }}
          {...shared}
        />
      );
    }
    case 'checks':
      return (
        <Link to="/$locale/checks/$check" params={{ locale, check: target.slug }} {...shared} />
      );
  }
}
