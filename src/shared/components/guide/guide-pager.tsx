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

const caption = 'text-faint font-mono text-xs tracking-wider uppercase';

/** Previous and next in the same list (the guide's pages, or the skills, or the rules...). */
export function GuidePager({ locale, previous, next, sectionName }: GuidePagerProps) {
  const { t } = useTranslation();
  return (
    <nav
      aria-label={t('guideUi.pagerLabel')}
      className="border-border bg-surface mt-10 flex flex-wrap items-center justify-between gap-3 rounded-md border px-4 py-2.5"
    >
      {previous === undefined ? (
        <p className="flex min-h-11 items-center gap-3">
          <span className={caption}>{t('guideUi.whereYouAre')}</span>
          <bdi className="text-text font-semibold">{sectionName}</bdi>
        </p>
      ) : (
        <GuideLink
          locale={locale}
          target={previous.target}
          className="flex min-h-11 items-center gap-3 hover:underline"
        >
          <span className={caption}>{t('guideUi.previous')}</span>
          <bdi className="text-text font-semibold">{previous.name}</bdi>
        </GuideLink>
      )}
      {next === undefined ? null : (
        <GuideLink
          locale={locale}
          target={next.target}
          className="border-text/40 hover:border-text ms-auto flex min-h-11 items-center gap-3 rounded-sm border px-4"
        >
          <span className={caption}>{t('guideUi.next')}</span>
          <bdi className="text-text font-semibold">{next.name}</bdi>
        </GuideLink>
      )}
    </nav>
  );
}
