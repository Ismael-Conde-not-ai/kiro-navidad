import { isDesignId, type DesignId } from '../themes/themeRegistry';

export const RECIPIENT_MAX_LENGTH = 60;
export const MESSAGE_MAX_LENGTH = 500;

export const STORAGE_KEY = 'tarjeta-navidad:state';
export const STORAGE_VERSION = 1;

export const FALLBACK_RECIPIENT = 'Para ti';
export const FALLBACK_MESSAGE = '¡Feliz Navidad!';

export interface CardState {
  designId: DesignId;
  recipient: string;
  message: string;
}

export interface StoredCardState extends CardState {
  version: typeof STORAGE_VERSION;
}

export const DEFAULT_CARD_STATE: Readonly<CardState> = Object.freeze({
  designId: 'aurora',
  recipient: '',
  message: '',
});

export function toStoredCardState(state: CardState): StoredCardState {
  return {
    version: STORAGE_VERSION,
    designId: state.designId,
    recipient: state.recipient,
    message: state.message,
  };
}

function isBoundedString(value: unknown, maxLength: number): value is string {
  return typeof value === 'string' && value.length <= maxLength;
}

/**
 * Validates data read from storage. Returns `null` when any field is invalid,
 * so the caller discards the whole object instead of mixing stored and default values.
 */
export function parseStoredCardState(value: unknown): CardState | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return null;
  }

  const { version, designId, recipient, message } = value as Record<string, unknown>;

  if (
    version !== STORAGE_VERSION ||
    !isDesignId(designId) ||
    !isBoundedString(recipient, RECIPIENT_MAX_LENGTH) ||
    !isBoundedString(message, MESSAGE_MAX_LENGTH)
  ) {
    return null;
  }

  return { designId, recipient, message };
}

/** Text shown on the card. Empty or whitespace-only fields use the fallback copy. */
export function getDisplayText(state: CardState): { recipient: string; message: string } {
  return {
    recipient: state.recipient.trim() === '' ? FALLBACK_RECIPIENT : state.recipient,
    message: state.message.trim() === '' ? FALLBACK_MESSAGE : state.message,
  };
}
