import type { Rich } from '@/content/topics/developers';

/** Text with its code runs in the code font, kept left to right inside Arabic. */
export function RichText({ text }: { text: Rich }) {
  return (
    <>
      {text.map(({ text: part, code }, index) =>
        code ? (
          // Runs of one sentence can repeat: their place is their identity.
          <code key={`${String(index)}-${part}`} dir="ltr" className="text-text font-mono text-sm">
            {part}
          </code>
        ) : (
          <span key={`${String(index)}-${part}`}>{part}</span>
        ),
      )}
    </>
  );
}
