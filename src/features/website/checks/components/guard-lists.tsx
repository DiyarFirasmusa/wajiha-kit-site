import type { GuardList } from '@/content/guide-types';
import { MarkedList } from '@/shared/components/guide/marked-list';

/** What the guards refuse, one list per guard script (on /checks and on the PreToolUse page). */
export function GuardLists({ guards }: { guards: readonly GuardList[] }) {
  return (
    <div className="space-y-8">
      {guards.map(({ title, script, items }) => (
        <div key={script}>
          <h3 className="text-text mb-2 flex flex-wrap items-baseline gap-2 text-lg font-semibold">
            {title}
            <code dir="ltr" className="text-faint font-mono text-sm font-normal">
              {script}
            </code>
          </h3>
          <MarkedList kind="crosses" items={items} />
        </div>
      ))}
    </div>
  );
}
