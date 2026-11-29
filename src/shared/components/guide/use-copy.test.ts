import { describe, expect, it } from 'vitest';
import { clipboardText } from './use-copy';

describe('clipboardText', () => {
  it('drops the invisible marks that keep English in order inside Arabic', () => {
    expect(clipboardText('⁦/wajiha-kit:setup⁩')).toBe('/wajiha-kit:setup');
    expect(clipboardText('‏انسخ‎')).toBe('انسخ');
  });

  it('leaves ordinary text alone', () => {
    expect(clipboardText('npm run typecheck')).toBe('npm run typecheck');
  });
});
