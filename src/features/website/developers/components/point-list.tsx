import type { Point } from '@/content/topics/developers';
import { RichText } from './rich-text';

/**
 * A list of points (.ticks): a point of several sentences has its first one strong and the rest after it; a point
 * of one sentence is plain, as on the live site.
 */
export function PointList({ items }: { items: readonly Point[] }) {
  return (
    <ul className="ticks">
      {items.map(({ lead, rest }) => (
        <li key={lead.map(({ text }) => text).join('')}>
          {rest.length === 0 ? (
            <RichText text={lead} />
          ) : (
            <>
              <strong>
                <RichText text={lead} />
              </strong>{' '}
              <span className="rest">
                <RichText text={rest} />
              </span>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
