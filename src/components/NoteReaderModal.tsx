import { useEffect } from 'react';
import { BookOpen, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { LocalizedAcademicNote } from '../data/translations';
import { formatReadTimeLocalized } from '../utils/i18n';

interface NoteReaderModalProps {
  note: LocalizedAcademicNote | null;
  onClose: () => void;
}

export function NoteReaderModal({ note, onClose }: NoteReaderModalProps) {
  const { locale, copy } = useLanguage();
  const useLatinDropCap = locale !== 'ar';

  useEffect(() => {
    if (!note) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [note, onClose]);

  if (!note) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs dark:bg-black/75"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl dark:border-[#243247] dark:bg-[#0F172A] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-[#243247]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
              <span className="font-semibold text-[#B45309] dark:text-[#F59E0B]">
                {note.categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{note.date}</span>
              <span aria-hidden="true">·</span>
              <span>{formatReadTimeLocalized(note.readTimeMinutes, locale)}</span>
            </div>
            <h3
              id="note-modal-title"
              className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC]"
            >
              {note.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.noteModal.closeAriaLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:border-[#243247] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B] dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
          {note.content.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === 0 && useLatinDropCap
                  ? 'first-letter:float-start first-letter:me-2.5 first-letter:mt-1 first-letter:font-serif first-letter:text-4xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#0F172A] dark:first-letter:text-[#F8FAFC]'
                  : undefined
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        {note.references.length > 0 && (
          <div className="mt-8 border-t border-[#E2E8F0] pt-5 dark:border-[#243247]">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#0F172A] dark:text-[#F8FAFC]">
              <BookOpen className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
              <span>{copy.noteModal.referencesHeading}</span>
            </div>
            <ul className="mt-3 list-disc space-y-1.5 ps-5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {note.references.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4 dark:border-[#243247]">
          <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            {note.isDraftPlaceholder
              ? copy.noteModal.draftFooter
              : copy.noteModal.academicFooter}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#F8FAFC] dark:text-[#0F172A] dark:hover:bg-[#E2E8F0]"
          >
            {copy.noteModal.doneReadingCta}
          </button>
        </div>
      </div>
    </div>
  );
}
