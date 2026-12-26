const DISCOVERED_KEY = 'intro2elements:discovered:v1';
const FAVORITES_KEY = 'intro2elements:favorites:v1';
const SOUND_KEY = 'intro2elements:sound:v1';

function readNumberSet(key: string): Set<number> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 118));
  } catch {
    return new Set();
  }
}

function writeNumberSet(key: string, values: ReadonlySet<number>): void {
  try {
    window.localStorage.setItem(key, JSON.stringify([...values].sort((a, b) => a - b)));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadDiscovered(): Set<number> {
  return readNumberSet(DISCOVERED_KEY);
}

export function saveDiscovered(values: ReadonlySet<number>): void {
  writeNumberSet(DISCOVERED_KEY, values);
}

export function loadFavorites(): Set<number> {
  return readNumberSet(FAVORITES_KEY);
}

export function saveFavorites(values: ReadonlySet<number>): void {
  writeNumberSet(FAVORITES_KEY, values);
}

export function loadSoundEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === '1';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(SOUND_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}
