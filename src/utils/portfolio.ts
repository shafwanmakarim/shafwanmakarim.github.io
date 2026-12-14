import type { AcademicNote } from '../data/portfolioData';

export type NoteCategoryFilter = 'Semua' | AcademicNote['category'];

export const NOTE_FILTER_CATEGORIES: NoteCategoryFilter[] = [
  'Semua',
  'Hukum Tata Negara',
  'Siyasah Syar\'iyyah',
  'Pengantar Ilmu Hukum',
];

export function filterAcademicNotes(
  notes: AcademicNote[],
  category: NoteCategoryFilter
): AcademicNote[] {
  if (category === 'Semua') {
    return notes;
  }
  return notes.filter((note) => note.category === category);
}

export function filterNotesByCategoryKey<
  T extends { categoryKey: 'constitutional' | 'siyasah' | 'intro-law' }
>(notes: T[], categoryKey: 'all' | 'constitutional' | 'siyasah' | 'intro-law'): T[] {
  if (categoryKey === 'all') {
    return notes;
  }
  return notes.filter((note) => note.categoryKey === categoryKey);
}

export function formatReadTime(minutes: number): string {
  const safeMinutes = Math.max(1, Math.round(minutes));
  return `${safeMinutes} menit baca`;
}

export function isValidExternalHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function extractCredentialUuid(url: string): string | null {
  const match = url.match(
    /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
  );
  return match ? match[0] : null;
}

export function buildWhatsAppUrl(phoneDigits: string, pretext: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const trimmedPretext = pretext.trim();
  if (!trimmedPretext) {
    return `https://wa.me/${cleanDigits}`;
  }
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(trimmedPretext)}`;
}

export function buildGoogleMeetInviteUrl(
  email: string,
  title = 'Diskusi Akademik — Shafwan Makarim',
  details = 'Undangan diskusi daring via Google Meet.'
): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    add: email.trim(),
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function extractYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.replace(/^www\./, '');

    if (hostname === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[A-Za-z0-9_-]{6,}$/.test(id) ? id : null;
    }

    if (
      hostname === 'youtube.com' ||
      hostname === 'm.youtube.com' ||
      hostname === 'youtube-nocookie.com'
    ) {
      const segments = parsed.pathname.split('/').filter(Boolean);
      if (
        (segments[0] === 'shorts' ||
          segments[0] === 'embed' ||
          segments[0] === 'live') &&
        segments[1]
      ) {
        return /^[A-Za-z0-9_-]{6,}$/.test(segments[1]) ? segments[1] : null;
      }

      const vParam = parsed.searchParams.get('v');
      return vParam && /^[A-Za-z0-9_-]{6,}$/.test(vParam) ? vParam : null;
    }

    return null;
  } catch {
    return null;
  }
}

export function buildYouTubeEmbedUrl(url: string): string | null {
  const videoId = extractYouTubeVideoId(url);
  if (!videoId) {
    return null;
  }
  const params = new URLSearchParams({
    rel: '0',
    playsinline: '1',
  });
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}
