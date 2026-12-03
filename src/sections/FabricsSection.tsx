import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChapterDivider } from '../components/ChapterDivider';
import { StitchButton } from '../components/StitchButton';
import { FABRICS_CONTENT } from '../data/catalog';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { buildFabricInquiryUrl } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 06 — Matérias-Primas Geomar:
 * Sticky left occasion guide paired with unrolling horizontal textile bolts on the right.
 */
export const FabricsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const swatchRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [selectedOccasion, setSelectedOccasion] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      swatchRefs.current.forEach((swatch, idx) => {
        if (!swatch) return;
        const mask = swatch.querySelector<HTMLElement>('.fabric-unroll');
        const img = swatch.querySelector<HTMLImageElement>('.fabric-macro-img');
        if (!mask || !img) return;

        // Horizontal fabric bolt unrolling reveal
        gsap.fromTo(
          mask,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: swatch,
              start: 'top 84%',
              once: true,
            },
          }
        );

        // Gentle macro depth zoom as visitor scrolls past the cloth
        gsap.fromTo(
          img,
          { scale: 1.14, xPercent: idx % 2 === 0 ? -3 : 3 },
          {
            scale: 1,
            xPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: swatch,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="capitulo-06"
      ref={sectionRef}
      aria-labelledby="fabrics-heading"
      className="linen-grain relative bg-[#DBD8D3] text-[#0F0B09]"
    >
      <ChapterDivider chapterNumber="06" label="Matérias-Primas" surface="light" />

      <div className="relative z-20 mx-auto max-w-7xl px-6 pt-10 pb-24 md:px-12 lg:px-16 lg:pb-32">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Sticky Editorial Guide (works cleanly with overflow-x: clip) */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <span className="font-sans text-[10px] tracking-[0.28em] text-[#4E4844] uppercase">
              Curadoria Têxtil
            </span>
            <h2
              id="fabrics-heading"
              className="mt-2 font-display text-4xl leading-tight font-normal tracking-[0.06em] text-[#0F0B09] md:text-5xl"
            >
              {FABRICS_CONTENT.title}
            </h2>

            <p className="mt-4 font-display text-sm tracking-[0.16em] text-[#4E4844] uppercase">
              {FABRICS_CONTENT.subtitle}
            </p>

            {/* Interactive Occasion Filter List (highlights matching textile bolts) */}
            <div className="mt-8 space-y-3" role="group" aria-label="Filtrar tecidos por ocasião de uso">
              {FABRICS_CONTENT.occasions.map((occ) => {
                const isActive = selectedOccasion === occ.id;
                return (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => setSelectedOccasion(isActive ? null : occ.id)}
                    aria-pressed={isActive}
                    className={`w-full cursor-pointer border-l-2 p-4 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-[#0F0B09] bg-[#ECEAE5]'
                        : 'border-[#0F0B09]/25 bg-[#ECEAE5]/45 hover:border-[#0F0B09]/70 hover:bg-[#ECEAE5]/80'
                    }`}
                  >
                    <p className="font-display text-sm tracking-[0.08em] text-[#0F0B09] uppercase">
                      {occ.title}
                    </p>
                    <p className="mt-1 font-serif text-base text-[#4E4844]">{occ.description}</p>
                  </button>
                );
              })}
            </div>

            {selectedOccasion && (
              <button
                type="button"
                onClick={() => setSelectedOccasion(null)}
                className="mt-3 cursor-pointer font-sans text-[10px] tracking-[0.22em] text-[#4E4844] underline underline-offset-4 uppercase hover:text-[#0F0B09]"
              >
                Mostrar todos os tecidos
              </button>
            )}

            <div className="mt-8">
              <StitchButton
                label="Escolher tecido com Rafaela"
                href={buildFabricInquiryUrl()}
                variant="dark"
                icon="whatsapp"
              />
            </div>
          </div>

          {/* Right Column: Unrolling Authentic Textile Swatches */}
          <div className="space-y-6 lg:col-span-7">
            {FABRICS_CONTENT.swatches.map((swatch, idx) => {
              const highlighted =
                !selectedOccasion || swatch.occasionIds.includes(selectedOccasion);

              return (
                <article
                  key={swatch.id}
                  ref={(el: HTMLDivElement | null) => { swatchRefs.current[idx] = el; }}
                  className={`group relative border border-[#0F0B09]/15 bg-[#ECEAE5] p-3 transition-opacity duration-400 md:p-4 ${
                    highlighted ? 'opacity-100' : 'opacity-35'
                  }`}
                >
                  <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                    {/* Swatch macro crop sized respectfully to preserve crisp texture */}
                    <div className="fabric-unroll relative h-44 overflow-hidden bg-[#D4D0C9] sm:col-span-7 sm:h-48">
                      <img
                        src={swatch.image.src}
                        alt={swatch.image.alt}
                        width={swatch.image.width}
                        height={swatch.image.height}
                        loading="lazy"
                        className="fabric-macro-img h-full w-full object-cover object-center"
                      />
                      {/* Subtle woven grain sheen */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 border border-dashed border-[#ECEAE5]/45"
                      />
                    </div>

                    <div className="flex flex-col justify-between gap-4 px-2 py-2 sm:col-span-5">
                      <div>
                        <span className="font-sans text-[10px] tracking-[0.26em] text-[#4E4844] uppercase">
                          Amostra 0{idx + 1}
                        </span>
                        <h3 className="mt-1 font-display text-2xl tracking-[0.1em] text-[#0F0B09] uppercase">
                          {swatch.name}
                        </h3>
                      </div>

                      <a
                        href={buildFabricInquiryUrl(swatch.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 self-start border-b border-[#0F0B09]/35 pb-1 font-sans text-[10px] tracking-[0.22em] text-[#0F0B09] uppercase transition-colors hover:border-[#0F0B09]"
                      >
                        <span>Consultar em {swatch.name}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
