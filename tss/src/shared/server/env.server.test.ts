import { describe, expect, it } from 'vitest';
import { getServerEnv } from './env.server';

describe('getServerEnv', () => {
  it('reads the server values with their defaults', () => {
    expect(getServerEnv({})).toEqual({ CSP_MODE: 'enforce' });
    expect(getServerEnv({ CSP_MODE: 'report-only' })).toEqual({ CSP_MODE: 'report-only' });
  });

  it('throws on a bad value instead of replacing it with a default', () => {
    expect(() => getServerEnv({ CSP_MODE: 'Enforce' })).toThrow(/CSP_MODE/);
  });
});
