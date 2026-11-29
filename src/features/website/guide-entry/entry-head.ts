import type { GuideKind } from '@/content/guide';
import { publicEnv } from '@/shared/env/public-env';
import { getFixedT } from '@/shared/lib/i18n/create-i18n';
import type { Locale } from '@/shared/lib/i18n/languages';
import { breadcrumbJsonLd } from '@/shared/lib/seo/jsonld';
import { seo, type HeadParts } from '@/shared/lib/seo/seo';

/** Head for one guide entry (a skill, agent, rule file or check), from the loader's data. A 404 has none. */
export function entryHead(
  locale: Locale,
  kind: GuideKind,
  entry: { slug: string; title: string; description: string } | undefined,
): HeadParts {
  if (entry === undefined) {
    return { meta: [], links: [], scripts: [] };
  }
  const t = getFixedT(locale);
  const path = `/${kind}/${entry.slug}`;
  return seo({
    locale,
    path,
    title: entry.title,
    description: entry.description,
    jsonLd: [
      breadcrumbJsonLd(publicEnv.VITE_SITE_URL, locale, [
        { name: t('nav.home'), path: '' },
        { name: t(`nav.${kind}`), path: `/${kind}` }, // i18n-dynamic-ok: nav.skills, nav.agents, nav.rules, nav.checks
        { name: entry.title, path },
      ]),
    ],
  });
}
