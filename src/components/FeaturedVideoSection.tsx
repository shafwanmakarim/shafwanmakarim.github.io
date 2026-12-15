import { ArrowUpRight, Play } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { buildYouTubeEmbedUrl } from '../utils/portfolio';

export function FeaturedVideoSection() {
  const { copy } = useLanguage();
  const youtubeUrl = PROFILE_INFO.links.featuredYouTubeUrl;
  const embedUrl = buildYouTubeEmbedUrl(youtubeUrl);

  return (
    <section
      id="video-pilihan"
      className="border-b border-[#E2E8F0] bg-white py-16 transition-colors duration-150 dark:border-[#1E293B] dark:bg-[#0F172A] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Deskripsi & Tautan YouTube Langsung */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#B45309] dark:text-[#F59E0B]">
              {copy.featuredVideo.kicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F172A] text-balance dark:text-[#F8FAFC] sm:text-4xl">
              {copy.featuredVideo.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {copy.featuredVideo.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="featured-youtube-cta"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E293B] dark:bg-[#F8FAFC] dark:text-[#0F172A] dark:hover:bg-[#E2E8F0]"
              >
                <Play className="h-4 w-4 text-[#F59E0B] dark:text-[#B45309]" aria-hidden="true" />
                <span>{copy.featuredVideo.watchCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 opacity-80 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Kolom Pemutar Video YouTube 16:9 */}
          <div className="lg:col-span-7">
            <figure>
              <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#0F172A] dark:border-[#243247]">
                {embedUrl && (
                  <iframe
                    src={embedUrl}
                    title={copy.featuredVideo.videoTitle}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                    data-testid="featured-youtube-embed"
                    className="h-full w-full border-0"
                  />
                )}
              </div>

              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                <span>{copy.featuredVideo.captionLeft}</span>
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  data-testid="featured-youtube-link"
                  className="font-mono font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                >
                  youtu.be/niTg2QYi6QI
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
