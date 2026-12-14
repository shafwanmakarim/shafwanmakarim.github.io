import { useState, useEffect } from 'react';
import { Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { LOCALE_OPTIONS } from '../utils/i18n';
import { PWAInstallButton } from './PWAInstallButton';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { locale, setLocale, copy } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#F8FAFC]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
        {/* Zona 1: Monogram "SM" + Nama Lengkap */}
        <a
          href="#beranda"
          onClick={closeMenu}
          className="flex min-w-0 shrink-0 items-center gap-2 whitespace-nowrap text-[#0F172A] transition-opacity hover:opacity-85 sm:gap-3"
        >
          <span
            aria-hidden="true"
            dir="ltr"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#0F172A] bg-[#0F172A] font-serif text-sm font-semibold tracking-wider text-[#F8FAFC]"
          >
            {copy.monogram}
          </span>
          <span className="truncate font-serif text-sm font-semibold tracking-tight text-[#0F172A] sm:text-lg">
            {copy.brandName}
          </span>
        </a>

        {/* Zona 2: Tautan Navigasi Utama (Desktop) */}
        <nav
          aria-label={copy.nav.mainAriaLabel}
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {copy.nav.items.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap py-2 text-sm font-medium text-[#475569] underline-offset-4 transition-colors duration-150 hover:text-[#0F172A] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Pengalih Bahasa (ID/EN/AR), Tautan Sosial, CTA & Hamburger 2 Baris */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Pengalih Bahasa ID / EN / AR */}
          <div
            role="group"
            aria-label={copy.nav.languageGroupLabel}
            data-testid="language-switcher"
            dir="ltr"
            className="inline-flex shrink-0 items-center rounded-lg border border-[#E2E8F0] bg-white p-0.5"
          >
            {LOCALE_OPTIONS.map((option) => {
              const active = locale === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => setLocale(option.code)}
                  aria-pressed={active}
                  aria-label={option.ariaLabel}
                  data-testid={`lang-btn-${option.code}`}
                  className={`min-h-[30px] shrink-0 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold transition-colors duration-150 sm:px-2.5 sm:text-xs ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {option.shortLabel}
                </button>
              );
            })}
          </div>

          <a
            href={PROFILE_INFO.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.nav.linkedinAriaLabel}
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-transparent text-[#475569] transition-colors duration-150 hover:border-[#E2E8F0] hover:bg-white hover:text-[#0F172A] sm:inline-flex"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PROFILE_INFO.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.nav.githubAriaLabel}
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-transparent text-[#475569] transition-colors duration-150 hover:border-[#E2E8F0] hover:bg-white hover:text-[#0F172A] sm:inline-flex"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PROFILE_INFO.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1E293B] sm:inline-flex"
          >
            <span>{copy.nav.connectCta}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 rtl:-scale-x-100"
              aria-hidden="true"
            />
          </a>

          {/* Tombol Hamburger Mobile: 2 baris (1 panjang di atas, 1 pendek di bawah) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? copy.nav.closeMenuLabel : copy.nav.openMenuLabel
            }
            data-testid="mobile-hamburger-button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] transition-colors hover:bg-[#F1F5F9] lg:hidden"
          >
            <span
              aria-hidden="true"
              className="flex w-5 flex-col items-end justify-center gap-[5px]"
            >
              <span
                className={`block h-[2px] rounded-full bg-[#0F172A] transition-transform duration-150 ${
                  mobileMenuOpen
                    ? 'w-5 translate-y-[3.5px] rotate-45'
                    : 'w-5'
                }`}
              />
              <span
                className={`block h-[2px] rounded-full bg-[#0F172A] transition-transform duration-150 ${
                  mobileMenuOpen
                    ? 'w-5 -translate-y-[3.5px] -rotate-45'
                    : 'w-3'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Menu Drawer Mobile */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#E2E8F0] bg-white px-4 pb-6 pt-4 shadow-sm lg:hidden"
        >
          <nav
            aria-label={copy.nav.mobileAriaLabel}
            className="flex flex-col gap-1"
          >
            {copy.nav.items.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#94A3B8] rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-4">
            <a
              href={PROFILE_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>{copy.nav.connectLinkedIn}</span>
            </a>

            <a
              href={PROFILE_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>{copy.nav.githubProfile}</span>
            </a>

            <PWAInstallButton fullWidth />
          </div>
        </div>
      )}
    </header>
  );
}
