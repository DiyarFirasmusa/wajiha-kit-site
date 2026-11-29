// Which guide page an address names, and what that page needs: its title and description for the head, its trail of
// crumbs, and the kit files it shows. Shared by the English (src/routes/$.tsx) and Arabic (src/routes/$locale/$.tsx) routes.
import { agents, skillGroups } from './content/catalogue.ts';
import { PAGES, SECTIONS, type PageId } from './content/guide/pages.ts';
import { ruleGuides } from './content/guide/rules.ts';
import { content } from './content/index.ts';
import type { HookEvent, Locale } from './content/types.ts';
import { agentUrl, hookUrl, pageUrl, routeUrl, ruleUrl, skillUrl } from './lib/links.ts';
import { hookEvents, ruleGroups } from './lib/plugin.ts';
import { skillReference } from './lib/reference.ts';
import { allRoutes, routePath, type Route } from './lib/routes.ts';

export type GuideRoute = Exclude<Route, { kind: 'home' }>;

const byPath = new Map<string, GuideRoute>(
  allRoutes()
    .filter((route): route is GuideRoute => route.kind !== 'home')
    .map((route) => [routePath(route), route]),
);

/** The guide page at a path under its language ("docs/", "skills/review/"), or undefined. */
export const guideRoute = (path: string): GuideRoute | undefined =>
  byPath.get(path.replace(/^\/+/, '').replace(/\/?$/, '/'));

/** Every guide address in one language, for the sitemap. */
export const guidePaths = (locale: Locale): string[] =>
  [...byPath.values()].map((route) => routeUrl(locale, route));

const PARENT = { skill: 'skills', agent: 'agents', rule: 'rules', hook: 'checks' } as const;
export const parentOf = (route: GuideRoute): PageId =>
  route.kind === 'page' ? route.id : PARENT[route.kind];

/** The pages of this kind, in their order: the pager walks them and the side lists them. */
export interface Sibling {
  key: string;
  name: string;
  /** Tells two of the same name apart. */
  among?: string;
  href: string;
  about: string;
}

export function siblingsOf(locale: Locale, route: GuideRoute): Sibling[] {
  const copy = content[locale];
  switch (route.kind) {
    case 'page':
      return SECTIONS.flatMap(({ pages }) => pages).map((id) => ({
        key: id,
        name: PAGES[id].name[locale],
        href: pageUrl(locale, id),
        about: PAGES[id].lead[locale],
      }));
    case 'skill':
      return skillGroups.flatMap(({ skills }) =>
        Object.entries(skills).map(([name, what]) => ({
          key: name,
          name,
          href: skillUrl(locale, name),
          about: what[locale],
        })),
      );
    case 'agent':
      return Object.entries(agents).map(([name, what]) => ({
        key: name,
        name,
        href: agentUrl(locale, name),
        about: what[locale],
      }));
    case 'rule':
      return ruleGroups.flatMap(({ group, names }) =>
        names.map((name) => ({
          key: `${group}/${name}`,
          name,
          among: copy.rules.groups[group] ?? group,
          href: ruleUrl(locale, group, name),
          about: ruleGuides[`${group}/${name}`]![locale],
        })),
      );
    case 'hook':
      return (Object.keys(copy.session.events) as HookEvent[])
        .filter((event) => hookEvents.includes(event))
        .map((event) => ({
          key: event,
          name: event,
          href: hookUrl(locale, event),
          about: copy.session.events[event][0],
        }));
  }
}

export const keyOf = (route: GuideRoute): string =>
  route.kind === 'page'
    ? route.id
    : route.kind === 'rule'
      ? `${route.group}/${route.name}`
      : route.kind === 'hook'
        ? route.event
        : route.name;

/** The title, description and crumbs of a guide page, as the Astro site's DocPage worked them out. */
export function guideMeta(locale: Locale, route: GuideRoute) {
  const parent = parentOf(route);
  const info = PAGES[parent];
  const siblings = siblingsOf(locale, route);
  const at = siblings.findIndex((sibling) => sibling.key === keyOf(route));
  const here = siblings[at];
  if (!here) {
    throw new Error(`No ${route.kind} named "${keyOf(route)}" in the list of ${parent} pages.`);
  }
  const detail = route.kind !== 'page';
  const summary = here.about;
  const label = detail
    ? `${here.name}: ${info.name[locale]}${here.among ? ` (${here.among})` : ''}`
    : info.name[locale];
  // The site's name in the language of the page, so an Arabic title never starts or ends with a Latin brand.
  const brand = locale === 'ar' ? 'واجهة' : 'Wajiha Kit';
  // A short description is padded with the page's place in the guide, so it is never a bare tagline.
  const ended = summary ? summary.trim().replace(/[.؟?!:]*$/u, '.') : '';
  const padded =
    summary && summary.length < 70
      ? locale === 'ar'
        ? `${ended} من دليل ${brand}، قسم ${info.name[locale]}.`
        : `${ended} Part of the ${brand} guide: ${info.name[locale]}.`
      : summary;
  const description =
    padded.length > 160 ? `${padded.slice(0, 157).replace(/\s+\S*$/, '')}…` : padded;
  const crumbs = [
    ...(parent !== 'docs'
      ? [{ name: PAGES.docs.name[locale], href: pageUrl(locale, 'docs') }]
      : []),
    ...(detail ? [{ name: info.name[locale], href: pageUrl(locale, parent) }] : []),
    { name: detail ? here.name : info.name[locale], href: here.href },
  ];
  return { title: `${label} | ${brand}`, description, crumbs, siblings, at };
}

/** The kit files a page shows in its folds (components/guide/blocks.tsx, Source). */
export function filesOf(route: GuideRoute): string[] {
  switch (route.kind) {
    case 'skill':
      return (skillReference[route.name]?.files ?? []).map((file) => `plugins/wajiha-kit/${file}`);
    case 'agent':
      return [`plugins/wajiha-kit/agents/${route.name}.md`];
    case 'rule':
      return [`plugins/wajiha-kit/templates/${route.group}/rules/${route.name}`];
    case 'page':
      if (route.id === 'changelog') {
        return ['CHANGELOG.md'];
      }
      if (route.id === 'modes') {
        return [
          'plugins/wajiha-kit/output-styles/frontend-report.md',
          'plugins/wajiha-kit/output-styles/audit-report.md',
        ];
      }
      return [];
    default:
      return [];
  }
}
