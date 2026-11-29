// The prose of /project-types (What can I build?) in one language: each kind of new project, what it gets, its
// tools, its own skills and its rule files, read from the kit. Loaded on demand by src/content/topics/project-types.ts.
import type { Locale } from '@/shared/lib/i18n/languages';
import { skillNames } from '../../kit/plugin';
import { profilesOf, ruleFiles } from '../../kit/plugin-details';
import { projects } from '../../text/guide/projects';
import { pick } from '../lookups';

export interface ProjectKind {
  id: string;
  name: string;
  fits: string;
  /** How you could describe it in the setup. */
  example: string;
  gets: string[];
  /** A sentence you could type later. */
  ask: string;
  stack: string[];
  /** Skills switched on for this type and not for every type: names, which are also their slugs. */
  ownSkills: string[];
  /** Its rule files besides the shared ones, by file name. */
  rules: string[];
}

/** The kit's fourth profile is for existing projects in other tools: a new project is one of the other three. */
const NEW_PROJECT_KINDS = projects.filter(({ id }) => id !== 'react');

export function buildProjectTypes(locale: Locale): ProjectKind[] {
  const special = skillNames.filter((name) => profilesOf(name).length < projects.length);
  return NEW_PROJECT_KINDS.map((project) => ({
    id: project.id,
    name: pick(project.name, locale),
    fits: pick(project.fits, locale),
    example: pick(project.example, locale),
    gets: project.gets.map((item) => pick(item, locale)),
    ask: pick(project.ask, locale),
    stack: [...project.stack],
    ownSkills: special.filter((name) => profilesOf(name).includes(project.id)),
    rules: [
      ...new Set(
        project.rules.flatMap((group) => (ruleFiles[group] ?? []).map((rule) => rule.name)),
      ),
    ],
  }));
}
