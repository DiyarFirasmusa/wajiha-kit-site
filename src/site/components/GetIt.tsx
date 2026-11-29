import { floats as fl } from '../content/home9/floats.ts';
import { installWords as w } from '../content/home9/showcase.ts';
import { installFlow, installMessage, needs } from '../content/home9/start.ts';
import type { Locale } from '../content/types.ts';
import { SectionMark } from './SectionMark.tsx';
import { WjHead } from './WjHead.tsx';

const isolates = new RegExp('[⁦⁩]', 'g');

/** "Start": the two steps, and the message to copy into Claude (client/copy-button.ts). */
export function GetIt({ locale }: { locale: Locale }) {
  const message = installMessage[locale];
  // The message is one line of words and then the commands: each command is shown as a line of code, left to right.
  const lines = message.split(String.fromCharCode(10)).map((line) => {
    const text = line.replace(isolates, '');
    return {
      text: text.startsWith('claude plugin') ? text : line,
      command: text.startsWith('claude plugin'),
    };
  });
  return (
    <section id="install" className="get-it">
      <div className="column start-split" data-alive="" data-aim="copy">
        <div className="start-side">
          <SectionMark
            locale={locale}
            part={3}
            n={5}
            of={5}
            label={locale === 'ar' ? 'ابدأ' : 'Start'}
          />
          <h2>{w.title[locale]}</h2>
          <p className="start-lead">{w.lead[locale]}</p>
          <ol className="start-line">
            <li className="start-line-track" role="presentation" aria-hidden="true">
              <i />
            </li>
            {installFlow.map(({ title, text }, i) => (
              <li key={i}>
                <span className="start-line-dot">{i + 1}</span>
                <h3>{title[locale]}</h3>
                <p>{text[locale]}</p>
                {i === 0 && needs[0]?.link && (
                  <p>
                    <a href={needs[0].link}>{needs[0].linkLabel[locale]}</a>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="start-stage">
          <div className="float-card is-a is-tools" aria-hidden="true">
            <p className="fc-head">
              <i>✓</i>
              {fl.tools.head[locale]}
            </p>
            <ul dir="ltr">
              {fl.tools.rows.map((tool) => (
                <li key={tool}>
                  <span>{tool}</span>
                  <b>✓</b>
                </li>
              ))}
            </ul>
          </div>
          <div className="float-card is-b is-source" aria-hidden="true">
            <p className="fc-head">
              <i>⚿</i>
              {fl.source.head[locale]}
            </p>
            <code dir="ltr">{fl.source.url}</code>
            <span className="fc-note">{fl.source.text[locale]}</span>
          </div>
          <figure className="chat start-window" aria-label={w.title[locale]}>
            <WjHead locale={locale} />
            <div className="start-body">
              <p className="sw-head" aria-hidden="true">
                <span className="start-folder">
                  <span className="start-folder-icon">▣</span>
                  <bdi dir="ltr">~/my-shop</bdi>
                </span>
                <span className="sw-branch" dir="ltr">
                  ⑂ {w.branch}
                </span>
              </p>
              <div className="start-message">
                <div className="start-text" dir="auto">
                  {lines.map(({ text, command }, i) =>
                    command ? (
                      <code key={i} className="msg-command" dir="ltr">
                        {text}
                      </code>
                    ) : (
                      <span key={i} className="msg-line">
                        {text}
                      </span>
                    ),
                  )}
                </div>
                <p className="chat-tools" aria-hidden="true">
                  <i className="chat-plus">+</i>
                  <i className="chat-send">↑</i>
                </p>
              </div>
              <button
                type="button"
                className="start-copy"
                data-copy={message}
                data-copy-from=".start-text"
                data-label={w.copy[locale]}
                data-done={w.copied[locale]}
                data-failed={w.failed[locale]}
                aria-label={w.copy[locale]}
              >
                <span aria-hidden="true" data-status="">
                  {w.copy[locale]}
                </span>
              </button>
              <span className="sr-only" role="status" data-announce="" />
            </div>
          </figure>
          <details className="start-unknown">
            <summary>{w.unknownTitle[locale]}</summary>
            <p>{w.unknownText[locale]}</p>
          </details>
        </div>
      </div>
    </section>
  );
}
