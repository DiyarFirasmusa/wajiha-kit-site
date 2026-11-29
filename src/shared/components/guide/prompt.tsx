/** A sentence you type to Claude, in its own words' direction. */
export function Prompt({ text }: { text: string }) {
  return (
    <p className="border-border border-s-primary bg-surface my-2 flex gap-3 rounded-e-md border border-s-2 px-4 py-3.5">
      <span aria-hidden="true" className="text-amber font-mono">
        ›
      </span>
      <bdi dir="auto">{text}</bdi>
    </p>
  );
}
