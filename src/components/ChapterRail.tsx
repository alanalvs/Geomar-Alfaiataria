import React from 'react';
import { CHAPTERS } from '../config/brand';

interface ChapterRailProps {
  activeIndex: number;
}

/**
 * Discreet desktop right-edge vertical chapter indicator along a fine stitched track.
 */
export const ChapterRail: React.FC<ChapterRailProps> = ({ activeIndex }) => {
  const activeChapter = CHAPTERS[activeIndex] ?? CHAPTERS[0];
  const isDark = activeChapter.theme === 'dark';

  const scrollToChapter = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      aria-label="Progresso pelos capítulos"
      className={`fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 transition-colors duration-500 xl:flex ${
        isDark ? 'text-[#ECEAE5]' : 'text-[#0F0B09]'
      }`}
    >
      {/* Vertical stitched rail */}
      <div className="relative flex flex-col items-end gap-2.5 py-2">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-3 right-[5px] bottom-3 w-px border-r border-dashed ${
            isDark ? 'border-[#C4AF94]/35' : 'border-[#0F0B09]/25'
          }`}
        />

        {CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToChapter(chapter.id)}
              aria-label={`Ir para Capítulo ${chapter.number}: ${chapter.title}`}
              aria-current={isActive ? 'step' : undefined}
              className="group relative flex cursor-pointer items-center gap-3 py-0.5 pr-0.5 text-right"
            >
              <span
                className={`font-sans text-[9px] tracking-[0.22em] uppercase transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 opacity-95'
                    : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-75'
                }`}
              >
                {chapter.number} · {chapter.shortLabel}
              </span>

              <span
                className={`relative z-10 block transition-all duration-300 ${
                  isActive
                    ? `h-3 w-3 rotate-45 border ${
                        isDark
                          ? 'border-[#C4AF94] bg-[#C4AF94]'
                          : 'border-[#0F0B09] bg-[#0F0B09]'
                      }`
                    : `h-2 w-2 rotate-45 border ${
                        isDark
                          ? 'border-[#C4AF94]/50 bg-[#14110F] group-hover:border-[#C4AF94]'
                          : 'border-[#0F0B09]/40 bg-[#DBD8D3] group-hover:border-[#0F0B09]'
                      }`
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
};
