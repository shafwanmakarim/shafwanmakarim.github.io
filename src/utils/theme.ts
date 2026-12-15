export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'shafwan-portfolio-theme';

export function isSupportedTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

export function resolveInitialTheme(
  storedValue: string | null | undefined,
  queryParam?: string | null,
  prefersDark = false
): Theme {
  if (isSupportedTheme(queryParam)) {
    return queryParam;
  }
  if (isSupportedTheme(storedValue)) {
    return storedValue;
  }
  return prefersDark ? 'dark' : 'light';
}

export function getNextTheme(theme: Theme): Theme {
  return theme === 'dark' ? 'light' : 'dark';
}
