import { useRouterState } from '@tanstack/react-router';
import { GlobeIcon } from '@/shared/components/icons';
import { toInternalPath, toPublicPath } from '@/shared/lib/i18n/address';
import {
  LANGUAGES,
  LOCALE_COOKIE,
  otherLocales,
  swapLocaleInPath,
  type Locale,
} from '@/shared/lib/i18n/languages';

/** Remembers the visitor's choice in the cookie the "/" redirect reads. */
function rememberLanguage(target: Locale): void {
  // Set from script, so it cannot be HttpOnly; Secure whenever the page itself is on HTTPS.
  const secure = window.location.protocol === 'https:' ? '; secure' : '';
  document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax${secure}`;
}

/**
 * Plain links to the same page in every other language (one link for two languages, a short list for more):
 * crawlable, and the language is the URL. Each is a globe, named (and titled) with the language's own name
 * from LANGUAGES.
 */
export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <>
      {otherLocales(locale).map((target) => (
        <a
          key={target}
          href={toPublicPath(swapLocaleInPath(toInternalPath(pathname), target))}
          hrefLang={LANGUAGES[target].hreflang}
          lang={target}
          title={LANGUAGES[target].label}
          onClick={() => rememberLanguage(target)}
          className="border-line-strong text-text hover:border-accent hover:bg-accent/10 hover:text-accent inline-flex size-11 shrink-0 items-center justify-center rounded-md border transition-colors"
        >
          <GlobeIcon className="size-5" />
          <span className="sr-only">{LANGUAGES[target].label}</span>
        </a>
      ))}
    </>
  );
}
