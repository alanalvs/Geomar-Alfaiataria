import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChapterDivider } from '../components/ChapterDivider';
import { StitchButton } from '../components/StitchButton';
import { StitchFrame } from '../components/StitchFrame';
import { KIDS_COLLECTION } from '../data/catalog';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { buildModelInquiryUrl } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 05 — Modelo Infantil: Warm stone with muted powder-blue accent band (PDF Page 5),
 * three-frame parallax triptych celebrating comfort for weddings, baptisms and play.
 */
export const KidsCollectionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<Array<HTMLDivElement | null>>([]);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const speeds = [-18, 12, -24];
        frameRefs.current.forEach((el, idx) => {
          if (!el) return;
          gsap.to(el, {
            y: speeds[idx] ?? 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const [imgToddler, imgBlue, imgGarden] = KIDS_COLLECTION.images;

  return (
    <section
      id="capitulo-05"
      ref={sectionRef}
      aria-labelledby="kids-heading"
      className="linen-grain relative bg-[#E4E0D8] text-[#0F0B09]"
    >
      <ChapterDivider chapterNumber="05" label="Modelo Infantil" surface="warm" />

      {/* Subtle muted powder-blue architectural stripe referencing PDF Page 5 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[32%] right-0 left-0 z-0 h-44 bg-[#A8B7CF]/35 md:h-56"
      />

      <div className="relative z-20 mx-auto max-w-7xl px-6 pt-10 pb-24 md:px-12 lg:px-16 lg:pb-32">
        {/* Centered Editorial Title + Asymmetrical Sub-note */}
        <header className="mb-12 flex flex-col items-start justify-between gap-4 border-b border-[#0F0B09]/15 pb-7 md:flex-row md:items-end">
          <div>
            <span className="font-sans text-[10px] tracking-[0.28em] text-[#4E4844] uppercase">
              Coleção Infantil · Ocasiões Especiais
            </span>
            <h2
              id="kids-heading"
              className="mt-2 font-display text-4xl font-normal tracking-[0.06em] text-[#0F0B09] md:text-5xl lg:text-6xl"
            >
              {KIDS_COLLECTION.title}
            </h2>
          </div>
          <span className="font-display text-lg tracking-[0.14em] text-[#4E4844] uppercase">
            Modelagem {KIDS_COLLECTION.modelName}
          </span>
        </header>

        {/* Three-Photo Parallax Triptych */}
        <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-3 md:gap-8">
          <div ref={(el) => { frameRefs.current[0] = el; }} className="sm:pb-6">
            <StitchFrame
              image={imgToddler}
              reveal="left"
              aspectClass="aspect-[4/4]"
              cornerTag="Primeira Infância"
            />
          </div>

          <div ref={(el) => { frameRefs.current[1] = el; }}>
            <StitchFrame
              image={imgBlue}
              reveal="up"
              aspectClass="aspect-[5/6]"
              cornerTag="Manga Curta"
            />
          </div>

          <div ref={(el) => { frameRefs.current[2] = el; }} className="sm:pb-4">
            <StitchFrame
              image={imgGarden}
              reveal="right"
              aspectClass="aspect-[4/5]"
              cornerTag="Cerimônia"
            />
          </div>
        </div>

        {/* Narrative & Customization Bar */}
        <div className="mt-14 grid grid-cols-1 items-center gap-8 border-t border-[#0F0B09]/15 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl tracking-[0.08em] text-[#0F0B09] uppercase md:text-3xl">
              {KIDS_COLLECTION.modelName}
            </h3>
            <ul className="mt-4 space-y-2.5 font-serif text-lg leading-relaxed text-[#0F0B09]/85">
              {KIDS_COLLECTION.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#0F0B09]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-5 border-l border-dashed border-[#0F0B09]/25 pl-0 lg:col-span-5 lg:pl-8">
            <p className="font-serif text-base text-[#4E4844]">
              {KIDS_COLLECTION.customizationNote}
            </p>
            <StitchButton
              label="Consultar modelo Infantil"
              href={buildModelInquiryUrl(KIDS_COLLECTION.whatsappSubject)}
              variant="dark"
              icon="whatsapp"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
