import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChapterDivider } from '../components/ChapterDivider';
import { StitchButton } from '../components/StitchButton';
import { StitchFrame } from '../components/StitchFrame';
import { MENS_COLLECTION } from '../data/catalog';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { buildModelInquiryUrl } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 03 — Modelos Masculinos: Architectural slate band slicing across stone canvas,
 * alternating left/right editorial spreads for Slim and Tradicional cuts.
 */
export const MensCollectionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const seamLineRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bandRef.current) {
        gsap.fromTo(
          bandRef.current,
          { scaleX: 0.72, opacity: 0.65 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 1.1,
            ease: 'power2.out',
            transformOrigin: 'center center',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }

      if (seamLineRef.current) {
        const len = seamLineRef.current.getTotalLength();
        seamLineRef.current.style.strokeDasharray = `${len}`;
        seamLineRef.current.style.strokeDashoffset = `${len}`;
        gsap.to(seamLineRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const [slimModel, tradicionalModel] = MENS_COLLECTION.models;

  return (
    <section
      id="capitulo-03"
      ref={sectionRef}
      aria-labelledby="mens-heading"
      className="linen-grain relative bg-[#DBD8D3] text-[#0F0B09]"
    >
      <ChapterDivider chapterNumber="03" label="Modelos Masculinos" surface="light" />

      {/* Architectural Charcoal-Taupe Band echoing PDF Page 3 */}
      <div
        ref={bandRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[28%] right-0 left-0 z-0 h-[36%] bg-[#54504E]"
      />

      <div className="relative z-20 mx-auto max-w-7xl px-6 pt-10 pb-24 md:px-12 lg:px-16 lg:pb-32">
        {/* Section Editorial Header */}
        <header className="mb-14 flex flex-col justify-between gap-4 border-b border-[#0F0B09]/15 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-sans text-[10px] tracking-[0.28em] text-[#4E4844] uppercase">
              Coleção Masculina · Sob Medida
            </span>
            <h2
              id="mens-heading"
              className="mt-2 font-display text-4xl font-normal tracking-[0.06em] text-[#0F0B09] md:text-5xl lg:text-6xl"
            >
              {MENS_COLLECTION.title}
            </h2>
          </div>
          <p className="max-w-sm font-serif text-base text-[#4E4844] md:text-right">
            Cortes precisos que equilibram postura formal, respirabilidade e liberdade nos movimentos.
          </p>
        </header>

        {/* Subtle diagonal stitch path connecting Slim & Tradicional spreads */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 180"
          className="pointer-events-none mx-auto -my-4 hidden h-28 w-full max-w-4xl lg:block"
        >
          <path
            ref={seamLineRef}
            d="M 180 12 C 360 120, 640 40, 820 165"
            fill="none"
            stroke="#ECEAE5"
            strokeWidth="1.2"
            strokeDasharray="6 6"
            opacity="0.7"
          />
        </svg>

        {/* Editorial Spread 1: SLIM (Image Left, Text Right) */}
        <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <StitchFrame
              image={slimModel.image}
              reveal="left"
              aspectClass="aspect-[3/4]"
              cornerTag="Corte 01"
              className="mx-auto max-w-md lg:max-w-none"
            />
          </div>

          <div className="bg-[#ECEAE5]/92 p-7 backdrop-blur-[2px] md:p-10 lg:col-span-5 lg:col-start-8 lg:-mt-10">
            <div className="flex items-center gap-3">
              <span className="font-sans text-[10px] tracking-[0.24em] text-[#4E4844] uppercase">
                Modelagem Masculina
              </span>
              <span className="h-px flex-1 bg-[#0F0B09]/20" aria-hidden="true" />
            </div>

            <h3 className="mt-3 font-display text-3xl tracking-[0.08em] text-[#0F0B09] uppercase md:text-4xl">
              {slimModel.name}
            </h3>

            <ul className="mt-5 space-y-3 font-serif text-lg leading-relaxed text-[#0F0B09]/85">
              {slimModel.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#0F0B09]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <StitchButton
                label="Consultar modelo Slim"
                href={buildModelInquiryUrl(slimModel.whatsappSubject)}
                variant="dark"
                icon="whatsapp"
              />
            </div>
          </div>
        </article>

        {/* Editorial Spread 2: TRADICIONAL (Text Left, Image Right) */}
        <article className="mt-16 grid grid-cols-1 items-center gap-8 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 bg-[#ECEAE5]/95 p-7 md:p-10 lg:order-1 lg:col-span-5 lg:mt-10">
            <div className="flex items-center gap-3">
              <span className="font-sans text-[10px] tracking-[0.24em] text-[#4E4844] uppercase">
                Modelagem Masculina
              </span>
              <span className="h-px flex-1 bg-[#0F0B09]/20" aria-hidden="true" />
            </div>

            <h3 className="mt-3 font-display text-3xl tracking-[0.08em] text-[#0F0B09] uppercase md:text-4xl">
              {tradicionalModel.name}
            </h3>

            <ul className="mt-5 space-y-3 font-serif text-lg leading-relaxed text-[#0F0B09]/85">
              {tradicionalModel.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#0F0B09]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <StitchButton
                label="Consultar modelo Tradicional"
                href={buildModelInquiryUrl(tradicionalModel.whatsappSubject)}
                variant="dark"
                icon="whatsapp"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <StitchFrame
              image={tradicionalModel.image}
              reveal="right"
              aspectClass="aspect-[3/4]"
              cornerTag="Corte 02"
              className="mx-auto max-w-md lg:max-w-none"
            />
          </div>
        </article>

        {/* Personalization Note matching PDF Page 3 */}
        <div className="mt-16 border-y border-dashed border-[#0F0B09]/30 py-4 text-center">
          <p className="font-serif text-base text-[#0F0B09] md:text-lg">
            {MENS_COLLECTION.customizationNote}
          </p>
        </div>
      </div>
    </section>
  );
};
