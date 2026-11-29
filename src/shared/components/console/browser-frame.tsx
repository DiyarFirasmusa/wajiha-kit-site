import type { ReactNode } from 'react';
import { cx } from '@/shared/utils/cx';

interface BrowserFrameProps {
  url: string;
  className?: string;
  children: ReactNode;
}

/** A page shown inside a console: only its address bar stays, so it is not a second window. */
export function BrowserFrame({ url, className, children }: BrowserFrameProps) {
  return (
    <div
      className={cx('overflow-hidden rounded-md border border-border bg-surface-sunken', className)}
    >
      <div className="border-border flex min-h-9 items-center justify-center border-b px-3">
        <span
          className="bg-surface text-faint rounded-sm px-6 py-0.5 font-mono text-xs sm:px-12"
          dir="ltr"
        >
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}
