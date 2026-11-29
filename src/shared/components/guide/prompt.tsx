/** A sentence you type to Claude (.prompt), in its own words' direction. */
export function Prompt({ text }: { text: string }) {
  return (
    <p className="prompt">
      <span aria-hidden="true">›</span>
      <bdi dir="auto">{text}</bdi>
    </p>
  );
}
