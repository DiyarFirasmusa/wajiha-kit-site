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

/** Cards of the kit's skills or specialists (.cards), each a link to its page. */
export function EntryCards({ locale, items, hidden }: EntryCardsProps) {
  const { t } = useTranslation();
  return (
    <ul className="cards">
      {items.map(({ target, name, about, say }) => (
        <li key={name} hidden={hidden?.has(name)}>
          <GuideLink locale={locale} target={target} className="card">
            <strong>
              <bdi>{name}</bdi>
            </strong>
            <span>{about}</span>
            {say === '' ? null : (
              <span className="card-say">
                <em>{t('guideUi.say')}</em>
                <q dir="auto">{say}</q>
              </span>
            )}
          </GuideLink>
        </li>
      ))}
    </ul>
  );
}
