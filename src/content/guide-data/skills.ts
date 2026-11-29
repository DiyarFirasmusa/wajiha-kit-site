// The skills list and one skill's page, from the guide's words (src/content/text) and the kit's facts.
import type { Locale } from '@/shared/lib/i18n/languages';
import type { SkillEntry, SkillListing } from '../guide-types';
import { manualSkills } from '../kit/plugin';
import { profilesOf } from '../kit/plugin-details';
import { loadReferences, skillReference } from '../kit/reference';
import { skillGroups } from '../text/catalogue';
import { projects } from '../text/guide/projects';
import { skillPurpose } from '../text/guide/purpose';
import { skillGuides } from '../text/guide/skills/index';
import { agentLink, githubBlob, need, pick, skillLink } from './lookups';

const SAMPLE = 'create-form';

export function buildSkillListing(locale: Locale): SkillListing {
  const sample = need(skillGuides[SAMPLE], `skill guide for ${SAMPLE}`);
  return {
    groups: skillGroups.map(({ title, skills }) => ({
      id: title.en.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: pick(title, locale),
      skills: Object.entries(skills).map(([slug, about]) => {
        const guide = need(skillGuides[slug], `skill guide for ${slug}`);
        const say = guide.ask[0];
        return {
          target: { kind: 'skills', slug },
          name: slug,
          about: pick(about, locale),
          say: say ? pick(say, locale) : '',
          search: [
            slug,
            pick(title, locale),
            pick(about, locale),
            ...guide.ask.map((ask) => pick(ask, locale)),
          ]
            .join(' ')
            .toLowerCase(),
        };
      }),
    })),
    sample: {
      ask: pick(need(sample.ask[0], `an example request for ${SAMPLE}`), locale),
      steps: sample.steps.map((step) => pick(step, locale)),
      result: sample.result.map((item) => pick(item, locale)),
    },
  };
}

const PLUGIN = 'plugins/wajiha-kit';

/** One skill's page, with the HTML of its kit files; undefined for a slug that names no skill. */
export async function buildSkill(slug: string, locale: Locale): Promise<SkillEntry | undefined> {
  const reference = skillReference[slug];
  const guide = skillGuides[slug];
  if (reference === undefined || guide === undefined) {
    return undefined;
  }
  const purpose = need(skillPurpose[slug], `skillPurpose entry for ${slug}`);
  const group = need(
    skillGroups.find(({ skills }) => slug in skills),
    `skill group for ${slug}`,
  );
  const on = profilesOf(slug);
  const files = reference.borrowed ? [] : reference.files.map((file) => `${PLUGIN}/${file}`);
  const html = await loadReferences(files);
  return {
    slug,
    group: pick(group.title, locale),
    starts: manualSkills.has(slug) ? 'manual' : 'auto',
    projectTypes:
      on.length === projects.length
        ? []
        : projects.filter(({ id }) => on.includes(id)).map((project) => pick(project.name, locale)),
    plain: pick(guide.plain, locale),
    why: pick(purpose.why, locale),
    when: pick(purpose.when, locale),
    needs: guide.needs ? pick(guide.needs, locale) : undefined,
    ask: guide.ask.map((ask) => pick(ask, locale)),
    steps: guide.steps.map((step) => pick(step, locale)),
    result: guide.result.map((item) => pick(item, locale)),
    limits: guide.limits.map((item) => pick(item, locale)),
    related: guide.related.map((other) => skillLink(other, locale)),
    mentionedBy: reference.mentionedBy.map((agent) => agentLink(agent, locale)),
    matches: reference.matches,
    argument: reference.argument,
    borrowed: reference.borrowed,
    sources: files.map((file) => ({
      file,
      name: file.replace(`${PLUGIN}/skills/${slug}/`, ''),
      html: need(html[file], `HTML for ${file}`),
    })),
    githubUrl: githubBlob(`${PLUGIN}/skills/${slug}/SKILL.md`),
  };
}
