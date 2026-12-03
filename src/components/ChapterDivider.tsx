import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ChapterDividerProps {
  chapterNumber: string;
  label: string;
  surface?: 'light' | 'dark' | 'paper' | 'warm';
}

const SURFACE_MAP = {
  light: 'bg-[#DBD8D3] text-[#0F0B09]',
  warm: 'bg-[#E4E0D8] text-[#0F0B09]',
  paper: 'bg-[#ECEAE5] text-[#0F0B09]',
  dark: 'bg-[#14110F] text-[#ECEAE5]',
} as const;

/**
 * Horizontal editorial seam separating chapters with animated tailor's basting stitches.
 */
export const ChapterDivider: React.FC<ChapterDividerProps> = ({
  chapterNumber,
  label,
  surface = 'light',
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineLeftRef = useRef<SVGLineElement>(null);
  const lineRightRef = useRef<SVGLineElement>(null);
  const reducedMotion = useReducedMotion();

  const isDark = surface === 'dark';
  const strokeColor = isDark ? '#C4AF94' : '#0F0B09';

  useLayoutEffect(() => {
    if (reducedMotion || !wrapRef.current || !lineLeftRef.current || !lineRightRef.current) return;

    const ctx = gsap.context(() => {
      [lineLeftRef.current, lineRightRef.current].forEach((line) => {
        if (!line) return;
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power2.out',
            transformOrigin: line === lineLeftRef.current ? 'right center' : 'left center',
            scrollTrigger: {
              trigger: wrapRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`relative z-20 px-6 py-8 md:px-12 lg:px-20 ${SURFACE_MAP[surface]}`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 md:gap-6">
        <svg className="h-[2px] flex-1 overflow-visible" preserveAspectRatio="none">
          <line
            ref={lineLeftRef}
            x1="0"
            y1="1"
            x2="100%"
            y2="1"
            stroke={strokeColor}
            strokeOpacity={isDark ? '0.35' : '0.28'}
            strokeWidth="1"
            strokeDasharray="5 5"
          />
        </svg>

        <div className="flex shrink-0 items-center gap-3">
          {/* Minimalist Tailor Shears / Needle Notch */}
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 opacity-60">
            <circle cx="6.5" cy="7.5" r="2.5" stroke={strokeColor} strokeWidth="1.2" />
            <circle cx="6.5" cy="16.5" r="2.5" stroke={strokeColor} strokeWidth="1.2" />
            <path d="M8.7 8.8L20 16M8.7 15.2L20 8" stroke={strokeColor} strokeWidth="1.2" />
          </svg>
          <span
            className={`font-sans text-[10px] tracking-[0.28em] uppercase ${
              isDark ? 'text-[#C4AF94]' : 'text-[#4E4844]'
            }`}
          >
            Capítulo {chapterNumber} · {label}
          </span>
        </div>

        <svg className="h-[2px] flex-1 overflow-visible" preserveAspectRatio="none">
          <line
            ref={lineRightRef}
            x1="0"
            y1="1"
            x2="100%"
            y2="1"
            stroke={strokeColor}
            strokeOpacity={isDark ? '0.35' : '0.28'}
            strokeWidth="1"
            strokeDasharray="5 5"
          />
        </svg>
      </div>
    </div>
  );
};
