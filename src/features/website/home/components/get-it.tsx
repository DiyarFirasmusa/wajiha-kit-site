import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { buttonPrimary } from '@/shared/components/button-styles';
import { ConsoleHead } from '@/shared/components/console/console-head';
import { Container } from '@/shared/components/container';
import { cx } from '@/shared/utils/cx';
import { APP_DOWNLOAD, BRANCH, HELPER_TOOLS, PROJECT, SOURCE_URL } from '../home-data';
import { useAlive } from '../hooks/use-alive';
import { useConsoleLabels } from '../hooks/use-console-labels';
import { clipboardText, useCopy } from '../hooks/use-copy';
import { FloatCard } from './float-card';
import { SectionMark } from './section-mark';

const STEPS = [
  { title: 'home.startStep1', text: 'home.startStep1Text' },
  { title: 'home.startStep2', text: 'home.startStep2Text' },
] as const;

/** "Start in two steps": the two steps, and the message to copy into Claude. */
export function GetIt() {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const { ref, alive } = useAlive<HTMLElement>();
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
    <section
      ref={ref}
      id="install"
      className="home-part py-section"
      data-alive={alive ? '' : undefined}
    >
      <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="home-rise">
          <SectionMark label={t('home.startMark')} part={3} count={{ n: 5, of: 5 }} />
          <h2 className="text-text text-3xl font-bold">{t('home.startTitle')}</h2>
          <p className="text-muted mt-4 text-lg">{t('home.startLead')}</p>
          <ol className="border-border relative mt-10 flex flex-col gap-10 border-s-2 ps-8">
            {STEPS.map(({ title, text }, index) => (
              <li key={title} className="relative">
                <span
                  className="bg-primary text-on-primary absolute -inset-s-12 top-0 grid size-8 place-items-center rounded-sm font-mono text-sm font-bold"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <h3 className="text-text text-xl font-semibold">{t(title)}</h3>
                <p className="text-muted mt-2">{t(text)}</p>
                {index === 0 && (
                  <p className="mt-2">
                    <a
                      href={APP_DOWNLOAD}
                      className="text-text decoration-border hover:decoration-accent inline-flex min-h-11 items-center underline underline-offset-4"
                    >
                      {t('home.startDownload')}
                    </a>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="home-flip relative flex flex-col gap-4">
          <FloatCard className="-inset-s-20 -top-10" icon="⚿" title={t('home.sourceHead')}>
            <code className="text-accent block font-mono break-all" dir="ltr">
              {SOURCE_URL}
            </code>
            <span className="text-faint mt-1 block">{t('home.sourceText')}</span>
          </FloatCard>
          <FloatCard className="-inset-s-36 bottom-20" icon="✓" title={t('home.toolsHead')}>
            <ul className="font-mono" dir="ltr">
              {HELPER_TOOLS.map((tool) => (
                <li key={tool} className="border-border flex justify-between border-t py-1">
                  <span className="text-text">{tool}</span>
                  <b className="text-accent">✓</b>
                </li>
              ))}
            </ul>
          </FloatCard>
          <figure
            className="border-border bg-surface shadow-card relative z-10 overflow-hidden rounded-lg border"
            aria-label={t('home.startTitle')}
          >
            <ConsoleHead labels={labels} project={PROJECT} branch={BRANCH} />
            <div className="flex flex-col gap-3 p-5">
              <p className="text-faint flex items-center gap-3 text-xs" aria-hidden="true">
                <span className="border-border inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5">
                  ▣ <bdi dir="ltr">~/my-shop</bdi>
                </span>
                <span className="font-mono" dir="ltr">
                  ⑂ {BRANCH}
                </span>
              </p>
              <div className="border-border bg-surface-sunken rounded-md border p-4">
                <div ref={words} className="text-text flex flex-col gap-1 text-sm" dir="auto">
                  {lines.map(({ text, command }) =>
                    command ? (
                      <code
                        key={text}
                        className="text-accent font-mono text-xs break-all"
                        dir="ltr"
                      >
                        {text}
                      </code>
                    ) : (
                      <span key={text}>{text}</span>
                    ),
                  )}
                </div>
              </div>
              <button
                type="button"
                className={cx(buttonPrimary, 'w-full')}
                onClick={() => {
                  void copy(message, words.current);
                }}
              >
                {status === 'idle' ? t('home.copyMessage') : said}
              </button>
              <output className="sr-only">{said}</output>
            </div>
          </figure>
          <details className="border-border bg-surface rounded-md border px-4 text-sm">
            <summary className="text-text flex min-h-11 cursor-pointer items-center font-medium">
              {t('home.unknownTitle')}
            </summary>
            <p className="text-muted pb-4">{t('home.unknownText')}</p>
          </details>
        </div>
      </Container>
    </section>
  );
}
