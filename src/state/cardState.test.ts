import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CARD_STATE,
  FALLBACK_MESSAGE,
  FALLBACK_RECIPIENT,
  MESSAGE_MAX_LENGTH,
  RECIPIENT_MAX_LENGTH,
  getDisplayText,
  parseStoredCardState,
  toStoredCardState,
} from './cardState';

const valid = { version: 1, designId: 'bosque', recipient: 'Ana', message: 'Hola\nAna' };

describe('DEFAULT_CARD_STATE', () => {
  it('starts with Aurora and empty fields', () => {
    expect(DEFAULT_CARD_STATE).toEqual({ designId: 'aurora', recipient: '', message: '' });
  });
});

describe('parseStoredCardState', () => {
  it('accepts a valid stored object and drops the version', () => {
    expect(parseStoredCardState(valid)).toEqual({
      designId: 'bosque',
      recipient: 'Ana',
      message: 'Hola\nAna',
    });
  });

  it('accepts texts exactly at the length limits', () => {
    const atLimit = {
      ...valid,
      recipient: 'a'.repeat(RECIPIENT_MAX_LENGTH),
      message: 'b'.repeat(MESSAGE_MAX_LENGTH),
    };
    expect(parseStoredCardState(atLimit)).not.toBeNull();
  });

  it.each([
    ['undefined', undefined],
    ['null', null],
    ['a string', 'aurora'],
    ['an array', [valid]],
    ['an unknown version', { ...valid, version: 2 }],
    ['a missing version', { designId: 'aurora', recipient: '', message: '' }],
    ['an unknown design', { ...valid, designId: 'retro' }],
    ['a prototype key as design', { ...valid, designId: 'constructor' }],
    ['a non-string recipient', { ...valid, recipient: 42 }],
    ['a non-string message', { ...valid, message: { text: 'hola' } }],
    ['a missing message', { version: 1, designId: 'aurora', recipient: '' }],
    ['a recipient over 60 characters', { ...valid, recipient: 'a'.repeat(61) }],
    ['a message over 500 characters', { ...valid, message: 'b'.repeat(501) }],
  ])('rejects %s', (_label, value) => {
    expect(parseStoredCardState(value)).toBeNull();
  });
});

describe('toStoredCardState', () => {
  it('adds the storage version', () => {
    expect(toStoredCardState({ designId: 'neon', recipient: 'Leo', message: 'Hola' })).toEqual({
      version: 1,
      designId: 'neon',
      recipient: 'Leo',
      message: 'Hola',
    });
  });

  it('round-trips through the parser', () => {
    const state = { designId: 'neon' as const, recipient: 'Leo', message: 'Línea 1\nLínea 2' };
    expect(parseStoredCardState(toStoredCardState(state))).toEqual(state);
  });
});

describe('getDisplayText', () => {
  it('uses the fallback texts when the fields are empty or only whitespace', () => {
    expect(getDisplayText(DEFAULT_CARD_STATE)).toEqual({
      recipient: FALLBACK_RECIPIENT,
      message: FALLBACK_MESSAGE,
    });
    expect(getDisplayText({ designId: 'aurora', recipient: '   ', message: '\n\n' })).toEqual({
      recipient: 'Para ti',
      message: '¡Feliz Navidad!',
    });
  });

  it('returns the entered texts unchanged, including line breaks', () => {
    expect(
      getDisplayText({ designId: 'aurora', recipient: 'Abuela', message: 'Te quiero\nmucho' }),
    ).toEqual({ recipient: 'Abuela', message: 'Te quiero\nmucho' });
  });
});
