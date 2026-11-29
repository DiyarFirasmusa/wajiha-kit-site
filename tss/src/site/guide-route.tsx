// What the two guide routes share (src/routes/$.tsx for English, src/routes/$locale/$.tsx for Arabic): find the page
// the address names, load the kit files it shows, write its head, and draw it.
import { notFound } from '@tanstack/react-router'
import { DocPage } from './components/DocPage.tsx'
import { GuideBody } from './components/GuideBody.tsx'
import type { Locale } from './content/types.ts'
import { filesOf, guideMeta, guideRoute, type GuideRoute } from './guide.ts'
import { pageHead } from './head.ts'
import { loadReferences } from './lib/reference.ts'
import docsCss from './styles/entry-docs.css?url'

export interface GuideData {
  route: GuideRoute
  references: Record<string, string>
}

/** The page at `path` (under its language), with the HTML of the kit files it shows; a 404 for anything else. */
export async function loadGuide(path: string): Promise<GuideData> {
  const route = guideRoute(path)
  if (!route) throw notFound()
  return { route, references: await loadReferences(filesOf(route)) }
}

/** The head of a guide page: its title and description, the share card, the trail for search engines, its styles. */
export function guideHead(locale: Locale, data: GuideData | undefined) {
  if (!data) return {}
  const { title, description, crumbs } = guideMeta(locale, data.route)
  const head = pageHead(locale, data.route, title, description)
  const site = (import.meta.env['VITE_SITE_URL'] as string | undefined) || 'https://www.wajihakit.com'
  const trail = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ name, href }, i) => ({ '@type': 'ListItem', position: i + 1, name, item: new URL(href, site).href })),
  }
  return {
    ...head,
    links: [{ rel: 'stylesheet', href: docsCss }, ...head.links],
    scripts: [...head.scripts, { type: 'application/ld+json', children: JSON.stringify(trail).replace(/</g, '\\u003c') }],
  }
}

export function GuideView({ locale, data }: { locale: Locale; data: GuideData }) {
  return (
    <DocPage locale={locale} route={data.route} references={data.references}>
      <GuideBody locale={locale} route={data.route} />
    </DocPage>
  )
}
