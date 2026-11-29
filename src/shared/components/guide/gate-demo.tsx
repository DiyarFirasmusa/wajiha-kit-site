import { useState } from 'react';
import type { GateWords, Verdict } from '@/content/guide-types';
import { cx } from '@/shared/utils/cx';
import { KIT_LANGUAGE } from './kit-language';

interface GateDemoProps {
  /** Each command with the shipped guard's real answer (from the build). */
  verdicts: readonly Verdict[];
  words: Pick<GateWords, 'commands' | 'waiting' | 'denied' | 'allowed'>;
}

/** Try the safety check: pick a command, see the real answer of the guard the kit ships. */
export function GateDemo({ verdicts, words }: GateDemoProps) {
  const [chosenId, setChosenId] = useState<string | undefined>(undefined);
  const chosen = verdicts.find(({ id }) => id === chosenId);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ul aria-label={words.commands} className="space-y-2">
        {verdicts.map(({ id, command }) => (
          <li key={id}>
            <button
              type="button"
              dir="ltr"
              aria-pressed={id === chosenId}
              onClick={() => setChosenId(id)}
              className="border-border bg-surface hover:border-text aria-pressed:border-primary min-h-11 w-full rounded-md border px-4 py-2 text-start font-mono text-sm break-all"
            >
              <code>{command}</code>
            </button>
          </li>
        ))}
      </ul>
      <output
        className={cx(
          'bg-surface-sunken block min-h-48 rounded-md border p-5',
          chosen === undefined
            ? 'border-border'
            : chosen.denied
              ? 'border-danger'
              : 'border-accent',
        )}
      >
        <span
          className={cx(
            'block font-mono text-sm font-semibold tracking-wider uppercase',
            chosen === undefined ? 'text-faint' : chosen.denied ? 'text-danger' : 'text-accent',
          )}
        >
          {chosen === undefined ? words.waiting : chosen.denied ? words.denied : words.allowed}
        </span>
        {chosen === undefined ? null : (
          <>
            <span
              dir="auto"
              lang={chosen.denied ? KIT_LANGUAGE : undefined}
              className="text-text mt-3 block font-mono text-sm"
            >
              {chosen.reason}
            </span>
            <span className="text-muted mt-3 block">{chosen.note}</span>
          </>
        )}
      </output>
    </div>
  );
}
