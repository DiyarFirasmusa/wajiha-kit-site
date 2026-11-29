import type { GuardList } from '@/content/guide-types';
import { MarkedList } from '@/shared/components/guide/marked-list';

/** What the guards refuse, one list per guard script (on /checks and on the PreToolUse page). */
export function GuardLists({ guards }: { guards: readonly GuardList[] }) {
  return guards.map(({ title, script, items }) => (
    <div key={script} className="question">
      <h3>
        {title} <code dir="ltr">{script}</code>
      </h3>
      <MarkedList kind="crosses" items={items} />
    </div>
  ));
}
