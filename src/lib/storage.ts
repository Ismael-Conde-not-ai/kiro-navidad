/**
 * The only module that touches `localStorage`. Every call is guarded because
 * storage can be disabled, full, or contain data written by someone else.
 */

function getStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    // Accessing the property throws a SecurityError when storage is blocked.
    return null;
  }
}

/** Returns the parsed value, or `undefined` if it is missing, unreadable or not valid JSON. */
export function readJson(key: string): unknown {
  try {
    const raw = getStorage()?.getItem(key);
    return raw == null ? undefined : (JSON.parse(raw) as unknown);
  } catch {
    return undefined;
  }
}

/** Returns `false` when the value could not be stored (blocked storage or quota exceeded). */
export function writeJson(key: string, value: unknown): boolean {
  const storage = getStorage();
  if (!storage) {
    return false;
  }
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
