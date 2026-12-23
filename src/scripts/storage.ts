/**
 * localStorage that never throws. Some browsers block storage (privacy
 * modes, disabled cookies); preferences then last for the page only.
 */

export function readSetting(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeSetting(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage unavailable; the in-page state still applies.
  }
}
