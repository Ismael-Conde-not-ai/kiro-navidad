import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { STORAGE_KEY } from './cardState';
import { useCardState } from './useCardState';

function stored(): unknown {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  return raw == null ? null : JSON.parse(raw);
}

describe('useCardState', () => {
  it('starts with the default state when nothing is stored', () => {
    const { result } = renderHook(() => useCardState());
    expect(result.current.state).toEqual({ designId: 'aurora', recipient: '', message: '' });
  });

  it('restores a valid stored configuration', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 1, designId: 'neon', recipient: 'Leo', message: 'Hola' }),
    );
    const { result } = renderHook(() => useCardState());
    expect(result.current.state).toEqual({ designId: 'neon', recipient: 'Leo', message: 'Hola' });
  });

  it.each([
    ['corrupt JSON', '{"version":1,'],
    [
      'an unknown version',
      JSON.stringify({ version: 9, designId: 'neon', recipient: '', message: '' }),
    ],
    [
      'an unknown design',
      JSON.stringify({ version: 1, designId: 'x', recipient: 'A', message: 'B' }),
    ],
  ])('falls back to the default state for %s', (_label, raw) => {
    window.localStorage.setItem(STORAGE_KEY, raw);
    const { result } = renderHook(() => useCardState());
    expect(result.current.state).toEqual({ designId: 'aurora', recipient: '', message: '' });
  });

  it('keeps the texts when the design changes and saves every change', () => {
    const { result } = renderHook(() => useCardState());

    act(() => result.current.setRecipient('Ana'));
    act(() => result.current.setMessage('Felices fiestas'));
    act(() => result.current.setDesignId('bosque'));

    expect(result.current.state).toEqual({
      designId: 'bosque',
      recipient: 'Ana',
      message: 'Felices fiestas',
    });
    expect(stored()).toEqual({
      version: 1,
      designId: 'bosque',
      recipient: 'Ana',
      message: 'Felices fiestas',
    });
  });

  it('enforces the length limits on updates', () => {
    const { result } = renderHook(() => useCardState());

    act(() => result.current.setRecipient('a'.repeat(80)));
    act(() => result.current.setMessage('b'.repeat(600)));

    expect(result.current.state.recipient).toHaveLength(60);
    expect(result.current.state.message).toHaveLength(500);
  });

  it('keeps working in memory when storage fails', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });

    const { result } = renderHook(() => useCardState());
    act(() => result.current.setRecipient('Ana'));

    expect(result.current.state.recipient).toBe('Ana');
  });
});
