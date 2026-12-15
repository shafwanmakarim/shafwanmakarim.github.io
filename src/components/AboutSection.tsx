import { useLanguage } from '../context/LanguageContext';

export function AboutSection() {
  const { locale, copy } = useLanguage();
  const useLatinDropCap = locale !== 'ar';

  return (
    <section
      id="tentang"
      className="border-b border-[#E2E8F0] bg-white py-16 transition-colors duration-150 dark:border-[#1E293B] dark:bg-[#0F172A] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Kolom Narasi Personal Editorial */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#B45309] dark:text-[#F59E0B]">
              {copy.about.kicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F172A] text-balance dark:text-[#F8FAFC] sm:text-4xl">
              {copy.about.heading}
            </h2>

            <div className="mt-6 max-w-2xl space-y-5 text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
              {copy.about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0 && useLatinDropCap
                      ? 'first-letter:float-start first-letter:me-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#0F172A] dark:first-letter:text-[#F8FAFC]'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Kolom Ringkasan Profil Akademik / Margin Dossier */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 dark:border-[#243247] dark:bg-[#162033] sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {copy.about.dossierTitle}
              </h3>
              <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                {copy.about.dossierSubtitle}
              </p>

              <dl className="mt-6 divide-y divide-[#E2E8F0] text-sm dark:divide-[#243247]">
                <div className="py-3.5">
                  <dt className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {copy.about.fields.fullNameLabel}
                  </dt>
                  <dd className="mt-1 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {copy.about.fields.fullNameValue}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {copy.about.fields.universityLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                    {copy.about.fields.universityValue}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {copy.about.fields.facultyProgramLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                    {copy.about.fields.facultyProgramValue}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {copy.about.fields.studyStageLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                    {copy.about.fields.studyStageValue}
                  </dd>
                </div>
              </dl>

              <blockquote className="mt-6 border-t border-b border-[#E2E8F0] py-4 font-serif text-base italic leading-relaxed text-[#0F172A] dark:border-[#243247] dark:text-[#F1F5F9] rtl:not-italic">
                {copy.about.quote}
              </blockquote>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
