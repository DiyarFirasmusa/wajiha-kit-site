import type { ReactNode } from 'react';

interface TermRowsProps {
  rows: readonly { term: ReactNode; text: ReactNode; key: string; textDir?: 'ltr' }[];
  /** The live site's row lists: "rows" (a term and its words), "about" (In short, the guide's words), "inventory". */
  variant?: 'rows' | 'about' | 'inventory';
}

/**
 * Rows of a term and what it means, a line between each: "In short", a glossary, a script's facts. Rows whose
 * text is empty are left out.
 */
export function TermRows({ rows, variant = 'rows' }: TermRowsProps) {
  return (
    <dl className={variant}>
      {rows
        .filter(({ text }) => text !== undefined && text !== '')
        .map(({ term, text, key, textDir }) => (
          <div key={key}>
            <dt>{term}</dt>
            <dd dir={textDir}>{text}</dd>
          </div>
        ))}
    </dl>
  );
}
