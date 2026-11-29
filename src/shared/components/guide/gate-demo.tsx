import { useState } from 'react';
import type { GateWords, Verdict } from '@/content/guide-types';
import { KIT_LANGUAGE } from './kit-language';

interface GateDemoProps {
  /** Each command with the shipped guard's real answer (from the build). */
  verdicts: readonly Verdict[];
  words: Pick<GateWords, 'commands' | 'waiting' | 'denied' | 'allowed'>;
}

/** Try the safety check (.gate-demo): pick a command, see the real answer of the guard the kit ships. */
export function GateDemo({ verdicts, words }: GateDemoProps) {
  const [chosenId, setChosenId] = useState<string | undefined>(undefined);
  const chosen = verdicts.find(({ id }) => id === chosenId);
  const result = chosen === undefined ? undefined : chosen.denied ? 'deny' : 'allow';
  return (
    <div className="gate-demo">
      <ul className="gate-commands" aria-label={words.commands}>
        {verdicts.map(({ id, command }) => (
          <li key={id}>
            <button
              type="button"
              dir="ltr"
              aria-pressed={id === chosenId}
              onClick={() => setChosenId(id)}
            >
              <code>{command}</code>
            </button>
          </li>
        ))}
      </ul>
      {/* <output> is a status region; it holds phrasing content only, so its lines are block spans. */}
      <output className="gate-output" data-result={result}>
        <span className="gate-title">
          {chosen === undefined ? words.waiting : chosen.denied ? words.denied : words.allowed}
        </span>
        {chosen === undefined ? null : (
          <>
            <span
              className="gate-reason"
              dir="auto"
              lang={chosen.denied ? KIT_LANGUAGE : undefined}
            >
              {chosen.reason}
            </span>
            <span className="gate-note">{chosen.note}</span>
          </>
        )}
      </output>
    </div>
  );
}
