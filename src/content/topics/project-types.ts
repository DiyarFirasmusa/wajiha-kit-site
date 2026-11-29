import type { Locale } from '@/shared/lib/i18n/languages';
import type { ProjectKind } from '../guide-data/topics/project-types';

/** The kinds of new project, for /project-types, in the page language. Its words load on demand, so they stay out of the entry script. */
export async function getProjectTypes(locale: Locale): Promise<ProjectKind[]> {
  const { buildProjectTypes } = await import('../guide-data/topics/project-types');
  return buildProjectTypes(locale);
}
