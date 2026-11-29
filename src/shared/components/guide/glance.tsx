import type { ReactNode } from 'react';

/** A page's facts at a glance, in one row under its head: group, how it starts, project types. */
export function Glance({ items }: { items: readonly { label: string; value: ReactNode }[] }) {
  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-3 pt-6">
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-faint text-xs">{label}</dt>
          <dd className="text-text text-sm font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
