import { useEffect, useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'light' | 'dark';
  fullWidth?: boolean;
}

export function PWAInstallButton({
  variant = 'light',
  fullWidth = false,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { copy } = useLanguage();

  useEffect(() => {
    if (!showIOSGuide) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowIOSGuide(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showIOSGuide]);

  if (isInstalled) {
    return null;
  }

  const baseButtonClasses =
    variant === 'dark'
      ? 'border border-white/20 bg-white/10 text-white hover:bg-white/15'
      : 'border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F1F5F9] dark:border-[#334155] dark:bg-[#131C31] dark:text-[#F1F5F9] dark:hover:bg-[#1E293B]';

  const widthClass = fullWidth ? 'w-full justify-center' : '';

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 ${baseButtonClasses} ${widthClass}`}
      >
        <Download className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
        <span>{copy.pwa.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 ${baseButtonClasses} ${widthClass}`}
        >
          <Smartphone className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
          <span>{copy.pwa.installIos}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs dark:bg-black/75"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="ios-pwa-guide-title"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-2xl border border-[#E2E8F0] bg-white p-6 text-[#0F172A] shadow-xl dark:border-[#243247] dark:bg-[#0F172A] dark:text-[#F1F5F9]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-3 dark:border-[#243247]">
                <h3
                  id="ios-pwa-guide-title"
                  className="font-serif text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  {copy.pwa.iosModalTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={copy.pwa.iosCloseAriaLabel}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] dark:border-[#243247] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <ol className="mt-4 list-decimal space-y-2 ps-5 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                <li>
                  {copy.pwa.iosStep1Prefix}
                  <strong>{copy.pwa.iosStep1Strong}</strong>
                  {copy.pwa.iosStep1Suffix}
                </li>
                <li>
                  {copy.pwa.iosStep2Prefix}
                  <strong>{copy.pwa.iosStep2Strong}</strong>.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#F8FAFC] dark:text-[#0F172A] dark:hover:bg-[#E2E8F0]"
              >
                {copy.pwa.iosUnderstood}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
