export function PinDots({ count }: { count: number }) {
  return (
    <p className="pin-dots" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <i key={String(index)} />
      ))}
    </p>
  );
}
