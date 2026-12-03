import { usePastScrollPosition } from '../hooks/usePastScrollPosition';
import { navigateToChapter } from '../utils/navigation';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { BRAND, CHAPTERS } from '../config/brand';
import { buildGeneralAppointmentUrl } from '../utils/whatsapp';
import { BrandMonogram } from './BrandMonogram';

interface EditorialHeaderProps {
  activeChapterIndex: number;
}

/**
 * Minimalist editorial navigation bar adapting ink polarity to the active chapter,
 * plus an accessible magazine-style 8-chapter index drawer.
 */
export const EditorialHeader: React.FC<EditorialHeaderProps> = ({ activeChapterIndex }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolledPastHero = usePastScrollPosition(80);
  const indexButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeChapter = CHAPTERS[activeChapterIndex] ?? CHAPTERS[0];
  const isDarkSurface = activeChapter.theme === 'dark';

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!menuOpen || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [menuOpen]);

  const closeIndex = () => {
    dialogRef.current?.close();
    setMenuOpen(false);
    indexButtonRef.current?.focus({ preventScroll: true });
  };

  const jumpTo = (id: string) => {
    dialogRef.current?.close();
    setMenuOpen(false);
    navigateToChapter(id);
  };

  const barBg = !scrolledPastHero
    ? 'bg-transparent border-transparent text-[#ECEAE5]'
    : isDarkSurface
      ? 'bg-[#14110F]/92 border-[#C4AF94]/20 text-[#ECEAE5] backdrop-blur-sm'
      : 'bg-[#ECEAE5]/92 border-[#0F0B09]/12 text-[#0F0B09] backdrop-blur-sm';

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 border-b transition-colors duration-500 ${barBg}`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-3.5 md:px-10 lg:px-14">
          {/* Left: Monogram + Active Chapter Indicator */}
          <a
            href="#capitulo-01"
            onClick={(e) => {
              e.preventDefault();
              jumpTo('capitulo-01');
            }}
            aria-label="Voltar ao início — Geomar Alfaiataria"
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            <BrandMonogram
              className="h-8 w-8"
              strokeColor="currentColor"
              threadColor={!scrolledPastHero || isDarkSurface ? '#C4AF94' : '#4E4844'}
            />
            <span className="hidden font-display text-xs tracking-[0.26em] uppercase sm:inline">
              {BRAND.name}
            </span>
          </a>

          {/* Center: Live Chapter Editorial Running Head */}
          <div className="hidden items-center gap-2.5 md:flex">
            <span className="font-sans text-[10px] tracking-[0.25em] uppercase opacity-60">
              Cap. {activeChapter.number}
            </span>
            <span className="h-px w-4 bg-current opacity-30" aria-hidden="true" />
            <span className="font-serif text-xs tracking-wide opacity-85">
              {activeChapter.title}
            </span>
          </div>

          {/* Right: Editorial Index Drawer & WhatsApp Appointment */}
          <div className="flex items-center gap-4 md:gap-6">
            <a
              href={buildGeneralAppointmentUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden border-b border-current/40 pb-0.5 font-sans text-[10px] font-medium tracking-[0.22em] uppercase transition-opacity hover:opacity-70 sm:inline-block"
            >
              Agendar Prova
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              ref={indexButtonRef}
              aria-expanded={menuOpen}
              aria-controls="editorial-index-drawer"
              aria-label={menuOpen ? 'Fechar índice de capítulos' : 'Índice de capítulos'}
              className="flex cursor-pointer items-center gap-2.5 border border-current/30 px-3.5 py-2 font-sans text-[10px] tracking-[0.24em] uppercase transition-colors hover:border-current"
            >
              <span>{menuOpen ? 'Fechar' : 'Índice'}</span>
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-px w-3.5 bg-current" />
                <span className="block h-px w-2.5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Magazine Table of Contents Overlay */}
      {menuOpen && (
        <dialog
          ref={dialogRef}
          id="editorial-index-drawer"
          onCancel={event => {
            event.preventDefault();
            closeIndex();
          }}
          aria-label="Índice do catálogo Geomar Alfaiataria"
          className="fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none flex-col justify-between overflow-y-auto overscroll-contain bg-[#14110F] px-6 py-8 text-[#ECEAE5] md:px-14 md:py-12"
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[#C4AF94]/20 pb-5">
            <div className="flex items-center gap-3">
              <BrandMonogram className="h-9 w-9" strokeColor="#ECEAE5" threadColor="#C4AF94" />
              <span className="font-display text-xs tracking-[0.3em] uppercase text-[#C4AF94]">
                Índice Editorial · 08 Capítulos
              </span>
            </div>
            <button
              type="button"
              onClick={closeIndex}
              className="cursor-pointer border border-[#C4AF94]/40 px-4 py-2 font-sans text-[10px] tracking-[0.24em] uppercase text-[#ECEAE5] transition-colors hover:border-[#C4AF94] hover:text-[#C4AF94]"
            >
              Fechar [ESC]
            </button>
          </div>

          <nav
            aria-label="Navegação por capítulos"
            className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 gap-x-12 gap-y-3 py-6 md:grid-cols-2"
          >
            {CHAPTERS.map((chapter, idx) => {
              const isCurrent = idx === activeChapterIndex;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(chapter.id);
                  }}
                  aria-current={isCurrent ? 'location' : undefined}
                  className={`group flex items-baseline justify-between gap-2 border-b border-[#ECEAE5]/12 py-3.5 transition-colors hover:border-[#C4AF94] ${
                    isCurrent ? 'text-[#C4AF94]' : 'text-[#ECEAE5]'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-sans text-[11px] tracking-[0.24em] opacity-65">
                      {chapter.number}
                    </span>
                    <span className="font-display text-lg tracking-[0.08em] uppercase transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
                      {chapter.title}
                    </span>
                  </div>
                  <span className="font-sans text-[10px] tracking-[0.2em] uppercase opacity-55 group-hover:opacity-100">
                    {chapter.shortLabel}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#C4AF94]/20 pt-5 text-xs text-[#C4AF94]">
            <span className="font-serif text-[#ECEAE5]/80">
              {BRAND.phoneDisplay} · {BRAND.instagramHandle}
            </span>
            <a
              href={buildGeneralAppointmentUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#C4AF94]/50 px-5 py-2.5 font-sans text-[10px] tracking-[0.22em] uppercase text-[#ECEAE5] transition-colors hover:bg-[#C4AF94] hover:text-[#14110F]"
            >
              Agendar Atendimento via WhatsApp
            </a>
          </div>
        </dialog>
      )}
    </>
  );
};
