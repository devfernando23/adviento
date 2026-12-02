import { ADVENT_CONFIG } from "../data/adventData";

const VERSION_SUFFIX = `v${ADVENT_CONFIG.calendarVersion}`;

const STORAGE_KEYS = {
  openedDays: `advent_3d_opened_days_${VERSION_SUFFIX}`,
  redeemedDays: `advent_3d_redeemed_days_${VERSION_SUFFIX}`,
  previewMode: `advent_3d_preview_mode_${VERSION_SUFFIX}`,
} as const;

const memoryCache = new Map<string, string | null>();

function readRaw(key: string): string | null {
  if (memoryCache.has(key)) {
    return memoryCache.get(key) ?? null;
  }
  try {
    const value = window.localStorage.getItem(key);
    memoryCache.set(key, value);
    return value;
  } catch {
    return null;
  }
}

function writeRaw(key: string, value: string): void {
  memoryCache.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Silencioso en navegación privada o almacenamiento restringido
  }
}

function parseNumberSet(raw: string | null): number[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (n): n is number =>
        typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= 24
    );
  } catch {
    return [];
  }
}

export function loadOpenedDays(): number[] {
  return parseNumberSet(readRaw(STORAGE_KEYS.openedDays));
}

export function saveOpenedDays(days: Iterable<number>): void {
  const uniqueSorted = Array.from(new Set(days)).sort((a, b) => a - b);
  writeRaw(STORAGE_KEYS.openedDays, JSON.stringify(uniqueSorted));
}

export function loadRedeemedDays(): number[] {
  return parseNumberSet(readRaw(STORAGE_KEYS.redeemedDays));
}

export function saveRedeemedDays(days: Iterable<number>): void {
  const uniqueSorted = Array.from(new Set(days)).sort((a, b) => a - b);
  writeRaw(STORAGE_KEYS.redeemedDays, JSON.stringify(uniqueSorted));
}

export function loadPreviewMode(): boolean {
  return readRaw(STORAGE_KEYS.previewMode) === "true";
}

export function savePreviewMode(enabled: boolean): void {
  writeRaw(STORAGE_KEYS.previewMode, enabled ? "true" : "false");
}

/**
 * Resuelve rutas de archivos dentro de `public/` para que funcionen igual
 * en localhost y en subrutas de GitHub Pages (ej. /adviento/).
 */
export function resolvePublicUrl(assetPath?: string): string | undefined {
  if (!assetPath) return undefined;
  if (/^(https?:)?\/\//i.test(assetPath) || assetPath.startsWith("data:")) {
    return assetPath;
  }
  const cleanPath = assetPath.replace(/^\/+/, "");
  const base = import.meta.env.BASE_URL || "./";
  return `${base}${cleanPath}`;
}
