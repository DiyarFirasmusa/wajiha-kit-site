import { describe, expect, it } from 'vitest';
import { splitLastWord } from './split-title';

describe('splitLastWord', () => {
  it('splits off the last word and keeps its end mark apart', () => {
    expect(splitLastWord('The guide: from your first idea to a working project.')).toEqual({
      first: 'The guide: from your first idea to a working ',
      last: 'project',
      tail: '.',
    });
  });

  it('works on Arabic and on a hyphenated last word', () => {
    expect(splitLastWord('فحوص الأمان: تعمل حتى لو نسي المساعد.')?.last).toBe('المساعد');
    expect(splitLastWord('What is a well-made sub-agent?')?.last).toBe('sub-agent');
  });

  it('gives nothing for a title without a word at its end', () => {
    expect(splitLastWord('…')).toBeUndefined();
  });
});
