import { describe, expect, it, vi } from 'vitest';
import { readJson, writeJson } from './storage';

describe('readJson', () => {
  it('returns the parsed value', () => {
    window.localStorage.setItem('key', '{"a":1}');
    expect(readJson('key')).toEqual({ a: 1 });
  });

  it('returns undefined when the key is missing', () => {
    expect(readJson('missing')).toBeUndefined();
  });

  it('returns undefined for invalid JSON', () => {
    window.localStorage.setItem('key', '{not json');
    expect(readJson('key')).toBeUndefined();
  });

  it('returns undefined when reading throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    expect(readJson('key')).toBeUndefined();
  });

  it('returns undefined when localStorage itself is inaccessible', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    expect(readJson('key')).toBeUndefined();
  });
});

describe('writeJson', () => {
  it('stores the value as JSON', () => {
    expect(writeJson('key', { a: 1 })).toBe(true);
    expect(window.localStorage.getItem('key')).toBe('{"a":1}');
  });

  it('returns false when the quota is exceeded', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    expect(writeJson('key', { a: 1 })).toBe(false);
  });

  it('returns false when localStorage itself is inaccessible', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    expect(writeJson('key', { a: 1 })).toBe(false);
  });
});
