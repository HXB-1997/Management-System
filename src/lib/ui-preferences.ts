export const themeStorageKey = "nexus-theme";
export const sidebarStorageKey = "nexus-sidebar-collapsed";

const preferenceChangeEvent = "nexus-ui-preference-change";

export type ThemePreference = "light" | "dark";

export function parseThemePreference(value: string | null): ThemePreference | null {
  return value === "light" || value === "dark" ? value : null;
}

export function parseCollapsedPreference(value: string | null) {
  if (value === "true") return true;
  if (value === "false") return false;
  return null;
}

function subscribeToPreference(
  key: typeof themeStorageKey | typeof sidebarStorageKey,
  listener: () => void,
) {
  if (typeof window === "undefined") return () => undefined;

  const handleStorage = (event: StorageEvent) => {
    if (event.key === key) listener();
  };
  const handlePreferenceChange = (event: Event) => {
    if (event instanceof CustomEvent && event.detail === key) listener();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(preferenceChangeEvent, handlePreferenceChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(preferenceChangeEvent, handlePreferenceChange);
  };
}

export function subscribeThemePreference(listener: () => void) {
  const unsubscribe = subscribeToPreference(themeStorageKey, listener);
  if (typeof window === "undefined") return unsubscribe;

  const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
  colorScheme.addEventListener("change", listener);
  return () => {
    unsubscribe();
    colorScheme.removeEventListener("change", listener);
  };
}

export function subscribeCollapsedPreference(listener: () => void) {
  return subscribeToPreference(sidebarStorageKey, listener);
}

export function getThemePreferenceSnapshot(): ThemePreference {
  if (typeof window === "undefined") return "light";
  const stored = parseThemePreference(window.localStorage.getItem(themeStorageKey));
  if (stored) return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function getCollapsedPreferenceSnapshot() {
  if (typeof window === "undefined") return false;
  return parseCollapsedPreference(window.localStorage.getItem(sidebarStorageKey)) ?? false;
}

export function setThemePreference(value: ThemePreference) {
  window.localStorage.setItem(themeStorageKey, value);
  window.dispatchEvent(new CustomEvent(preferenceChangeEvent, { detail: themeStorageKey }));
}

export function setCollapsedPreference(value: boolean) {
  window.localStorage.setItem(sidebarStorageKey, String(value));
  window.dispatchEvent(new CustomEvent(preferenceChangeEvent, { detail: sidebarStorageKey }));
}
