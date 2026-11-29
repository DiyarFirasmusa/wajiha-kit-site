import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';
import { clipboardText, useCopy } from './use-copy';

const SHOWN_IN_NAME = 48;
const COMMAND_LINE = /^claude plugin/;

interface CommandBoxProps {
  /** One command, or (with `message`) a message of several lines to send to Claude. */
  command: string;
  /** A message in the page's language: its lines keep their own direction; the command lines stay LTR. */
  message?: boolean;
}

/** A command (or a message) to copy, with its copy button. Where copying is refused, the text is selected instead. */
export function CommandBox({ command, message = false }: CommandBoxProps) {
  const { t } = useTranslation();
  const { state, copy } = useCopy(command);
  const code = useRef<HTMLElement>(null);
  const labels = {
    idle: t('guideUi.copy'),
    copied: t('guideUi.copied'),
    failed: t('guideUi.copyFailed'),
  };
  const short = command.length > SHOWN_IN_NAME ? `${command.slice(0, SHOWN_IN_NAME)}…` : command;

  async function handleCopy() {
    if ((await copy()) === 'failed' && code.current) {
      window.getSelection()?.selectAllChildren(code.current);
    }
  }

  return (
    <div
      dir={message ? 'auto' : 'ltr'}
      className={cx(
        'border-border bg-surface flex gap-3 rounded-md border py-1.5 ps-4 pe-2',
        message ? 'items-end' : 'items-center',
      )}
    >
      <code
        ref={code}
        className={cx('text-text min-w-0 flex-1 text-sm break-all', !message && 'font-mono')}
      >
        {message
          ? command.split('\n').map((line, index) => {
              const isCommand = COMMAND_LINE.test(clipboardText(line));
              return (
                <span
                  // Lines of a message can repeat (an empty line): their place is their identity.
                  key={`${String(index)}-${line}`}
                  dir={isCommand ? 'ltr' : undefined}
                  className={cx('block min-h-6 py-0.5', isCommand && 'font-mono')}
                >
                  {isCommand ? clipboardText(line) : line}
                </span>
              );
            })
          : command}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`${t('guideUi.copy')}: ${short}`}
        className="bg-primary text-on-primary hover:bg-primary-hover min-h-11 shrink-0 rounded-sm px-4 text-sm font-semibold"
      >
        <span aria-hidden="true">{labels[state]}</span>
      </button>
      <output className="sr-only">{state === 'idle' ? '' : labels[state]}</output>
    </div>
  );
}
