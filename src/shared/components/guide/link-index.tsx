import type { GuideLinkItem } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';
import { GuideLink } from './guide-link';

interface LinkIndexProps {
  locale: Locale;
  items: readonly GuideLinkItem[];
  /** The names are the kit's own (review, frontend-dev): shown as names, never translated or mirrored. */
  areNames?: boolean;
}

/** A list of guide pages: each name links to its page, with a line on what it is beside it. */
export function LinkIndex({ locale, items, areNames = false }: LinkIndexProps) {
  return (
    <ul>
      {items.map(({ target, name, about }) => (
        <li
          key={name}
          className="border-border grid items-baseline gap-x-6 border-t py-2.5 sm:grid-cols-3"
        >
          <GuideLink
            locale={locale}
            target={target}
            className="text-text flex min-h-11 items-center font-semibold break-words underline-offset-4 hover:underline"
          >
            {areNames ? <bdi>{name}</bdi> : name}
          </GuideLink>
          <p className="text-muted text-sm sm:col-span-2">{about}</p>
        </li>
      ))}
    </ul>
  );
}
