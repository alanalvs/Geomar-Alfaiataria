import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChapterDivider } from '../components/ChapterDivider';
import { BRAND_ASSETS, HERITAGE_CONTENT, HERO_CONTENT } from '../data/catalog';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 02 — Quem Somos?: Editorial story honoring Geraldo & Marli's 20+ years of legacy,
 * with directional logo/text entrance connected by an animated sewing stitch bridge.
 */
export const HeritageSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const storyWrapRef = useRef<HTMLDivElement>(null);
  const bridgePathRef = useRef<SVGPathElement>(null);
  const cuffAccentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoWrapRef.current,
        { x: -48, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
        }
      );

      gsap.fromTo(
        storyWrapRef.current,
        { x: 48, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
        }
      );

      if (bridgePathRef.current) {
        const len = bridgePathRef.current.getTotalLength();
        bridgePathRef.current.style.strokeDasharray = `${len}`;
        bridgePathRef.current.style.strokeDashoffset = `${len}`;
        gsap.to(bridgePathRef.current, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 66%', once: true },
        });
      }

      if (cuffAccentRef.current) {
        gsap.to(cuffAccentRef.current, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="capitulo-02"
      ref={sectionRef}
      aria-labelledby="heritage-heading"
      className="linen-grain relative bg-[#DBD8D3] text-[#0F0B09]"
    >
      <ChapterDivider chapterNumber="02" label="História da Marca" surface="light" />

      <div className="relative z-20 mx-auto max-w-7xl px-6 pt-12 pb-24 md:px-12 lg:px-16 lg:pt-16 lg:pb-32">
        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Authentic Extracted GM Brand Crest */}
          <div
            ref={logoWrapRef}
            className="relative flex flex-col items-center justify-center border border-[#0F0B09]/12 bg-[#ECEAE5]/55 px-8 py-14 lg:col-span-5 lg:py-20"
          >
            {/* Corner tailor marks */}
            <span aria-hidden="true" className="absolute top-3 left-3 h-3 w-3 border-t border-l border-[#0F0B09]/35" />
            <span aria-hidden="true" className="absolute right-3 bottom-3 h-3 w-3 border-r border-b border-[#0F0B09]/35" />

            <img
              src={BRAND_ASSETS.logoTransparent.src}
              alt={BRAND_ASSETS.logoTransparent.alt}
              width={BRAND_ASSETS.logoTransparent.width}
              height={BRAND_ASSETS.logoTransparent.height}
              loading="lazy"
              className="h-auto w-56 object-contain md:w-72"
            />
            <span className="mt-6 font-sans text-[10px] tracking-[0.28em] text-[#4E4844] uppercase">
              Identidade &amp; Origem Familiar
            </span>
          </div>

          {/* Animated Stitch Bridge connecting Crest to Heritage Story (Desktop) */}
          <div aria-hidden="true" className="hidden items-center justify-center lg:col-span-1 lg:flex">
            <svg viewBox="0 0 80 180" className="h-44 w-full overflow-visible">
              <path
                ref={bridgePathRef}
                d="M 4 90 C 32 42, 48 138, 76 90"
                fill="none"
                stroke="#0F0B09"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.55"
              />
              <circle cx="4" cy="90" r="3" fill="#0F0B09" />
              <circle cx="76" cy="90" r="3" fill="#0F0B09" />
            </svg>
          </div>

          {/* Right: Editorial Narrative */}
          <div ref={storyWrapRef} className="relative lg:col-span-6">
            <span className="font-sans text-[10px] tracking-[0.28em] text-[#4E4844] uppercase">
              Herança Familiar · Desde os Avós
            </span>

            <h2
              id="heritage-heading"
              className="mt-3 font-display text-4xl leading-tight font-normal tracking-[0.06em] text-[#0F0B09] md:text-5xl lg:text-[3.5rem]"
            >
              {HERITAGE_CONTENT.title}
            </h2>

            <p className="mt-6 max-w-xl font-serif text-xl leading-[1.7] text-[#0F0B09]/90 md:text-2xl">
              {HERITAGE_CONTENT.story}
            </p>

            {/* Three factual heritage pillars */}
            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#0F0B09]/18 pt-8 sm:grid-cols-3">
              {HERITAGE_CONTENT.pillars.map((pillar) => (
                <div key={pillar.label} className="border-l border-[#0F0B09]/20 pl-4">
                  <dt className="font-sans text-[10px] tracking-[0.24em] text-[#4E4844] uppercase">
                    {pillar.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-base tracking-[0.04em] text-[#0F0B09]">
                    {pillar.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Subtle floating tailoring cuff detail from Page 1 */}
            <div
              ref={cuffAccentRef}
              className="mt-10 hidden items-center gap-5 border-t border-dashed border-[#0F0B09]/20 pt-6 md:flex"
            >
              <img
                src={HERO_CONTENT.detailImage.src}
                alt={HERO_CONTENT.detailImage.alt}
                width={HERO_CONTENT.detailImage.width}
                height={HERO_CONTENT.detailImage.height}
                loading="lazy"
                className="h-24 w-20 border border-[#0F0B09]/15 object-cover"
              />
              <div>
                <p className="font-display text-xs tracking-[0.18em] text-[#0F0B09] uppercase">
                  Tradição em cada ponto
                </p>
                <p className="mt-1 max-w-sm font-serif text-sm text-[#4E4844]">
                  Do traço herdado de Geraldo e Marli ao acabamento contemporâneo pensado exclusivamente para o seu corpo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
