import type { ReactNode } from 'react';

/** A page's facts at a glance (.glance), in one row under its head: group, how it starts, project types. */
export function Glance({ items }: { items: readonly { label: string; value: ReactNode }[] }) {
  return (
    <dl className="glance">
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
