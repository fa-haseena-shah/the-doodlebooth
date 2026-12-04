export const STRIP_STORAGE_KEY = "doodlebooth-final-strip";
export const STRIP_COUNT_STORAGE_KEY = "doodlebooth-strip-count";
export const STRIP_STORAGE_EVENT = "doodlebooth-strip-updated";

export function saveStrip(stripUrl: string, stripCount: number) {
  window.sessionStorage.setItem(STRIP_STORAGE_KEY, stripUrl);
  window.sessionStorage.setItem(STRIP_COUNT_STORAGE_KEY, String(stripCount));
  window.dispatchEvent(new Event(STRIP_STORAGE_EVENT));
}

export function clearStrip() {
  window.sessionStorage.removeItem(STRIP_STORAGE_KEY);
  window.sessionStorage.removeItem(STRIP_COUNT_STORAGE_KEY);
  window.dispatchEvent(new Event(STRIP_STORAGE_EVENT));
}
