import type { ReactNode } from 'react';

/** Short names in small boxes, side by side: a project type's tools, skills and rule files. */
export function Tags({ items }: { items: readonly { key: string; label: ReactNode }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(({ key, label }) => (
        <li
          key={key}
          className="border-border text-muted flex min-h-8 items-center rounded-sm border px-3 py-1 text-sm"
        >
          {label}
        </li>
      ))}
    </ul>
  );
}
