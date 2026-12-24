import { describe, it, expect } from 'vitest';
import { getTodayString } from './date';

describe('getTodayString', () => {
  it('uses the local date, even just after midnight', () => {
    expect(getTodayString(new Date(2026, 11, 24, 0, 30))).toBe('2026-12-24');
    expect(getTodayString(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
});
