// Builds the three legal pages from src/content/text/guide/legal.ts. One builder: the pages share their shape.
import type { Locale } from '@/shared/lib/i18n/languages';
import type { PageId } from '../../guide-types';
import { REPO_URL } from '../../kit/plugin';
import {
  legal,
  updated,
  type LegalId,
  type LegalLink as LegalLinkText,
} from '../../text/guide/legal';
import type { LegalLink, LegalTopic } from '../../topics/licence';
import { pick } from '../lookups';

const LEGAL_PAGES: Record<LegalId, PageId> = {
  licence: 'licence',
  privacy: 'privacy',
  terms: 'terms',
};

function isLegalId(value: string): value is LegalId {
  return value in LEGAL_PAGES;
}

function linkOf({ label, to, kind }: LegalLinkText, locale: Locale): LegalLink {
  const name = pick(label, locale);
  switch (kind) {
    case 'repo':
      return { label: name, href: `${REPO_URL}/${to}` };
    case 'outside':
      return { label: name, href: to };
    case 'site':
      if (!isLegalId(to)) {
        throw new Error(`The legal text links to "${to}", which is not a legal page.`);
      }
      return { label: name, target: { kind: 'page', id: LEGAL_PAGES[to] } };
  }
}

export function buildLegal(id: LegalId, locale: Locale): LegalTopic {
  return {
    updated: pick(updated, locale),
    sections: legal[id].map(({ id: section, title, text, links, credits }) => ({
      id: section,
      title: pick(title, locale),
      paragraphs: text.map((paragraph) => pick(paragraph, locale)),
      credits: credits ?? [],
      links: (links ?? []).map((link) => linkOf(link, locale)),
    })),
  };
}
