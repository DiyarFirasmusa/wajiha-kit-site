import { cx } from '@/shared/utils/cx';
import { KitMark } from './kit-mark';
import type { ConsoleLabels } from './types';

interface ConsoleHeadProps {
  labels: ConsoleLabels;
  project: string;
  branch: string;
  /** A console that is Claude's alone: Claude's spark and name, and the state says it failed. */
  failed?: boolean;
  /** "3/15": which step of how many, while a run plays. */
  step?: string;
  /** "0:12": how long the run has been working. */
  clock?: string;
}

/**
 * Wajiha's console header (the live site's WjHead): the kit's mark and name, the project and branch, the step and
 * clock of a run, and its state. Both state words are there; the console's `is-working` class picks one (CSS).
 */
export function ConsoleHead({
  labels,
  project,
  branch,
  failed = false,
  step,
  clock,
}: ConsoleHeadProps) {
  return (
    <div className="chat-bar wj-head" aria-hidden="true">
      {failed ? (
        <span className="wj-brand is-alone">
          <i className="ba-spark">✻</i>
          <b>{labels.alone}</b>
        </span>
      ) : (
        <span className="wj-brand">
          <KitMark />
          <b>{labels.name}</b>
        </span>
      )}
      <span className="wj-project" dir="ltr">
        {project} <i>/</i> {branch}
      </span>
      <span className="wj-clock" dir="ltr">
        <b>{step}</b>
        <i>{clock}</i>
      </span>
      <span className={cx('wj-state', failed && 'is-failed')}>
        <i />
        <span className="wj-ready">{failed ? labels.failed : labels.ready}</span>
        <span className="wj-busy">{labels.working}</span>
      </span>
      <span className="wj-line" />
    </div>
  );
}
