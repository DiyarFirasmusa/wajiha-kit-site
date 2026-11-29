/** The words a Wajiha console shows. The caller translates them; the console only lays them out. */
export interface ConsoleLabels {
  /** The kit's name beside its mark. */
  name: string;
  /** The name a console that is Claude's alone shows instead. */
  alone: string;
  ready: string;
  working: string;
  failed: string;
  changes: string;
  write: string;
  checks: string;
  send: string;
}

/** One change in the console's changes strip: + added, ~ changed, ✓ passed, ✕ failed. */
export interface ConsoleChange {
  mark: '+' | '~' | '✓' | '✕';
  text: string;
  add?: number;
  del?: number;
  /** A few lines of the diff, shown when the pointer rests on the change. */
  peek?: readonly string[];
}

/** Where the console's header says the work is. */
export type ConsoleState = 'ready' | 'working' | 'failed';
