// Which pages are in the sitemap: the navigation list plus every skill, agent, rule file and check of the
// kit. A page added to NAV or an entry added to the kit shows up here without anyone remembering the sitemap.
import { NAV } from '@/config/nav.config';
import type { SitemapEntry } from '@/shared/lib/seo/sitemap';
import { listGuideEntries } from './guide';

export async function siteSitemapEntries(): Promise<SitemapEntry[]> {
  const pages: SitemapEntry[] = NAV.map((item) => ({
    path: item.path,
    changefreq: item.changefreq,
    priority: item.priority,
  }));
  const entries: SitemapEntry[] = (await listGuideEntries()).map(({ kind, slug }) => ({
    path: `/${kind}/${slug}`,
    changefreq: 'monthly',
    priority: 0.5,
  }));
  return [...pages, ...entries];
}
