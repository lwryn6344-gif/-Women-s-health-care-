export type LanguageCode =
  | 'ar'
  | 'en'
  | 'fr'
  | 'es'
  | 'de'
  | 'tr'
  | 'hi'
  | 'zh'
  | 'ja'
  | 'pt'
  | 'ur'
  | 'id';

export type ActiveTab = 'cycle' | 'pregnancy' | 'nutrition' | 'scanner' | 'oasis' | 'history';

export type SymptomTiming = 'pms' | 'during' | 'post';

export interface AppSettings {
  language: LanguageCode;
  lastPeriodDate: string; // YYYY-MM-DD
  cycleLength: number;
  periodDuration: number;
  symptomTiming: SymptomTiming;
  selectedSymptoms: string[];
  symptomNotes: string;
  lmpDate: string; // YYYY-MM-DD
  activeTab: ActiveTab;
  lockEnabled: boolean;
  pinHash: string | null;
  webAuthnCredentialId: string | null;
}

export interface MedicalKeyPoint {
  label: string;
  explanation: string;
  statusNote: string;
}

export interface HealthHistoryEntry {
  id: string;
  category: 'cycle' | 'pregnancy' | 'medical';
  createdAt: string;
  title: string;
  summary: string;
  details: string;
  symptoms?: string[];
  duration?: string;
  severity?: string;
  possibleCauses?: string;
  homeRemedies?: string;
  homeRemediesTips?: string[];
  whenToSeeDoctor?: string;
  warningSigns?: string[];
  keyPoints?: MedicalKeyPoint[];
  guidance?: string;
  questionsForDoctor?: string[];
  disclaimer?: string;
  language?: string;
}

const SETTINGS_KEY = 'womens_care_settings_v1';
const HISTORY_FALLBACK_KEY = 'womens_care_history_fallback_v1';
const DB_NAME = 'womens_care_db';
const DB_VERSION = 1;
const STORE_NAME = 'health_history';

function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function daysAgoIso(days: number): string {
  const dt = new Date();
  dt.setDate(dt.getDate() - days);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultSettings(): AppSettings {
  const browserLang = typeof navigator !== 'undefined' ? navigator.language.slice(0, 2).toLowerCase() : 'en';
  const supported: LanguageCode[] = ['ar', 'en', 'fr', 'es', 'de', 'tr', 'hi', 'zh', 'ja', 'pt', 'ur', 'id'];
  const defaultLang: LanguageCode = supported.includes(browserLang as LanguageCode)
    ? (browserLang as LanguageCode)
    : 'en';

  return {
    language: defaultLang,
    lastPeriodDate: daysAgoIso(12),
    cycleLength: 28,
    periodDuration: 5,
    symptomTiming: 'pms',
    selectedSymptoms: [],
    symptomNotes: '',
    lmpDate: daysAgoIso(98), // ~14 weeks default sample
    activeTab: 'cycle',
    lockEnabled: false,
    pinHash: null,
    webAuthnCredentialId: null,
  };
}

export function loadSettings(): AppSettings {
  const defaults = getDefaultSettings();
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      ...defaults,
      ...parsed,
      cycleLength:
        typeof parsed.cycleLength === 'number' && parsed.cycleLength >= 20 && parsed.cycleLength <= 45
          ? parsed.cycleLength
          : defaults.cycleLength,
      periodDuration:
        typeof parsed.periodDuration === 'number' && parsed.periodDuration >= 2 && parsed.periodDuration <= 10
          ? parsed.periodDuration
          : defaults.periodDuration,
      lastPeriodDate: parsed.lastPeriodDate || defaults.lastPeriodDate || todayIso(),
      lmpDate: parsed.lmpDate || defaults.lmpDate || todayIso(),
    };
  } catch {
    return defaults;
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

function openHistoryDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
        store.createIndex('category', 'category', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('IndexedDB open failed'));
  });
}

function readFallbackHistory(): HealthHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_FALLBACK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as HealthHistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function writeFallbackHistory(entries: HealthHistoryEntry[]): void {
  try {
    localStorage.setItem(HISTORY_FALLBACK_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage errors
  }
}

export async function getAllHistory(): Promise<HealthHistoryEntry[]> {
  try {
    const db = await openHistoryDB();
    const entries = await new Promise<HealthHistoryEntry[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as HealthHistoryEntry[]) || []);
      req.onerror = () => reject(req.error);
    });
    db.close();
    const sorted = entries.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    writeFallbackHistory(sorted);
    return sorted;
  } catch {
    return readFallbackHistory().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
}

export async function addHistoryEntry(entry: HealthHistoryEntry): Promise<HealthHistoryEntry[]> {
  const currentFallback = readFallbackHistory();
  const nextFallback = [entry, ...currentFallback.filter((item) => item.id !== entry.id)];
  writeFallbackHistory(nextFallback);

  try {
    const db = await openHistoryDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(entry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Fallback already written
  }

  return getAllHistory();
}

export async function deleteHistoryEntry(id: string): Promise<HealthHistoryEntry[]> {
  const nextFallback = readFallbackHistory().filter((item) => item.id !== id);
  writeFallbackHistory(nextFallback);

  try {
    const db = await openHistoryDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Fallback already updated
  }

  return getAllHistory();
}

export async function clearAllLocalData(): Promise<void> {
  try {
    localStorage.removeItem(SETTINGS_KEY);
    localStorage.removeItem(HISTORY_FALLBACK_KEY);
  } catch {
    // Ignore
  }

  try {
    const db = await openHistoryDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Ignore
  }
}

export async function hashPin(pin: string): Promise<string> {
  const salted = `womens-care-pin-v1:${pin}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(salted);
    const hashBuffer = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Simple fallback if SubtleCrypto unavailable in non-secure context
  let h = 2166136261;
  for (let i = 0; i < salted.length; i++) {
    h ^= salted.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return `fnv-${(h >>> 0).toString(16)}`;
}
