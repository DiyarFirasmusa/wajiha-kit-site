import { getRouteApi } from '@tanstack/react-router';
import type { LegalLink } from '@/content/topics/licence';
import { Block } from '@/shared/components/guide/block';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import type { Locale } from '@/shared/lib/i18n/languages';

// The three legal pages draw the same small frame. A feature does not import another feature, so this is a copy
// of /licence's markup (src/features/website/licence/index.tsx): change all three together.
const route = getRouteApi('/$locale/privacy');

function LegalLinkItem({ locale, link }: { locale: Locale; link: LegalLink }) {
  return 'target' in link ? (
    <GuideLink locale={locale} target={link.target} className="source">
      {link.label}
    </GuideLink>
  ) : (
    <a href={link.href} className="source">
      {link.label}
    </a>
  );
}

/** /privacy: what this website and the kit do with your information. */
export function PrivacyPage() {
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const toc = topic.sections.map(({ id, title }) => ({ id, title }));
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <p className="legal-date">{topic.updated}</p>
      {topic.sections.map(({ id, title, paragraphs, credits, links }) => (
        <Block key={id} id={id} title={title}>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {credits.length > 0 ? (
            <ul className="credits" dir="ltr">
              {credits.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          ) : null}
          {links.length > 0 ? (
            <p className="links">
              {links.map((link) => (
                <LegalLinkItem key={link.label} locale={locale} link={link} />
              ))}
            </p>
          ) : null}
        </Block>
      ))}
    </GuideFrame>
  );
}
