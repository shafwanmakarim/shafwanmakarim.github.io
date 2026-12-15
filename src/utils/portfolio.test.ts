import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMIC_NOTES,
  CREDENTIAL_INFO,
  PROFILE_INFO,
} from '../data/portfolioData';
import { PORTFOLIO_TRANSLATIONS } from '../data/translations';
import {
  formatNoteCountLocalized,
  formatReadTimeLocalized,
  getLocaleDirection,
  resolveInitialLocale,
} from './i18n';
import {
  buildGoogleMeetInviteUrl,
  buildWhatsAppUrl,
  buildYouTubeEmbedUrl,
  extractCredentialUuid,
  extractYouTubeVideoId,
  filterAcademicNotes,
  filterNotesByCategoryKey,
  formatReadTime,
  isValidExternalHttpsUrl,
} from './portfolio';
import {
  getNextTheme,
  isSupportedTheme,
  resolveInitialTheme,
} from './theme';

test('filterAcademicNotes returns all notes when filter is Semua', () => {
  const result = filterAcademicNotes(ACADEMIC_NOTES, 'Semua');
  assert.equal(result.length, ACADEMIC_NOTES.length);
});

test('filterAcademicNotes filters accurately by category', () => {
  const siyasah = filterAcademicNotes(ACADEMIC_NOTES, 'Siyasah Syar\'iyyah');
  assert.equal(siyasah.length, 1);
  assert.equal(siyasah[0]?.id, 'negara-hukum-siyasah');

  const htn = filterAcademicNotes(ACADEMIC_NOTES, 'Hukum Tata Negara');
  assert.equal(htn.length, 1);
  assert.equal(htn[0]?.id, 'ulasan-literasi-ai-hukum');
});

test('formatReadTime clamps minimum to 1 minute and formats Indonesian label', () => {
  assert.equal(formatReadTime(0), '1 menit baca');
  assert.equal(formatReadTime(4.6), '5 menit baca');
});

test('profile and credential external links use valid HTTPS URLs and matching credential ID', () => {
  assert.equal(isValidExternalHttpsUrl(PROFILE_INFO.links.linkedin), true);
  assert.equal(isValidExternalHttpsUrl(PROFILE_INFO.links.github), true);
  assert.equal(PROFILE_INFO.links.github, 'https://github.com/shafwanmakarim');
  assert.equal(isValidExternalHttpsUrl(CREDENTIAL_INFO.verificationUrl), true);

  const extractedId = extractCredentialUuid(CREDENTIAL_INFO.verificationUrl);
  assert.equal(extractedId, CREDENTIAL_INFO.credentialId);
});

test('fullName contains no academic title prefixes or suffixes', () => {
  assert.equal(PROFILE_INFO.fullName, 'Shafwan Makarim');
  assert.equal(/\b(S\.H\.|M\.H\.|Dr\.|Prof\.)\b/i.test(PROFILE_INFO.fullName), false);
});

test('buildWhatsAppUrl sanitizes phone digits and encodes greeting pretext', () => {
  const url = buildWhatsAppUrl(
    PROFILE_INFO.links.whatsapp.displayNumber,
    PROFILE_INFO.links.whatsapp.defaultPretext
  );
  assert.equal(url.startsWith('https://wa.me/6281331751075?text='), true);
  assert.equal(url.includes("Assalamu'alaikum") || url.includes('Assalamu%27alaikum'), true);
  assert.equal(
    buildWhatsAppUrl('+62 813-3175-1075', '   '),
    'https://wa.me/6281331751075'
  );
});

test('buildGoogleMeetInviteUrl targets Google Calendar with student email guest', () => {
  const meetUrl = buildGoogleMeetInviteUrl(
    PROFILE_INFO.links.googleWorkspace.email,
    PROFILE_INFO.links.googleWorkspace.defaultMeetTitle,
    PROFILE_INFO.links.googleWorkspace.defaultMeetDetails
  );
  const parsed = new URL(meetUrl);
  assert.equal(parsed.origin, 'https://calendar.google.com');
  assert.equal(parsed.searchParams.get('action'), 'TEMPLATE');
  assert.equal(
    parsed.searchParams.get('add'),
    '260203110116@student.uin-malang.ac.id'
  );
});

test('i18n direction and initial locale resolution handle ID, EN, and AR', () => {
  assert.equal(getLocaleDirection('id'), 'ltr');
  assert.equal(getLocaleDirection('en'), 'ltr');
  assert.equal(getLocaleDirection('ar'), 'rtl');

  assert.equal(resolveInitialLocale(null, null), 'id');
  assert.equal(resolveInitialLocale('en', null), 'en');
  assert.equal(resolveInitialLocale('en', 'ar'), 'ar');
  assert.equal(resolveInitialLocale('fr', 'de'), 'id');
});

