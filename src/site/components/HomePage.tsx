import { useEffect } from 'react';
import { startSiteScripts } from '../client/app.ts';
import type { Locale } from '../content/types.ts';
import { Builds } from './Builds.tsx';
import { Compare } from './Compare.tsx';
import { Example } from './Example.tsx';
import { Foundation } from './Foundation.tsx';
import { GetIt } from './GetIt.tsx';
import { Header } from './Header.tsx';
import { Hero } from './Hero.tsx';
import { SiteFooter } from './SiteFooter.tsx';

/** The home page in one language: the same parts, in the same order, as the Astro site's Home.astro. */
export function HomePage({ locale, path }: { locale: Locale; path: string }) {
  // The page's scripts start once React has put it in the document, and stop when it goes away.
  useEffect(() => {
    const page = new AbortController();
    startSiteScripts(page.signal);
    return () => page.abort();
  }, [locale]);
  return (
    <>
      <Header locale={locale} route={{ kind: 'home' }} path={path} />
      <main id="content" className="home" tabIndex={-1}>
        <Hero locale={locale} />
        <Builds locale={locale} />
        <Compare locale={locale} />
        <Foundation locale={locale} n={3} of={5} />
        <Example locale={locale} />
        <GetIt locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
