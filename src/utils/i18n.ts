export type Locale = 'id' | 'en' | 'ar';

export type TextDirection = 'ltr' | 'rtl';

export interface LocaleOption {
  code: Locale;
  shortLabel: string;
  nativeLabel: string;
  ariaLabel: string;
}

export const LOCALE_STORAGE_KEY = 'shafwan-portfolio-locale';

export const LOCALE_OPTIONS: LocaleOption[] = [
  {
    code: 'id',
    shortLabel: 'ID',
    nativeLabel: 'Indonesia',
    ariaLabel: 'Bahasa Indonesia',
  },
  {
    code: 'en',
    shortLabel: 'EN',
    nativeLabel: 'English',
    ariaLabel: 'English',
  },
  {
    code: 'ar',
    shortLabel: 'AR',
    nativeLabel: 'العربية',
    ariaLabel: 'العربية (Arabic)',
  },
];

export function isSupportedLocale(value: unknown): value is Locale {
  return value === 'id' || value === 'en' || value === 'ar';
}

export function getLocaleDirection(locale: Locale): TextDirection {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function resolveInitialLocale(
  storedValue: string | null | undefined,
  queryParam?: string | null
): Locale {
  if (isSupportedLocale(queryParam)) {
    return queryParam;
  }
  if (isSupportedLocale(storedValue)) {
    return storedValue;
  }
  return 'id';
}

export function formatReadTimeLocalized(minutes: number, locale: Locale): string {
  const safeMinutes = Math.max(1, Math.round(minutes));
  switch (locale) {
    case 'en':
      return `${safeMinutes} min read`;
    case 'ar':
      return `${safeMinutes} دقائق للقراءة`;
    case 'id':
    default:
      return `${safeMinutes} menit baca`;
  }
}

export function formatNoteCountLocalized(count: number, locale: Locale): string {
  switch (locale) {
    case 'en':
      return count === 1 ? '1 note' : `${count} notes`;
    case 'ar':
      return `${count} ${count === 1 ? 'مقالة' : 'مقالات'}`;
    case 'id':
    default:
      return `${count} tulisan`;
  }
}
