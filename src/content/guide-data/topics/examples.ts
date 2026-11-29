// The prose of /examples (What can I say?) in one language: wishes grouped by kind, each with the sentence to type
// and the skills that answer it, and the example projects in the kit. Loaded on demand by src/content/topics/examples.ts.
import type { Locale } from '@/shared/lib/i18n/languages';
import { REPO_URL } from '../../kit/plugin';
import { exampleProjects, recipes } from '../../text/guide/examples';
import { pick } from '../lookups';
import { anchorOf } from './features';

export interface ExamplesTopic {
  recipes: {
    id: string;
    title: string;
    /** `skills` are kit names, which are also their slugs; empty when a plain request is enough. */
    items: { want: string; say: string; skills: string[] }[];
  }[];
  projects: { name: string; text: string; href: string }[];
}

export function buildExamples(locale: Locale): ExamplesTopic {
  return {
    recipes: recipes.map(({ title, items }) => {
      const words = pick(title, locale);
      return {
        id: anchorOf(words),
        title: words,
        items: items.map(({ want, say, skills }) => ({
          want: pick(want, locale),
          say: pick(say, locale),
          skills: [...skills],
        })),
      };
    }),
    projects: Object.entries(exampleProjects).map(([name, text]) => ({
      name,
      text: pick(text, locale),
      href: `${REPO_URL}/tree/main/examples/${name}`,
    })),
  };
}
