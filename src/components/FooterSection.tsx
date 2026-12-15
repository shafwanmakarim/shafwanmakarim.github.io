import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  MessageSquare,
  Video,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { buildGoogleMeetInviteUrl, buildWhatsAppUrl } from '../utils/portfolio';
import { PWAInstallButton } from './PWAInstallButton';

export function FooterSection() {
  const [copiedChatEmail, setCopiedChatEmail] = useState(false);
  const { copy } = useLanguage();

  const googleMeetUrl = buildGoogleMeetInviteUrl(
    PROFILE_INFO.links.googleWorkspace.email,
    copy.footer.googleMeetTitle,
    copy.footer.googleMeetDetails
  );

  const handleCopyGoogleChatEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.links.googleWorkspace.email);
      setCopiedChatEmail(true);
      window.setTimeout(() => setCopiedChatEmail(false), 2000);
    } catch {
      setCopiedChatEmail(false);
    }
  };

  return (
    <footer
      id="kontak"
      className="bg-[#0F172A] text-[#F8FAFC] transition-colors duration-150 dark:bg-[#070B14]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Ajakan Diskusi & Kolaborasi */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#F59E0B]">
              {copy.footer.kicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
              {copy.footer.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
              {copy.footer.description}
            </p>
          </div>

          {/* Tautan Kontak Ringkas (Ikon + Teks Singkat) */}
          <div className="flex flex-col gap-3 lg:col-span-6">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn · /in/shafwan-makarim"
                title="LinkedIn · /in/shafwan-makarim"
                className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span className="truncate">{copy.footer.linkedinLabel}</span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1] rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub · @shafwanmakarim"
                title="GitHub · @shafwanmakarim"
                className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Github className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span className="truncate">{copy.footer.githubLabel}</span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1] rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${PROFILE_INFO.links.email}`}
                aria-label={`${copy.footer.emailPrefix} · ${PROFILE_INFO.links.email}`}
                title={PROFILE_INFO.links.email}
                className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span className="truncate">{copy.footer.emailPrefix}</span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1] rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>

              <a
                href={googleMeetUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.footer.googleMeetLabel}
                title={`${copy.footer.googleMeetShortLabel} · ${PROFILE_INFO.links.googleWorkspace.email}`}
                className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Video className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span className="truncate">{copy.footer.googleMeetShortLabel}</span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1] rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>

              <div className="flex min-h-[44px] items-center justify-between gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-white">
                <a
                  href={PROFILE_INFO.links.googleWorkspace.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${copy.footer.googleChatTitle} · ${PROFILE_INFO.links.googleWorkspace.email}`}
                  title={`${copy.footer.googleChatTitle} · ${PROFILE_INFO.links.googleWorkspace.email}`}
                  className="flex min-w-0 items-center gap-2 transition-opacity hover:opacity-85"
                >
                  <MessageSquare className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span className="truncate">{copy.footer.googleChatTitle}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyGoogleChatEmail}
                  aria-label={copy.footer.copyChatAriaLabel}
                  title={
                    copiedChatEmail
                      ? copy.footer.copiedLabel
                      : PROFILE_INFO.links.googleWorkspace.email
                  }
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  {copiedChatEmail ? (
                    <Check className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href={buildWhatsAppUrl(
                  PROFILE_INFO.links.whatsapp.digits,
                  copy.footer.whatsappPretext
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.footer.whatsappPrefix} · ${PROFILE_INFO.links.whatsapp.displayNumber}`}
                title={PROFILE_INFO.links.whatsapp.displayNumber}
                className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span className="truncate">{copy.footer.whatsappPrefix}</span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1] rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#94A3B8]">
              <span dir="ltr">{PROFILE_INFO.links.email}</span>
              <span aria-hidden="true">·</span>
              <span dir="ltr">{PROFILE_INFO.links.whatsapp.displayNumber}</span>
              {copiedChatEmail && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#F59E0B]">
                    {copy.footer.copiedLabel}
                  </span>
                </>
              )}
            </div>

            <PWAInstallButton variant="dark" fullWidth />
          </div>
        </div>

        {/* Baris Copyright */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>{copy.footer.copyright}</p>
          <p>{copy.footer.facultyNote}</p>
        </div>
      </div>
    </footer>
  );
}
