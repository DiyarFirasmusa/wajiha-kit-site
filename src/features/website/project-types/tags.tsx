import type { ReactNode } from 'react';

/** Short names in small boxes, side by side: a project type's tools, skills and rule files. */
export function Tags({ items }: { items: readonly { key: string; label: ReactNode }[] }) {
  return (
    <ul className="tags">
      {items.map(({ key, label }) => (
        <li key={key}>{label}</li>
      ))}
    </ul>
  );
}
