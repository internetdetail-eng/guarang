// Swap this file's internals for a real backend (Supabase, a REST API, etc.)
// if you want cross-device sync. The get/set/delete shape mirrors the
// window.storage API used in the Claude artifact version, so the rest of
// the app (see hooks/useSystemState.ts) doesn't need to change.

const SAVE_KEY = 'system-save';

export async function loadSave(): Promise<string | null> {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(SAVE_KEY);
  } catch {
    return null;
  }
}

export async function writeSave(value: string): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SAVE_KEY, value);
  } catch {
    // storage unavailable (private browsing, quota, etc.) — fail silently,
    // the app keeps working in-memory for the session.
  }
}

export async function clearSave(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    // ignore
  }
}
