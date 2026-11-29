import type { PageId } from './text/guide/pages';
// What the guide's content API (src/content/guide.ts) hands to route loaders: plain data, every string already in
// the page's language. Pages and the guide frame (src/shared/components/guide) read these shapes only.
import type { HookEvent } from './text/types';

export type { PageId } from './text/guide/pages';

export type GuideKind = 'skills' | 'agents' | 'rules' | 'checks';

/** Where a guide link goes: a topic page, or one skill, specialist, rule file or check. */
export type GuideTarget = { kind: 'page'; id: PageId } | { kind: GuideKind; slug: string };

/** A link with its name, and what the page is about. */
export interface GuideLinkItem {
  target: GuideTarget;
  name: string;
  about: string;
}

/** The groups of the docs tree, in order. The frame names them. */
export type TreeGroupId = 'start' | 'advanced' | GuideKind;

export interface TreeLeaf extends GuideLinkItem {
  /** Stable key, the same one the frame's `here` uses. */
  key: string;
  /** A sub-heading shown above this leaf (the skill group, the rule group). */
  under: string | undefined;
  /** Lower-cased words the tree's search matches (name, about and extra keywords). */
  search: string;
}

export interface TreeGroup {
  id: TreeGroupId;
  leaves: TreeLeaf[];
  /** Open on first render: it holds the page being read, or it is that page's kind. */
  open: boolean;
}

export interface GuideFrameData {
  /** The key of the page being read (a tree leaf key). */
  here: string;
  /** The topic page this one belongs to: itself for a topic page, "skills" for a skill. */
  section: PageId;
  sectionName: string;
  /** Guide > Skills > review. The last crumb is the page itself. */
  trail: { name: string; target: GuideTarget }[];
  title: string;
  /** true when the title is a name from the kit (review, PreToolUse): shown as a name, never split. */
  titleIsName: boolean;
  summary: string;
  previous: GuideLinkItem | undefined;
  next: GuideLinkItem | undefined;
  tree: TreeGroup[];
  /** The page's <title> label (before " | brand") and its meta description, as the live site wrote them. */
  meta: { title: string; description: string };
}

/** One of the kit's files, as the assistant reads it, rendered to HTML at build time. */
export interface SourceFile {
  /** Path in the kit's repository. */
  file: string;
  /** The short name shown beside the label (SKILL.md, references/x.md). */
  name: string;
  html: string;
}

export interface SkillListing {
  groups: {
    id: string;
    title: string;
    skills: (GuideLinkItem & { say: string; search: string })[];
  }[];
  /** create-form, shown up close on the skills page. */
  sample: { ask: string; steps: string[]; result: string[] };
}

export interface SkillEntry {
  slug: string;
  group: string;
  /** "manual": it starts only when called by name. */
  starts: 'auto' | 'manual';
  /** The project types it is switched on for; empty means every type. */
  projectTypes: string[];
  plain: string;
  why: string;
  when: string;
  needs: string | undefined;
  ask: string[];
  steps: string[];
  result: string[];
  limits: string[];
  related: GuideLinkItem[];
  mentionedBy: GuideLinkItem[];
  matches: string;
  argument: string | undefined;
  borrowed: { origin: string; licence: string } | undefined;
  /** The playbook first, then its reference files. Empty for a borrowed skill (its text is linked, not copied). */
  sources: SourceFile[];
  githubUrl: string;
}

export interface AgentListing {
  agents: (GuideLinkItem & { say: string })[];
}

export interface AgentEntry {
  slug: string;
  model: string;
  edits: boolean;
  effort: string;
  plain: string;
  why: string;
  when: string;
  ask: string;
  checks: string[];
  returns: string;
  skills: GuideLinkItem[];
  matches: string;
  tools: string[];
  source: SourceFile;
  githubUrl: string;
}

/** What a rule file's paths cover, in plain words (the page names each kind). */
export type PathKind =
  | 'source'
  | 'screen'
  | 'test'
  | 'style'
  | 'data'
  | 'settings'
  | 'docs'
  | 'code';

export interface RuleListing {
  groups: {
    id: string;
    title: string;
    rules: (GuideLinkItem & { loads: 'always' | PathKind[] })[];
  }[];
}

export interface RuleEntry {
  slug: string;
  /** The file name: performance.md. */
  file: string;
  groupTitle: string;
  /** The project types that get it; empty means every type. */
  installedFor: string[];
  why: string;
  paths: string[];
  source: SourceFile;
  githubUrl: string;
}

export interface GuardList {
  title: string;
  script: string;
  items: string[];
}

export interface Verdict {
  id: string;
  command: string;
  denied: boolean;
  /** The guard's own answer, or the line the page says when it stays silent. */
  reason: string;
  note: string;
}

/** The words of the safety-check demo, shared with the home page's copy. */
export interface GateWords {
  title: string;
  lead: string;
  commands: string;
  waiting: string;
  denied: string;
  allowed: string;
  after: string;
}

export interface CheckListing {
  moments: (GuideLinkItem & {
    event: HookEvent;
    text: string;
    effect: string;
    scripts: string[];
  })[];
  guards: GuardList[];
  gateWords: GateWords;
  verdicts: Verdict[];
  gateSteps: string[];
  limits: string[];
}

export interface CheckEntry {
  slug: string;
  event: HookEvent;
  effect: string;
  why: string;
  does: string;
  runs: {
    script: string;
    matcher: string | undefined;
    timeout: number;
    about: string;
    githubUrl: string;
  }[];
  /** PreToolUse: what its guards refuse. */
  guards: GuardList[];
  /** Stop: the final check, step by step. */
  gateSteps: string[];
}

export interface DocsHub {
  start: GuideLinkItem[];
  kinds: (GuideLinkItem & { kind: GuideKind; count: number })[];
  /** A few specialists by name, so the tall card is never empty. */
  agentNames: string[];
  more: GuideLinkItem[];
}

/** Every page of the guide by section, as /docs and the footer group them. */
export type PageIndexSections = { title: string; pages: GuideLinkItem[] }[];

/** One request, from the sentence to the link: who acts at each step, and what happens. */
export type JourneySteps = { who: string; what: string }[];

/** A topic page's own words: what its head shows. Its body's prose is read by the next calls of this API. */
export interface Topic {
  id: PageId;
  name: string;
  title: string;
  lead: string;
}
