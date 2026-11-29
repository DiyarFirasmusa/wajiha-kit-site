import { buildChanges } from '../content/home9/console.ts';
import { home } from '../content/home9/home.ts';
import { showcase } from '../content/home9/showcase.ts';
import type { Locale } from '../content/types.ts';
import { Console } from './Console.tsx';
import { GetMini } from './GetMini.tsx';
import { SectionMark } from './SectionMark.tsx';
import { Showpiece } from './Showpiece.tsx';
import { v } from './util.ts';

// A small sign for each thing you get, in the order of the features of each kind.
const icons: Record<string, string[]> = {
  website: ['◔', '⌕', '⤴', 'ع'],
  dashboard: ['☰', '✓', '⚿', '▥'],
  fullstack: ['⧉', '▣', '⇄', '◐'],
};

export function Builds({ locale }: { locale: Locale }) {
  return (
    <section id="builds" className="builds" data-kinds="">
      <div className="column section-head">
        <SectionMark
          locale={locale}
          part={0}
          n={1}
          of={5}
          label={locale === 'ar' ? 'ماذا تبني' : 'What you can build'}
        />
        <h2>{home.builds.title[locale]}</h2>
        <p>{home.builds.lead[locale]}</p>
      </div>
      <div className="column show" data-alive="" data-aim="gets">
        <div className="show-tabs" role="tablist" aria-label={home.builds.title[locale]}>
          {showcase.map(({ id, tab }, i) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-controls={`kind-${id}`}
              aria-selected={i === 0 ? 'true' : 'false'}
              tabIndex={i === 0 ? 0 : -1}
              data-kind-tab={i}
            >
              {tab[locale]}
            </button>
          ))}
        </div>
        {showcase.map(({ id, title, text, features, url, say }, i) => (
          <div
            key={id}
            className="show-panel"
            role="tabpanel"
            tabIndex={0}
            id={`kind-${id}`}
            aria-labelledby={`tab-${id}`}
            data-kind={i}
            data-hidden={i > 0 ? '' : undefined}
          >
            <div className="show-words">
              <h3>{title[locale]}</h3>
              <p>{text[locale]}</p>
              <ul className="show-gets is-rich" data-hub="">
                {features.map(({ name, text: line }, n) => (
                  <li key={n} style={v({ '--n': n })} data-n={n + 1} tabIndex={0}>
                    <i aria-hidden="true">{icons[id]?.[n] ?? '✓'}</i>
                    <b>{name[locale]}</b>
                    <span>{line[locale]}</span>
                    <GetMini locale={locale} kind={id} n={n} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="show-picture" aria-hidden="true">
              <Console locale={locale} ask={say[locale]} changes={buildChanges[id]}>
                <div className="browser">
                  <div className="browser-bar">
                    <span className="chat-lights">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="browser-url" dir="ltr">
                      {url}
                    </span>
                  </div>
                  <div className="browser-page">
                    <Showpiece locale={locale} kind={id} />
                  </div>
                </div>
              </Console>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
