import { useCallback, useEffect, useState } from 'react';
import { readJson, writeJson } from '../lib/storage';
import type { DesignId } from '../themes/themeRegistry';
import {
  DEFAULT_CARD_STATE,
  MESSAGE_MAX_LENGTH,
  RECIPIENT_MAX_LENGTH,
  STORAGE_KEY,
  parseStoredCardState,
  toStoredCardState,
  type CardState,
} from './cardState';

function loadInitialState(): CardState {
  return parseStoredCardState(readJson(STORAGE_KEY)) ?? { ...DEFAULT_CARD_STATE };
}

export interface CardStateApi {
  state: CardState;
  setDesignId: (designId: DesignId) => void;
  setRecipient: (recipient: string) => void;
  setMessage: (message: string) => void;
}

export function useCardState(): CardStateApi {
  const [state, setState] = useState<CardState>(loadInitialState);

  useEffect(() => {
    // A failed write is ignored on purpose: editing keeps working in memory.
    writeJson(STORAGE_KEY, toStoredCardState(state));
  }, [state]);

  const setDesignId = useCallback((designId: DesignId) => {
    setState((current) => ({ ...current, designId }));
  }, []);

  const setRecipient = useCallback((recipient: string) => {
    setState((current) => ({ ...current, recipient: recipient.slice(0, RECIPIENT_MAX_LENGTH) }));
  }, []);

  const setMessage = useCallback((message: string) => {
    setState((current) => ({ ...current, message: message.slice(0, MESSAGE_MAX_LENGTH) }));
  }, []);

  return { state, setDesignId, setRecipient, setMessage };
}
