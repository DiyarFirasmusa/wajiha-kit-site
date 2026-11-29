/** The last word of a title carries the thread, as the last line of the home headline does. */
export function splitLastWord(
  title: string,
): { first: string; last: string; tail: string } | undefined {
  const match = /^(.*?)([\p{L}\p{N}][\p{L}\p{N}-]*)([.:?!؟]*)$/su.exec(title.trim());
  if (match === null) {
    return undefined;
  }
  return { first: match[1] ?? '', last: match[2] ?? '', tail: match[3] ?? '' };
}
