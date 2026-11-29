import { visualWords as vw, type ChatEvent as Event } from '../content/home9/chat.ts';
import type { Locale } from '../content/types.ts';
import { cx, v } from './util.ts';

/** One step of the opening run: your message, Claude's line, a tool, a question, a picture, the finished project. */
export function ChatEvent({ locale, event }: { locale: Locale; event: Event }) {
  const say = (text: string | { en: string; ar: string } | undefined) =>
    typeof text === 'string' ? text : text?.[locale];
  switch (event.kind) {
    case 'user':
      return (
        <div className="ce ce-user" data-ev="user">
          <p
            className={cx(event.command && 'is-command')}
            dir={event.command ? 'ltr' : 'auto'}
            data-say=""
          >
            {say(event.text)}
          </p>
        </div>
      );
    case 'claude':
      return (
        <div className="ce ce-claude" data-ev="claude">
          <i className="ce-spark" aria-hidden="true">
            ✻
          </i>
          <p>
            {(say(event.text) ?? '').split(' ').map((word, i) => (
              <span key={i} className="ce-w" style={v({ '--w': i })}>
                {`${word} `}
              </span>
            ))}
          </p>
        </div>
      );
    case 'tool':
      return (
        <div className={cx('ce ce-tool', event.mark && `is-${event.mark}`)} data-ev="tool">
          <i className="ce-tool-icon" aria-hidden="true">
            {event.mark === 'bad' ? '✕' : '✓'}
          </i>
          <p>
            {say(event.text)}
            {event.detail && <small>{say(event.detail)}</small>}
            {event.run && (
              <code className="ce-run" dir="ltr">
                <span>$ {event.run}</span>
                {event.out && <span className="ce-out">{event.out}</span>}
              </code>
            )}
          </p>
          <i className="ce-chevron" aria-hidden="true">
            ›
          </i>
        </div>
      );
    case 'ask':
      return (
        <div className="ce ce-ask" data-ev="ask">
          <p className="ce-question">{say(event.question)}</p>
          <ol>
            {event.options.map((option, i) => (
              <li key={i} className={cx(i === event.picked && 'is-pick')} style={v({ '--o': i })}>
                <span className="ce-key" dir="ltr">
                  {i + 1}
                </span>
                <span>{say(option)}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    case 'visual':
      if (event.show === 'plan') {
        return (
          <div className="ce ce-visual is-plan" data-ev="visual">
            <p className="cv-head">
              <i aria-hidden="true">✻</i> {vw.plan[locale]} <span>{vw.drawn[locale]}</span>
            </p>
            <div className="cv-map" aria-hidden="true">
              <span className="cv-node is-root" style={v({ '--d': 0 })}>
                {vw.signIn[locale]}
              </span>
              <svg className="cv-links" viewBox="0 0 300 40" preserveAspectRatio="none">
                <path d="M150 0 V14 M150 14 H50 V40 M150 14 V40 M150 14 H250 V40" />
              </svg>
              <span className="cv-row">
                {vw.pages.map((page, i) => (
                  <span key={i} className="cv-node" style={v({ '--d': i + 1 })}>
                    {page[locale]}
                  </span>
                ))}
              </span>
            </div>
            <p className="cv-chips">
              {vw.chips.map((chip, i) => (
                <span key={i} style={v({ '--d': i + 4 })}>
                  {chip[locale]}
                </span>
              ))}
            </p>
          </div>
        );
      }
      if (event.show === 'todo') {
        return (
          <div className="ce ce-visual is-todo" data-ev="visual">
            <p className="cv-head">
              <i aria-hidden="true">✻</i> {vw.todo[locale]} <b className="cv-count" dir="ltr" />
            </p>
            <ul className="cv-tasks">
              {vw.tasks.map((task, i) => (
                <li key={i} style={v({ '--d': i })}>
                  <i aria-hidden="true" />
                  {task[locale]}
                </li>
              ))}
            </ul>
          </div>
        );
      }
      return (
        <div className="ce ce-visual is-build" data-ev="visual">
          <p className="cv-head">
            <i className="is-busy" aria-hidden="true">
              ✻
            </i>{' '}
            {vw.build[locale]} <b className="cv-percent" dir="ltr" />
          </p>
          <span className="cv-bar" aria-hidden="true">
            <i />
          </span>
          <ul className="cv-files" dir="ltr">
            {vw.files.map((file, i) => (
              <li key={i} style={v({ '--d': i })}>
                <i aria-hidden="true">✓</i>
                {file}
              </li>
            ))}
          </ul>
          <p className="cv-counts">
            {vw.counts.map((count, i) => (
              <span key={i} style={v({ '--d': i + 5 })}>
                {count[locale]}
              </span>
            ))}
          </p>
        </div>
      );
    case 'ready':
      return (
        <div className="ce ce-ready is-rich" data-ev="ready">
          <p className="cv-head">
            <i aria-hidden="true">✻</i> {say(event.title)}{' '}
            <span className="ce-open" dir="ltr">
              localhost:5173
            </span>
          </p>
          <div className="cv-dash" aria-hidden="true">
            <div className="cv-kpis">
              {vw.kpis.map(({ label, value, trend }, i) => (
                <span key={i} style={v({ '--d': i })}>
                  <small>{label[locale]}</small>
                  <b dir="ltr">{value}</b>
                  <em dir="ltr">{trend}</em>
                </span>
              ))}
            </div>
            <div className="cv-chart">
              {[42, 58, 50, 74, 66, 88, 96].map((h, i) => (
                <span key={i} style={v({ '--h': `${h}%`, '--d': i })}>
                  <i />
                  <small>{vw.week[i]?.[locale]}</small>
                </span>
              ))}
            </div>
            <ul className="cv-table">
              {vw.rows.map(({ who, what, state, tone }, i) => (
                <li key={i} style={v({ '--d': i })}>
                  <span>{who[locale]}</span>
                  <span>{what[locale]}</span>
                  <b className={`is-${tone}`}>{state[locale]}</b>
                </li>
              ))}
            </ul>
          </div>
          <p className="cv-report">
            <i aria-hidden="true">✓</i> {vw.report[locale]} · <small>{say(event.text)}</small>
          </p>
        </div>
      );
    default:
      return null;
  }
}
