// The prose of /configuration (Settings) in one language: an example settings file, what each key means, and the
// whole settings and permissions files each project type starts from. Loaded on demand by
// src/content/topics/configuration.ts.
import type { Locale } from '@/shared/lib/i18n/languages';
import { templateJson } from '../../kit/reference';
import { sample, settings } from '../../text/guide/configuration';
import { projects } from '../../text/guide/projects';
import { pick } from '../lookups';
import { anchorOf } from './features';

const SHIPPED_FILES = ['wajiha-kit.json', 'settings.json'] as const;

export interface ConfigurationTopic {
  /** The example .claude/wajiha-kit.json. */
  sample: string;
  groups: { id: string; title: string; keys: { key: string; text: string }[] }[];
  /** Each project type's two starting files, as JSON text. */
  shipped: { key: string; type: string; file: string; json: string }[];
}

export function buildConfiguration(locale: Locale): ConfigurationTopic {
  return {
    sample,
    groups: settings.map(({ title, keys }) => {
      const words = pick(title, locale);
      return {
        id: anchorOf(words),
        title: words,
        keys: keys.map(([key, text]) => ({ key, text: pick(text, locale) })),
      };
    }),
    shipped: projects.flatMap(({ id, name }) =>
      SHIPPED_FILES.map((file) => ({
        key: `${id}/${file}`,
        type: pick(name, locale),
        file,
        json: templateJson(id, file),
      })),
    ),
  };
}
