import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { PWAInstallButton } from './PWAInstallButton';

export function HeroSection() {
  const { copy } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [autoMutedByPolicy, setAutoMutedByPolicy] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || videoFailed) return;

    let cancelled = false;

    const attemptUnmutedPlay = async () => {
      if (cancelled) return;
      try {
        videoEl.defaultMuted = false;
        videoEl.muted = false;
        videoEl.volume = 1;
        await videoEl.play();
        if (!cancelled) {
          setIsMuted(false);
          setAutoMutedByPolicy(false);
        }
      } catch (error) {
        if (cancelled) return;
        const errName = error instanceof DOMException ? error.name : '';

        // Hanya mute jika browser secara eksplisit memblokir autoplay bersuara (NotAllowedError)
        if (errName === 'NotAllowedError') {
          videoEl.muted = true;
          setIsMuted(true);
          setAutoMutedByPolicy(true);
          try {
            await videoEl.play();
          } catch {
            // Biarkan poster dan tombol kontrol tetap tersedia
          }
        }
      }
    };

    const handleCanPlay = () => {
      if (videoEl.paused && !videoEl.ended) {
        void attemptUnmutedPlay();
      }
    };

    void attemptUnmutedPlay();
    videoEl.addEventListener('canplay', handleCanPlay, { once: true });

    return () => {
      cancelled = true;
      videoEl.removeEventListener('canplay', handleCanPlay);
    };
  }, [videoFailed]);

  useEffect(() => {
    if (!autoMutedByPolicy || videoFailed) return;

    const unlockAndPlayWithSound = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (
        target?.closest('[data-testid="hero-video-audio-toggle"]') ||
        target?.closest('[data-testid="hero-video-replay"]')
      ) {
        return;
      }

      const videoEl = videoRef.current;
      if (!videoEl) return;

      videoEl.defaultMuted = false;
      videoEl.muted = false;
      videoEl.volume = 1;
      videoEl.currentTime = 0;
      setIsMuted(false);
      setAutoMutedByPolicy(false);
      setHasEnded(false);
      videoEl.play().catch(() => {});
    };

    window.addEventListener('pointerdown', unlockAndPlayWithSound, {
      once: true,
    });
    window.addEventListener('keydown', unlockAndPlayWithSound, {
      once: true,
    });

    return () => {
      window.removeEventListener('pointerdown', unlockAndPlayWithSound);
      window.removeEventListener('keydown', unlockAndPlayWithSound);
    };
  }, [autoMutedByPolicy, videoFailed]);

  const handleToggleAudio = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const nextMuted = !isMuted;
    videoEl.defaultMuted = nextMuted;
    videoEl.muted = nextMuted;
    if (!nextMuted) {
      videoEl.volume = 1;
    }
    setIsMuted(nextMuted);
    setAutoMutedByPolicy(false);

    if (!nextMuted && (videoEl.ended || videoEl.paused || autoMutedByPolicy)) {
      videoEl.currentTime = 0;
      setHasEnded(false);
      videoEl.play().catch(() => {});
    }
  };

  const handleReplay = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.currentTime = 0;
    videoEl.defaultMuted = false;
    videoEl.muted = false;
    videoEl.volume = 1;
    setIsMuted(false);
    setAutoMutedByPolicy(false);
    setHasEnded(false);
    videoEl.play().catch(() => {
      videoEl.muted = true;
      setIsMuted(true);
      videoEl.play().catch(() => {});
    });
  };

  return (
    <section
      id="beranda"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 transition-colors duration-150 dark:border-[#1E293B] dark:bg-[#0B1120] sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri (atau Kanan pada RTL): Identitas & Narasi Pembuka */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-5 flex items-start gap-3 sm:items-center">
              <span
                aria-hidden="true"
                className="mt-2 h-[1.5px] w-8 shrink-0 bg-[#B45309] dark:bg-[#F59E0B] sm:mt-0"
              />
              <p className="text-xs font-semibold tracking-wide text-[#B45309] dark:text-[#F59E0B]">
                {copy.hero.shortKicker}
              </p>
            </div>

            <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#0F172A] text-balance dark:text-[#F8FAFC] sm:text-5xl lg:text-6xl lg:leading-[1.12]">
              {copy.hero.fullName}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-lg">
              {copy.hero.summary}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={PROFILE_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E293B] dark:bg-[#F8FAFC] dark:text-[#0F172A] dark:hover:bg-[#E2E8F0] sm:w-auto"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>{copy.hero.linkedinCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 opacity-80 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:border-[#94A3B8] hover:bg-[#F1F5F9] dark:border-[#334155] dark:bg-[#131C31] dark:text-[#F1F5F9] dark:hover:border-[#475569] dark:hover:bg-[#1E293B] sm:w-auto"
              >
                <Github className="h-4 w-4 text-[#0F172A] dark:text-[#F1F5F9]" aria-hidden="true" />
                <span>{copy.hero.githubCta}</span>
              </a>

              <PWAInstallButton />
            </div>
          </div>

          {/* Kolom Media: Video Sambutan Lokal (Autoplay Bersuara Sekali Saat Dikunjungi) */}
          <div className="lg:col-span-5">
            <figure className="mx-auto w-full max-w-[320px] sm:max-w-[336px] lg:me-0 lg:ms-auto">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-2.5 shadow-xs dark:border-[#243247] dark:bg-[#131C31]">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#E2E8F0] dark:bg-[#0F172A]">
                  {!videoFailed ? (
                    <>
                      <video
                        ref={videoRef}
                        src={PROFILE_INFO.heroVideoUrl}
                        poster={PROFILE_INFO.heroPosterImage}
                        aria-label={copy.hero.videoTitle}
                        muted={isMuted}
                        playsInline
                        preload="auto"
                        onEnded={() => setHasEnded(true)}
                        onPlay={() => setHasEnded(false)}
                        onError={() => setVideoFailed(true)}
                        data-testid="hero-intro-video"
                        className="h-full w-full object-cover object-top"
                      />

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end gap-2 bg-gradient-to-t from-black/55 via-black/15 to-transparent p-3">
                        <button
                          type="button"
                          onClick={handleToggleAudio}
                          aria-label={
                            isMuted ? copy.hero.unmuteLabel : copy.hero.muteLabel
                          }
                          data-testid="hero-video-audio-toggle"
                          className={`pointer-events-auto inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-[#0F172A]/85 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-[#0F172A] ${
                            autoMutedByPolicy ? 'px-3' : 'w-9'
                          }`}
                        >
                          {isMuted ? (
                            <>
                              <VolumeX className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                              {autoMutedByPolicy && (
                                <span className="whitespace-nowrap">
                                  {copy.hero.tapForSoundCta}
                                </span>
                              )}
                            </>
                          ) : (
                            <Volume2 className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </>
                  ) : (
                    <img
                      src={PROFILE_INFO.heroPosterImage}
                      alt={copy.hero.videoFallbackHint}
                      className="h-full w-full object-cover object-top"
                    />
                  )}
                </div>
              </div>

              <figcaption className="mt-3 flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                <span>{copy.hero.captionLeft}</span>
                {hasEnded && !videoFailed ? (
                  <button
                    type="button"
                    onClick={handleReplay}
                    data-testid="hero-video-replay"
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.hero.replayCta}</span>
                  </button>
                ) : (
                  <span>{copy.hero.captionRight}</span>
                )}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Strip Metadata Institusional Full-Width di Bawah Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#E2E8F0] pt-6 text-xs text-[#475569] dark:border-[#1E293B] dark:text-[#CBD5E1] sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <p className="font-medium text-[#64748B] dark:text-[#94A3B8]">
              {copy.hero.stats.statusLabel}
            </p>
            <p className="mt-1 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {copy.hero.stats.statusValue}
            </p>
          </div>
          <div>
            <p className="font-medium text-[#64748B] dark:text-[#94A3B8]">
              {copy.hero.stats.programLabel}
            </p>
            <p className="mt-1 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {copy.hero.stats.programValue}
            </p>
          </div>
          <div>
            <p className="font-medium text-[#64748B] dark:text-[#94A3B8]">
              {copy.hero.stats.facultyLabel}
            </p>
            <p className="mt-1 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {copy.hero.stats.facultyValue}
            </p>
          </div>
          <div>
            <p className="font-medium text-[#64748B] dark:text-[#94A3B8]">
              {copy.hero.stats.certLabel}
            </p>
            <p className="mt-1 font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              {copy.hero.stats.certValue}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
