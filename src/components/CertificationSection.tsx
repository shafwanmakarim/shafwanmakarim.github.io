import { useState } from 'react';
import { ArrowUpRight, Check, Copy, ShieldCheck } from 'lucide-react';
import { CREDENTIAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export function CertificationSection() {
  const [copied, setCopied] = useState(false);
  const { copy } = useLanguage();

  const handleCopyCredentialId = async () => {
    try {
      await navigator.clipboard.writeText(CREDENTIAL_INFO.credentialId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback jika clipboard API dibatasi browser
      setCopied(false);
    }
  };

  return (
    <section
      id="sertifikasi"
      className="border-b border-[#E2E8F0] bg-white py-16 transition-colors duration-150 dark:border-[#1E293B] dark:bg-[#0F172A] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#B45309] dark:text-[#F59E0B]">
            {copy.certification.kicker}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F172A] text-balance dark:text-[#F8FAFC] sm:text-4xl">
            {copy.certification.heading}
          </h2>
        </div>

        {/* Kartu Kredensial Resmi (Verified Credential Card) */}
        <article className="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 dark:border-[#243247] dark:bg-[#162033] sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              {/* Lencana Verifikasi Digital Institusional */}
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.certification.badgeText}</span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC] sm:text-3xl">
                {copy.certification.certificateTitle}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
                {copy.certification.description}
              </p>

              {/* Metadata Terstruktur Penerbit & ID Kredensial */}
              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E2E8F0] pt-5 dark:border-[#243247] sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <dt className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {copy.certification.issuerLabel}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {copy.certification.issuerValue}
                  </dd>
                </div>

                <div className="sm:col-span-7">
                  <dt className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {copy.certification.credentialIdLabel}
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-2.5">
                    <code
                      dir="ltr"
                      className="break-all font-mono text-xs font-medium tabular-nums text-[#0F172A] dark:text-[#F1F5F9] sm:break-normal sm:text-sm"
                    >
                      {CREDENTIAL_INFO.credentialId}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyCredentialId}
                      aria-label={copy.certification.copyIdAriaLabel}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-medium text-[#334155] transition-colors hover:bg-[#F1F5F9] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#E2E8F0] dark:hover:bg-[#1E293B]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                          <span>{copy.certification.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.certification.copyIdLabel}</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Aksi Verifikasi Eksternal Langsung */}
            <div className="flex w-full shrink-0 flex-col items-start lg:w-auto lg:items-end">
              <a
                href={CREDENTIAL_INFO.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] lg:w-auto"
              >
                <span>{copy.certification.verifyCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
              <p className="mt-2.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                {copy.certification.verifyHint}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
