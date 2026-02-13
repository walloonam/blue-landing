const STORAGE_KEY = 'myflow.v1';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.version !== 1) return null;
    return parsed.state ?? null;
  } catch {
    return null;
  }
}

export function saveState(state) {
  const payload = {
    version: 1,
    savedAt: new Date().toISOString(),
    state
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

