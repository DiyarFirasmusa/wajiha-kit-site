import { useTranslation } from 'react-i18next';
import type { GuideLinkItem } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';
import { GuideLink } from './guide-link';

interface EntryCardsProps {
  locale: Locale;
  /** Skills or specialists: the kit's name, what it does, and a sentence that calls for it. */
  items: readonly (GuideLinkItem & { say: string })[];
  /** Keys of the cards to hide (a search that does not match them); none hidden when undefined. */
  hidden?: ReadonlySet<string>;
}

/** Cards of the kit's skills or specialists, each a link to its page. */
export function EntryCards({ locale, items, hidden }: EntryCardsProps) {
  const { t } = useTranslation();
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map(({ target, name, about, say }) => (
        <li key={name} hidden={hidden?.has(name)}>
          <GuideLink
            locale={locale}
            target={target}
            className="group/card border-border bg-surface hover:border-text/40 flex h-full flex-col gap-2 rounded-lg border p-5"
          >
            <strong className="text-text font-mono group-hover/card:underline">
              <bdi>{name}</bdi>
            </strong>
            <span className="text-muted text-sm">{about}</span>
            {say === '' ? null : (
              <span className="text-faint mt-auto flex gap-2 pt-2 text-sm">
                <em className="text-amber not-italic">{t('guideUi.say')}</em>
                <q dir="auto" className="text-text">
                  {say}
                </q>
              </span>
            )}
          </GuideLink>
        </li>
      ))}
    </ul>
  );
}
