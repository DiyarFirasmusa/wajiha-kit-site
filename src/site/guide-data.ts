// Everything a guide page needs before it is drawn: which page the address names, the kit files it shows, and its
// title, description and crumbs. Loaded on demand by guide-load.ts, so this module and the data it imports (the
// catalogue, the references, the words of every page) stay out of the bundle every page loads.
import { notFound } from '@tanstack/react-router';
import type { Locale } from './content/types.ts';
import { filesOf, guideMeta, guideRoute, type GuideRoute } from './guide.ts';
import { loadReferences } from './lib/reference.ts';

export interface GuideData {
  route: GuideRoute;
  references: Record<string, string>;
  title: string;
  description: string;
  crumbs: { name: string; href: string }[];
}

/** The page at `path` (under its language) in `locale`, with the HTML of the kit files it shows; a 404 for anything else. */
export async function loadGuideData(locale: Locale, path: string): Promise<GuideData> {
  const route = guideRoute(path);
  if (!route) {
    throw notFound();
  }
  const { title, description, crumbs } = guideMeta(locale, route);
  return { route, references: await loadReferences(filesOf(route)), title, description, crumbs };
}
