import { wajihaConsole as w } from '../content/home9/console.ts';
import type { Locale } from '../content/types.ts';
import { cx } from './util.ts';

/** Wajiha's own console header: the kit's mark and name, the project, and its state. A failed console is Claude's alone. */
export function WjHead({ locale, failed = false }: { locale: Locale; failed?: boolean }) {
  return (
    <div className="chat-bar wj-head" aria-hidden="true">
      {failed ? (
        <span className="wj-brand is-alone">
          <i className="ba-spark">✻</i>
          <b>Claude</b>
        </span>
      ) : (
        <span className="wj-brand">
          <KitMark />
          <b>{w.name[locale]}</b>
        </span>
      )}
      <span className="wj-project" dir="ltr">
        {w.project} <i>/</i> {w.branch}
      </span>
      <span className="wj-clock" dir="ltr">
        <b data-wj-step="" />
        <i data-wj-time="" />
      </span>
      <span className={cx('wj-state', failed && 'is-failed')}>
        <i />
        <span className="wj-ready">{failed ? w.failed[locale] : w.ready[locale]}</span>
        <span className="wj-busy">{w.working[locale]}</span>
      </span>
      <span className="wj-line" />
    </div>
  );
}

/** The kit's mark in its four colours. */
export function KitMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="5" y="5" width="54" height="12" rx="4" fill="#f1ede7" />
      <rect x="5" y="21" width="36" height="20" rx="4" fill="#d97757" />
      <rect x="45" y="21" width="14" height="38" rx="4" fill="#19abab" />
      <rect x="5" y="45" width="36" height="14" rx="4" fill="#f1ede7" />
    </svg>
  );
}
