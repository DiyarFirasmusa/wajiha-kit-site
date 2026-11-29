import type { GuideLinkItem } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';
import { GuideLink } from './guide-link';

interface LinkIndexProps {
  locale: Locale;
  items: readonly GuideLinkItem[];
  /** The names are the kit's own (review, frontend-dev): shown as names, never translated or mirrored. */
  areNames?: boolean;
}

/** A list of guide pages (.index): each name links to its page, with a line on what it is beside it. */
export function LinkIndex({ locale, items, areNames = false }: LinkIndexProps) {
  return (
    <ul className="index">
      {items.map(({ target, name, about }) => (
        <li key={name}>
          <GuideLink locale={locale} target={target}>
            {areNames ? <bdi>{name}</bdi> : name}
          </GuideLink>
          <p>{about}</p>
        </li>
      ))}
    </ul>
  );
}