test('localized read time and note counts format cleanly in ID, EN, and AR', () => {
  assert.equal(formatReadTimeLocalized(4, 'id'), '4 menit baca');
  assert.equal(formatReadTimeLocalized(4, 'en'), '4 min read');
  assert.equal(formatReadTimeLocalized(4, 'ar'), '4 دقائق للقراءة');

  assert.equal(formatNoteCountLocalized(3, 'id'), '3 tulisan');
  assert.equal(formatNoteCountLocalized(1, 'en'), '1 note');
  assert.equal(formatNoteCountLocalized(3, 'en'), '3 notes');
  assert.equal(formatNoteCountLocalized(3, 'ar'), '3 مقالات');
});

test('all three translations have consistent counts and clean names without academic titles', () => {
  for (const locale of ['id', 'en', 'ar'] as const) {
    const t = PORTFOLIO_TRANSLATIONS[locale];
    assert.equal(t.nav.items.length, 5);
    assert.equal(t.interests.items.length, 3);
    assert.equal(t.notesSection.activities.length, 2);
    assert.equal(t.notesSection.notes.length, 3);
    assert.equal(filterNotesByCategoryKey(t.notesSection.notes, 'all').length, 3);
    assert.equal(filterNotesByCategoryKey(t.notesSection.notes, 'siyasah').length, 1);
    assert.equal(/\b(S\.H\.|M\.H\.|Dr\.|Prof\.|LL\.B\.|LL\.M\.)\b/i.test(t.hero.fullName), false);
  }
});

test('PROFILE_INFO uses uploaded local MP4 video and YouTube parser handles Shorts/standard URLs', () => {
  assert.equal(PROFILE_INFO.heroVideoUrl.endsWith('.mp4'), true);
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/shorts/ejLro0s-fG8'),
    'ejLro0s-fG8'
  );
  assert.equal(
    extractYouTubeVideoId('https://youtu.be/ejLro0s-fG8'),
    'ejLro0s-fG8'
  );
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/watch?v=ejLro0s-fG8'),
    'ejLro0s-fG8'
  );
  assert.equal(extractYouTubeVideoId('https://example.com/not-youtube'), null);

  const embedUrl = buildYouTubeEmbedUrl('https://www.youtube.com/shorts/ejLro0s-fG8');
  assert.equal(embedUrl, 'https://www.youtube.com/embed/ejLro0s-fG8?rel=0&playsinline=1');
  assert.equal(buildYouTubeEmbedUrl('invalid-url'), null);
});

test('featuredYouTubeUrl above footer resolves valid YouTube ID, embed URL, and localized copy', () => {
  assert.equal(
    PROFILE_INFO.links.featuredYouTubeUrl,
    'https://youtu.be/niTg2QYi6QI?si=WxCvdbO0oDHyt_xw'
  );
  assert.equal(extractYouTubeVideoId(PROFILE_INFO.links.featuredYouTubeUrl), 'niTg2QYi6QI');
  assert.equal(
    buildYouTubeEmbedUrl(PROFILE_INFO.links.featuredYouTubeUrl),
    'https://www.youtube.com/embed/niTg2QYi6QI?rel=0&playsinline=1'
  );

  for (const locale of ['id', 'en', 'ar'] as const) {
    const fv = PORTFOLIO_TRANSLATIONS[locale].featuredVideo;
    assert.ok(fv.kicker.length > 0);
    assert.ok(fv.heading.length > 0);
    assert.ok(fv.watchCta.length > 0);
  }
});

test('theme helpers resolve initial theme, toggle cleanly, and have localized nav labels', () => {
  assert.equal(isSupportedTheme('light'), true);
  assert.equal(isSupportedTheme('dark'), true);
  assert.equal(isSupportedTheme('sepia'), false);

  assert.equal(resolveInitialTheme(null, null, false), 'light');
  assert.equal(resolveInitialTheme(null, null, true), 'dark');
  assert.equal(resolveInitialTheme('dark', null, false), 'dark');
  assert.equal(resolveInitialTheme('dark', 'light', true), 'light');
  assert.equal(resolveInitialTheme('light', 'dark', false), 'dark');

  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');

  for (const locale of ['id', 'en', 'ar'] as const) {
    const nav = PORTFOLIO_TRANSLATIONS[locale].nav;
    assert.ok(nav.switchToDarkLabel.length > 0);
    assert.ok(nav.switchToLightLabel.length > 0);
  }
});
