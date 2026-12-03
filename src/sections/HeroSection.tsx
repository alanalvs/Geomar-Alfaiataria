import { navigateToChapter } from '../utils/navigation';
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrandMonogram } from '../components/BrandMonogram';
import { StitchButton } from '../components/StitchButton';
import { HERO_CONTENT } from '../data/catalog';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { buildGeneralAppointmentUrl } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 01 — Abertura: Full-viewport cinematic hero with immediate editorial typography,
 * subtle slow image approach + scroll parallax, and initial sewing thread drop cue.
 */
export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const wordmarkTopRef = useRef<HTMLHeadingElement>(null);
  const wordmarkBottomRef = useRef<HTMLSpanElement>(null);
  const lineLeftRef = useRef<HTMLSpanElement>(null);
  const lineRightRef = useRef<HTMLSpanElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Immediate crisp entrance (no blocking splash screen)
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

      intro
        .fromTo(
          bgImgRef.current,
          { scale: 1.08, opacity: 0.78 },
          { scale: 1.0, opacity: 1, duration: 1.8, ease: 'power2.out' },
          0
        )
        .fromTo(
          wordmarkTopRef.current,
          { yPercent: 28, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.05 },
          0.12
        )
        .fromTo(
          [lineLeftRef.current, lineRightRef.current],
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: 'power2.out' },
          0.35
        )
        .fromTo(
          wordmarkBottomRef.current,
          { yPercent: 35, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9 },
          0.3
        )
        .fromTo(
          ctaWrapRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.52
        );

      // Gentle scroll parallax on hero photo
      gsap.to(bgImgRef.current, {
        yPercent: 12,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onToggle: self => sectionRef.current?.style.setProperty('--cue-play-state', self.isActive || self.progress === 0 ? 'running' : 'paused'),
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToNext = () => navigateToChapter('capitulo-02');

  return (
    <section
      id="capitulo-01"
      ref={sectionRef}
      aria-label="Capítulo 01 — Abertura Geomar Alfaiataria"
      className="linen-grain linen-grain-dark relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#14110F] text-[#ECEAE5]"
    >
      {/* Full-bleed Hero Photography */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={bgImgRef}
          src={HERO_CONTENT.image.src}
          alt={HERO_CONTENT.image.alt}
          width={HERO_CONTENT.image.width}
          height={HERO_CONTENT.image.height}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-center opacity-85"
        />
        {/* Sculpted editorial contrast veil preserving garment detail */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#14110F]/65 via-[#14110F]/38 to-[#14110F]/82"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,17,15,0.28)_0%,rgba(20,17,15,0.68)_100%)]"
        />
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="relative z-10 flex items-center justify-between px-6 pt-24 md:px-14">
        <span className="font-sans text-[10px] tracking-[0.3em] text-[#C4AF94] uppercase">
          Capítulo 01 · Catálogo Digital
        </span>
        <span className="hidden font-sans text-[10px] tracking-[0.26em] text-[#ECEAE5]/75 uppercase sm:inline">
          Alfaiataria Sob Medida
        </span>
      </div>

      {/* Center Lockup matching original Page 1 composition elevated to cinema */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-12 text-center">
        <div className="mb-5 opacity-90">
          <BrandMonogram className="h-14 w-14 md:h-16 md:w-16" strokeColor="#ECEAE5" threadColor="#C4AF94" />
        </div>

        <div className="overflow-hidden">
          <h1
            ref={wordmarkTopRef}
            className="font-display text-[clamp(3.1rem,11vw,8.6rem)] leading-[0.94] font-normal tracking-[0.14em] text-[#FFFFFF] uppercase"
          >
            {HERO_CONTENT.wordmarkTop}
          </h1>
        </div>

        <div className="mt-4 flex w-full max-w-2xl items-center justify-center gap-4 md:gap-7">
          <span
            ref={lineLeftRef}
            aria-hidden="true"
            className="h-px flex-1 origin-right bg-[#ECEAE5]/75"
          />
          <div className="overflow-hidden">
            <span
              ref={wordmarkBottomRef}
              className="block font-display text-[clamp(1.1rem,3vw,2.2rem)] tracking-[0.34em] text-[#ECEAE5] uppercase"
            >
              {HERO_CONTENT.wordmarkBottom}
            </span>
          </div>
          <span
            ref={lineRightRef}
            aria-hidden="true"
            className="h-px flex-1 origin-left bg-[#ECEAE5]/75"
          />
        </div>

        <div ref={ctaWrapRef} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <StitchButton
            label="Agendar Atendimento"
            href={buildGeneralAppointmentUrl()}
            variant="light"
            icon="whatsapp"
          />
          <StitchButton
            label="Explorar Catálogo"
            onClick={scrollToNext}
            variant="outline-light"
            external={false}
          />
        </div>
      </div>

      {/* Bottom Stitch Cue Initiating the Thread Journey */}
      <div className="relative z-10 flex flex-col items-center pb-7">
        <button
          type="button"
          onClick={scrollToNext}
          aria-label="Desça para costurar a história — Capítulo 02, Quem Somos"
          className="group flex cursor-pointer flex-col items-center gap-2 text-[#ECEAE5]/80 transition-colors hover:text-[#C4AF94]"
        >
          <span className="font-sans text-[9px] tracking-[0.32em] uppercase">
            Desça para costurar a história
          </span>
          <span className="animate-needle-cue flex flex-col items-center" aria-hidden="true">
            <span className="h-7 w-px border-r border-dashed border-[#C4AF94]" />
            <svg viewBox="0 0 16 16" fill="none" className="mt-1 h-3.5 w-3.5 text-[#C4AF94]">
              <path d="M3 6L8 11L13 6" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
};
