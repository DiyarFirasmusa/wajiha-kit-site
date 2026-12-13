import type { ReactNode } from 'react';
import { cx } from '@/shared/utils/cx';

interface BrowserFrameProps {
  url: string;
  className?: string;
  /** The live site put the page straight in the window (compare) or in a .browser-page (builds). */
  page?: boolean;
  /** The page inside can be used, so it is not hidden from assistive technology. */
  live?: boolean;
  children: ReactNode;
}

/** A browser window inside a console: three lights and the address bar, then the page. */
export function BrowserFrame({
  url,
  className,
  page = false,
  live = false,
  children,
}: BrowserFrameProps) {
  return (
    <div className={cx('browser', className)} aria-hidden={live ? undefined : 'true'}>
      <div className="browser-bar">
        <span className="chat-lights">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url" dir="ltr">
          {url}
        </span>
      </div>
      {page ? <div className="browser-page">{children}</div> : children}
    </div>
  );
}
