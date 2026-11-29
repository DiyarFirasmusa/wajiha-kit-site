import { legal, updated, type LegalId } from '../../content/guide/legal.ts';
import type { Locale } from '../../content/types.ts';
import { pageUrl } from '../../lib/links.ts';
import { REPO_URL } from '../../lib/plugin.ts';
import { Block } from '../guide/blocks.tsx';

export function Legal({ locale, id }: { locale: Locale; id: LegalId }) {
  const href = (kind: 'repo' | 'outside' | 'site', to: string): string =>
    kind === 'repo' ? `${REPO_URL}/${to}` : kind === 'site' ? pageUrl(locale, to as LegalId) : to;
  return (
    <>
      <p className="legal-date">{updated[locale]}</p>
      {legal[id].map(({ id: section, title, text, links, credits }) => (
        <Block key={section} id={section} title={title[locale]}>
          {text.map((paragraph, i) => (
            <p key={i}>{paragraph[locale]}</p>
          ))}
          {credits && (
            <ul className="credits" dir="ltr">
              {credits.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          )}
          {links && (
            <p className="links">
              {links.map(({ label, to, kind }, i) => (
                <a key={i} className="source" href={href(kind, to)}>
                  {label[locale]}
                </a>
              ))}
            </p>
          )}
        </Block>
      ))}
    </>
  );
}
