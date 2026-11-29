import { Fragment } from 'react';
import type { Rich } from '@/content/topics/developers';

/** Text with its code runs in the code font, kept left to right inside Arabic. */
export function RichText({ text }: { text: Rich }) {
  return (
    <>
      {text.map(({ text: part, code }, index) =>
        code ? (
          // Runs of one sentence can repeat: their place is their identity.
          <code key={`${String(index)}-${part}`} dir="ltr">
            {part}
          </code>
        ) : (
          <Fragment key={`${String(index)}-${part}`}>{part}</Fragment>
        ),
      )}
    </>
  );
}
