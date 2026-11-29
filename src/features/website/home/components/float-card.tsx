import type { ReactNode } from 'react';
import { cx } from '@/shared/utils/cx';

interface FloatCardProps {
  /** Where it hangs: inset utilities that put it on the console's edge, never over the conversation. */
  className: string;
  icon: string;
  title: string;
  /** Cards that come with the run show once the run reaches them. */
  shown?: boolean;
  tone?: 'done' | 'broken';
  children: ReactNode;
}

/** A small card hanging on a console's edge (wide screens only). A drawing: the words beside it carry the meaning. */
export function FloatCard({
  className,
  icon,
  title,
  shown = true,
  tone = 'done',
  children,
}: FloatCardProps) {
  return (
    <div
      className={cx(
        'absolute z-20 hidden w-48 rounded-md border bg-surface p-3 text-xs shadow-card transition duration-500 lg:block',
        tone === 'broken' ? 'border-danger/60' : 'border-border',
        shown ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0',
        className,
      )}
      aria-hidden="true"
    >
      <p className="text-text mb-2 flex items-center gap-2 text-sm font-semibold">
        <i
          className={cx(
            'grid size-5 place-items-center rounded-xs not-italic',
            tone === 'broken' ? 'bg-danger text-bg' : 'bg-accent text-bg',
          )}
        >
          {icon}
        </i>
        {title}
      </p>
      {children}
    </div>
  );
}
