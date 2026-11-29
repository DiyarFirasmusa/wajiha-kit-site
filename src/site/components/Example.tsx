import { home } from '../content/home9/home.ts';
import { journeyWords as w } from '../content/home9/showcase.ts';
import type { Locale } from '../content/types.ts';
import { SectionMark } from './SectionMark.tsx';
import { cx, v } from './util.ts';
import { WjHead } from './WjHead.tsx';

/** "How it works": six steps in two rows of Wajiha consoles, joined by one line (client/road.ts draws it). */
export function Example({ locale }: { locale: Locale }) {
  return (
    <section id="example" className="example">
      <div className="column section-head">
        <SectionMark
          locale={locale}
          part={2}
          n={4}
          of={5}
          label={locale === 'ar' ? 'كيف تعمل' : 'How it works'}
        />
        <h2>{home.example[locale]}</h2>
        <p>{w.lead[locale]}</p>
      </div>
      <ol className="column path" data-alive="" data-aim="path">
        <li className="path-track" role="presentation" aria-hidden="true">
          <i />
        </li>
        <li className="path-wave" role="presentation" aria-hidden="true" />
        {w.stops.map((stop, i) => (
          <li key={i} className="path-stop" style={v({ '--n': i })}>
            <div className="path-picture pp" aria-hidden="true">
              <WjHead locale={locale} />
              <div className="pp-body">
                {i === 0 && (
                  <>
                    <p className="pp-user">{w.rich.message[locale]}</p>
                    {w.rich.tools.map((tool, n) => (
                      <p key={n} className="pp-tool" style={v({ '--o': n })}>
                        <i>✓</i>
                        {tool[locale]}
                      </p>
                    ))}
                    <p className="pp-input">
                      <span />
                      <b>↑</b>
                    </p>
                  </>
                )}
                {i === 1 && (
                  <>
                    <p className="pp-q">{w.ask[locale]}</p>
                    <ul className="pp-options">
                      {w.options.map((option, n) => (
                        <li key={n} className={cx(n === 0 && 'is-pick')} style={v({ '--o': n })}>
                          <span dir="ltr">{n + 1}</span>
                          {option[locale]}
                        </li>
                      ))}
                    </ul>
                    <p className="pp-chip">{w.rich.langs[locale]}</p>
                  </>
                )}
                {i === 2 && (
                  <>
                    <div className="pp-map">
                      <span className="pp-node is-root">{w.rich.signIn[locale]}</span>
                      <svg viewBox="0 0 300 30" preserveAspectRatio="none">
                        <path d="M150 0 V10 M150 10 H50 V30 M150 10 V30 M150 10 H250 V30" />
                      </svg>
                      <span className="pp-nodes">
                        {w.rich.nodes.map((node, n) => (
                          <span key={n} className="pp-node" style={v({ '--o': n + 1 })}>
                            {node[locale]}
                          </span>
                        ))}
                      </span>
                    </div>
                    <p className="pp-yes">{w.start[locale]}</p>
                  </>
                )}
                {i === 3 && (
                  <>
                    <p className="pp-progress">
                      <span>
                        <i />
                      </span>
                      <b dir="ltr" />
                    </p>
                    <ul className="pp-files" dir="ltr">
                      {w.rich.files.map((file, n) => (
                        <li key={n} style={v({ '--o': n })}>
                          <i>✓</i>
                          {file}
                        </li>
                      ))}
                    </ul>
                    <p className="pp-chip">{w.rich.filesCount[locale]}</p>
                  </>
                )}
                {i === 4 && (
                  <>
                    <ul className="pp-checks">
                      {w.rich.checks.map(({ name, value }, n) => (
                        <li key={n} style={v({ '--o': n })}>
                          <i>✓</i>
                          <span>{name[locale]}</span>
                          <b dir="ltr">{value}</b>
                        </li>
                      ))}
                    </ul>
                    <p className="pp-ready">✓ {w.rich.ready[locale]}</p>
                  </>
                )}
                {i === 5 && (
                  <>
                    <div className="pp-shot">
                      <span className="pp-kpi">
                        <b>128</b>
                      </span>
                      <span className="pp-kpi">
                        <b>96%</b>
                      </span>
                      <span className="pp-bars">
                        {['45%', '70%', '55%', '90%'].map((h) => (
                          <i key={h} style={v({ '--h': h })} />
                        ))}
                      </span>
                    </div>
                    <p className="pp-q">{w.save[locale]}</p>
                    <p className="pp-buttons">
                      <span className="is-yes">{w.yes[locale]}</span>
                      <span>{w.no[locale]}</span>
                    </p>
                  </>
                )}
              </div>
            </div>
            <div className="path-label">
              <span className="path-dot" dir="ltr">
                {i + 1}
              </span>
              <strong>{stop[locale]}</strong>
              <p>{w.details[i]![locale]}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
