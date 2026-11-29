import type { GuideFrameData, GuideKind } from '@/content/guide-types';
import { publicEnv } from '@/shared/env/public-env';
import { getFixedT } from '@/shared/lib/i18n/create-i18n';
import type { Locale } from '@/shared/lib/i18n/languages';
import { breadcrumbJsonLd } from '@/shared/lib/seo/jsonld';
import { seo, type HeadParts } from '@/shared/lib/seo/seo';

/**
 * Head for one guide entry (a skill, agent, rule file or check), from the loader's data: the live site's title
 * ("review: Skills | Wajiha Kit") and description, and the Guide > Skills > review trail. A 404 has none.
 */
export function entryHead(
  locale: Locale,
  kind: GuideKind,
  data: { slug: string; frame: Pick<GuideFrameData, 'meta' | 'title'> } | undefined,
): HeadParts {
  if (data === undefined) {
    return { meta: [], links: [], scripts: [] };
  }
  const t = getFixedT(locale);
  const path = `/${kind}/${data.slug}`;
  return seo({
    locale,
    path,
    title: data.frame.meta.title,
    description: data.frame.meta.description,
    type: 'article',
    jsonLd: [
      breadcrumbJsonLd(publicEnv.VITE_SITE_URL, locale, [
        { name: t('nav.docs'), path: '/docs' },
        { name: t(`nav.${kind}`), path: `/${kind}` }, // i18n-dynamic-ok: nav.skills, nav.agents, nav.rules, nav.checks
        { name: data.frame.title, path },
      ]),
    ],
  });
}
