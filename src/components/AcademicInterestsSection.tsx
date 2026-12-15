import { Cpu, Landmark, Scale } from 'lucide-react';
import type { AcademicInterest } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

function renderInterestIcon(id: AcademicInterest['id']) {
  switch (id) {
    case 'constitutional':
      return <Landmark className="h-5 w-5 text-[#0F172A] dark:text-[#F8FAFC]" aria-hidden="true" />;
    case 'siyasah':
      return <Scale className="h-5 w-5 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />;
    case 'legal-tech':
      return <Cpu className="h-5 w-5 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />;
  }
}

export function AcademicInterestsSection() {
  const { copy } = useLanguage();

  return (
    <section
      id="minat-kajian"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 transition-colors duration-150 dark:border-[#1E293B] dark:bg-[#0B1120] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#B45309] dark:text-[#F59E0B]">
            {copy.interests.kicker}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F172A] text-balance dark:text-[#F8FAFC] sm:text-4xl">
            {copy.interests.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {copy.interests.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.interests.items.map((interest) => (
            <article
              key={interest.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-colors duration-150 hover:border-[#CBD5E1] dark:border-[#243247] dark:bg-[#131C31] dark:hover:border-[#334155] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#243247] dark:bg-[#162033]">
                    {renderInterestIcon(interest.id)}
                  </div>
                  <span
                    dir="ltr"
                    className="font-mono text-xs font-medium tabular-nums text-[#64748B] dark:text-[#94A3B8]"
                  >
                    {interest.number}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC]">
                  {interest.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#B45309] dark:text-[#F59E0B]">
                  {interest.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {interest.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#E2E8F0] pt-4 text-xs text-[#64748B] dark:border-[#243247] dark:text-[#94A3B8]">
                {interest.focusKeywords.map((keyword, idx) => (
                  <span key={keyword} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#475569]">
                        ·
                      </span>
                    )}
                    <span>{keyword}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
