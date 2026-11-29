import type { CSSProperties } from 'react';

/** CSS custom properties for a style prop: v({ '--i': 2 }). */
export const v = (vars: Record<string, string | number>): CSSProperties => vars as CSSProperties;

/** Joins the class names that are set. */
export const cx = (...names: (string | false | null | undefined)[]): string =>
  names.filter(Boolean).join(' ');
