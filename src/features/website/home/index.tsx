import type { Locale } from '@/shared/lib/i18n/languages';
import { Builds } from './components/builds';
import { Compare } from './components/compare';
import { Example } from './components/example';
import { Foundation } from './components/foundation';
import { GetIt } from './components/get-it';
import { Hero } from './components/hero';

/**
 * The home page: the opening part, then five numbered parts. Each part's mark says "n/5", and the header names the
 * same parts with the same numbers: when a part is added, moved or removed, change them together.
 */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <div className="home">
      <Hero locale={locale} />
      <Builds />
      <Compare />
      <Foundation />
      <Example />
      <GetIt />
    </div>
  );
}
