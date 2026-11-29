import { useTranslation } from 'react-i18next';
import type { GuideLinkItem } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';
import { GuideLink } from './guide-link';

interface GuidePagerProps {
  locale: Locale;
  previous: GuideLinkItem | undefined;
  next: GuideLinkItem | undefined;
  /** Said where there is no previous page: the section you are in. */
  sectionName: string;
}

/** Previous and next in the same list (the guide's pages, or the skills, or the rules...): the live site's .pager. */
export function GuidePager({ locale, previous, next, sectionName }: GuidePagerProps) {
  const { t } = useTranslation();
  return (
    <nav className="pager" aria-label={t('guideUi.pagerLabel')}>
      {previous === undefined ? (
        <p className="pager-here">
          <span>{t('guideUi.whereYouAre')}</span>
          <bdi>{sectionName}</bdi>
        </p>
      ) : (
        <GuideLink locale={locale} target={previous.target}>
          <span>{t('guideUi.previous')}</span>
          <bdi>{previous.name}</bdi>
        </GuideLink>
      )}
      {next === undefined ? null : (
        <GuideLink locale={locale} target={next.target} className="pager-next">
          <span>{t('guideUi.next')}</span>
          <bdi>{next.name}</bdi>
        </GuideLink>
      )}
    </nav>
  );
}
