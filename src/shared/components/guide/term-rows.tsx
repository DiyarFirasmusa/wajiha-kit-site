import type { ReactNode } from 'react';

/**
 * Rows of a term and what it means, a line between each: "In short", a glossary, a script's facts. Rows whose
 * text is empty are left out.
 */
export function TermRows({
  rows,
}: {
  rows: readonly { term: ReactNode; text: ReactNode; key: string }[];
}) {
  return (
    <dl>
      {rows
        .filter(({ text }) => text !== undefined && text !== '')
        .map(({ term, text, key }) => (
          <div
            key={key}
            className="border-border grid gap-x-8 gap-y-1 border-t py-3.5 sm:grid-cols-3"
          >
            <dt className="text-text font-semibold">{term}</dt>
            <dd className="text-muted sm:col-span-2">{text}</dd>
          </div>
        ))}
    </dl>
  );
}
