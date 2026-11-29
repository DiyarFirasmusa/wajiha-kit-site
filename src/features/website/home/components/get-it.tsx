import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ConsoleHead } from '@/shared/components/console/console-head';
import { APP_DOWNLOAD, BRANCH, HELPER_TOOLS, PROJECT, SOURCE_URL } from '../home-data';
import { useAlive } from '../hooks/use-alive';
import { useConsoleLabels } from '../hooks/use-console-labels';
import { clipboardText, useCopy } from '../hooks/use-copy';
import { PART_COUNT } from './part-head';
import { SectionMark } from './section-mark';

const STEPS = [
  { title: 'home.startStep1', text: 'home.startStep1Text' },
  { title: 'home.startStep2', text: 'home.startStep2Text' },
] as const;

/** "Start in two steps" (the live site's GetIt): the two steps, and the message to copy into Claude. */
export function GetIt() {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const { ref, alive } = useAlive<HTMLDivElement>();
  const { status, copy } = useCopy();
  const words = useRef<HTMLDivElement>(null);
  const message = t('home.installMessage');
  // One line of words, then the commands: each command is a line of code, left to right.
  const lines = message.split('\n').map((line) => {
    const plain = clipboardText(line);
    return plain.startsWith('claude plugin')
      ? { text: plain, command: true }
      : { text: line, command: false };
  });
  const said =
    status === 'done' ? t('home.copyDone') : status === 'failed' ? t('home.copyFailed') : '';

  return (
    <section id="install" className="get-it">
      <div ref={ref} className="column start-split" data-alive={alive ? '' : undefined}>
        <div className="start-side">
          <SectionMark label={t('home.startMark')} part={3} n={5} of={PART_COUNT} />
          <h2>{t('home.startTitle')}</h2>
          <p className="start-lead">{t('home.startLead')}</p>
          <ol className="start-line">
            <li className="start-line-track" role="presentation" aria-hidden="true">
              <i />
            </li>
            {STEPS.map(({ title, text }, index) => (
              <li key={title}>
                <span className="start-line-dot">{index + 1}</span>
                <h3>{t(title)}</h3>
                <p>{t(text)}</p>
                {index === 0 && (
                  <p>
                    <a href={APP_DOWNLOAD} target="_blank" rel="noopener noreferrer">
                      {t('home.startDownload')}
                    </a>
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
              {t('home.toolsHead')}
            </p>
            <ul dir="ltr">
              {HELPER_TOOLS.map((tool) => (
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
              {t('home.sourceHead')}
            </p>
            <code dir="ltr">{SOURCE_URL}</code>
            <span className="fc-note">{t('home.sourceText')}</span>
          </div>
          <figure className="chat start-window" aria-label={t('home.startTitle')}>
            <ConsoleHead labels={labels} project={PROJECT} branch={BRANCH} />
            <div className="start-body">
              <p className="sw-head" aria-hidden="true">
                <span className="start-folder">
                  <span className="start-folder-icon">▣</span>
                  <bdi dir="ltr">~/{PROJECT}</bdi>
                </span>
                <span className="sw-branch" dir="ltr">
                  ⑂ {BRANCH}
                </span>
              </p>
              <div className="start-message">
                <div ref={words} className="start-text" dir="auto">
                  {lines.map(({ text, command }) =>
                    command ? (
                      <code key={text} className="msg-command" dir="ltr">
                        {text}
                      </code>
                    ) : (
                      <span key={text} className="msg-line">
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
                aria-label={t('home.copyMessage')}
                onClick={() => {
                  void copy(message, words.current);
                }}
              >
                <span aria-hidden="true">{status === 'idle' ? t('home.copyMessage') : said}</span>
              </button>
              <output className="sr-only">{said}</output>
            </div>
          </figure>
          <details className="start-unknown">
            <summary>{t('home.unknownTitle')}</summary>
            <p>{t('home.unknownText')}</p>
          </details>
        </div>
      </div>
    </section>
  );
}
