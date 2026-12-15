import { useState } from 'react';
import { ArrowRight, BookOpen, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { NoteCategoryKey } from '../data/translations';
import { formatNoteCountLocalized, formatReadTimeLocalized } from '../utils/i18n';
import { filterNotesByCategoryKey } from '../utils/portfolio';
import { NoteReaderModal } from './NoteReaderModal';

export function NotesAndActivitiesSection() {
  const [activeCategoryKey, setActiveCategoryKey] = useState<NoteCategoryKey>('all');
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const { locale, copy } = useLanguage();

  const visibleNotes = filterNotesByCategoryKey(
    copy.notesSection.notes,
    activeCategoryKey
  );
  const selectedNote =
    copy.notesSection.notes.find((item) => item.id === selectedNoteId) ?? null;

  return (
    <section
      id="catatan-hukum"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 transition-colors duration-150 dark:border-[#1E293B] dark:bg-[#0B1120] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#B45309] dark:text-[#F59E0B]">
              {copy.notesSection.kicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F172A] text-balance dark:text-[#F8FAFC] sm:text-4xl">
              {copy.notesSection.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {copy.notesSection.description}
            </p>
          </div>

          {/* Kontrol Filter Kategori Catatan Hukum */}
          <div
            role="group"
            aria-label={copy.notesSection.filterGroupAriaLabel}
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-1.5 dark:border-[#243247] dark:bg-[#111827]"
          >
            {copy.notesSection.categories.map((category) => {
              const isActive = activeCategoryKey === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setActiveCategoryKey(category.key)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#0F172A] text-white dark:bg-[#F8FAFC] dark:text-[#0F172A]'
                      : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-white'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sub-Kolom 1: Aktivitas & Organisasi */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1E293B]">
              <Users className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {copy.notesSection.activitiesHeading}
              </h3>
            </div>

            <div className="space-y-4">
              {copy.notesSection.activities.map((activity) => (
                <article
                  key={activity.id}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-[#243247] dark:bg-[#131C31] sm:p-6"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    <span>{activity.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activity.institution}</span>
                  </div>

                  <h4 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC]">
                    {activity.organization}
                  </h4>

                  <p className="mt-1 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                    {activity.role}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {activity.summary}
                  </p>

                  <p className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs text-[#64748B] dark:border-[#243247] dark:text-[#94A3B8]">
                    {activity.statusLabel}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Sub-Kolom 2: Catatan Hukum & Ulasan Buku */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0] pb-3 dark:border-[#1E293B]">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {copy.notesSection.notesHeading}
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                {formatNoteCountLocalized(visibleNotes.length, locale)}
              </span>
            </div>

            {visibleNotes.length === 0 ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center dark:border-[#243247] dark:bg-[#131C31]">
                <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
                  {copy.notesSection.emptyState}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {visibleNotes.map((note) => (
                  <article
                    key={note.id}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-colors duration-150 hover:border-[#CBD5E1] dark:border-[#243247] dark:bg-[#131C31] dark:hover:border-[#334155] sm:p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <span className="font-semibold text-[#B45309] dark:text-[#F59E0B]">
                        {note.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{note.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatReadTimeLocalized(note.readTimeMinutes, locale)}</span>
                    </div>

                    <h4 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC]">
                      {note.title}
                    </h4>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {note.excerpt}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5 dark:border-[#243247]">
                      <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {copy.notesSection.draftLabel}
                      </span>

                      <button
                        type="button"
                        onClick={() => setSelectedNoteId(note.id)}
                        aria-label={`${copy.notesSection.readNoteAriaPrefix}: ${note.title}`}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] dark:text-[#F8FAFC] dark:hover:bg-[#1E293B]"
                      >
                        <span>{copy.notesSection.readNoteCta}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <NoteReaderModal
        note={selectedNote}
        onClose={() => setSelectedNoteId(null)}
      />
    </section>
  );
}
