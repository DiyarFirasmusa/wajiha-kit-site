import type { Point } from '@/content/topics/developers';
import { RichText } from './rich-text';

/** A list of points: each one's first sentence strong, the rest after it. */
export function PointList({ items }: { items: readonly Point[] }) {
  return (
    <ul className="guide-ticks text-muted">
      {items.map(({ lead, rest }) => (
        <li key={lead.map(({ text }) => text).join('')} className="max-w-prose py-1.5">
          <strong className="text-text font-semibold">
            <RichText text={lead} />
          </strong>{' '}
          <RichText text={rest} />
        </li>
      ))}
    </ul>
  );
}
