import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, RotateCcw, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../utils/portfolio';

export function WhatsAppWidget() {
  const { copy } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(copy.whatsappWidget.defaultPretext);
  const prevDefaultRef = useRef(copy.whatsappWidget.defaultPretext);

  useEffect(() => {
    if (message === prevDefaultRef.current) {
      setMessage(copy.whatsappWidget.defaultPretext);
    }
    prevDefaultRef.current = copy.whatsappWidget.defaultPretext;
  }, [copy.whatsappWidget.defaultPretext, message]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const whatsappUrl = buildWhatsAppUrl(
    PROFILE_INFO.links.whatsapp.digits,
    message
  );

  const isEdited = message !== copy.whatsappWidget.defaultPretext;

  return (
    <div className="fixed bottom-4 end-4 z-40 flex flex-col items-end gap-3">
      {/* Panel Komposer Pretext WhatsApp */}
      {isOpen && (
        <section
          id="whatsapp-widget-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="whatsapp-widget-title"
          className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xl dark:border-[#243247] dark:bg-[#0F172A]"
        >
          <div className="flex items-start justify-between gap-3 bg-[#0F172A] px-4 py-3.5 text-white dark:bg-[#162033]">
            <div>
              <h2
                id="whatsapp-widget-title"
                className="font-serif text-base font-semibold text-white"
              >
                {copy.brandName}
              </h2>
              <p className="mt-0.5 font-mono text-xs tabular-nums text-[#CBD5E1]">
                {copy.footer.whatsappPrefix} ·{' '}
                <span dir="ltr" className="inline-block">
                  {PROFILE_INFO.links.whatsapp.displayNumber}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={copy.whatsappWidget.closeAriaLabel}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="wa-pretext-input"
                className="text-xs font-semibold text-[#334155] dark:text-[#E2E8F0]"
              >
                {copy.whatsappWidget.pretextLabel}
              </label>
              {isEdited && (
                <button
                  type="button"
                  onClick={() => setMessage(copy.whatsappWidget.defaultPretext)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#B45309] hover:underline dark:text-[#F59E0B]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{copy.whatsappWidget.resetLabel}</span>
                </button>
              )}
            </div>

            <textarea
              id="wa-pretext-input"
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={copy.whatsappWidget.placeholder}
              className="mt-2 w-full resize-none rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-[#334155] dark:bg-[#162033] dark:text-[#F8FAFC] dark:placeholder:text-[#64748B] dark:focus:border-[#60A5FA] dark:focus:bg-[#1E293B]"
            />

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{copy.whatsappWidget.sendCta}</span>
              <ArrowUpRight
                className="h-4 w-4 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </a>
          </div>
        </section>
      )}

      {/* Tombol Pemicu Floating Widget */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="whatsapp-widget-panel"
        aria-label={
          isOpen
            ? copy.whatsappWidget.closeAriaLabel
            : copy.whatsappWidget.openAriaLabel
        }
        data-testid="whatsapp-widget-trigger"
        className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#0F172A] bg-[#0F172A] px-4 text-sm font-semibold text-white shadow-lg transition-colors duration-150 hover:bg-[#1E293B] dark:border-[#334155] dark:bg-[#162033] dark:hover:bg-[#1E293B]"
      >
        <MessageCircle className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
        <span>{copy.whatsappWidget.triggerLabel}</span>
      </button>
    </div>
  );
}
