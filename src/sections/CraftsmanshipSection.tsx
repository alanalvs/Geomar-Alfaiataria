import React from 'react';
import { ChapterDivider } from '../components/ChapterDivider';
import { StitchButton } from '../components/StitchButton';
import { StitchFrame } from '../components/StitchFrame';
import { TailoringBlueprint } from '../components/animations/TailoringBlueprint';
import { PROCESS_CONTENT } from '../data/catalog';
import { buildGeneralAppointmentUrl } from '../utils/whatsapp';

/**
 * Chapter 07 — Processo de Confecção / Como Funciona?:
 * Combines the live scroll-driven bespoke shirt drafting & sewing SVG stage
 * with the three authentic atelier photography stages & exact commercial terms.
 */
export const CraftsmanshipSection: React.FC = () => {
  return (
    <section
      id="capitulo-07"
      aria-labelledby="process-heading"
      className="linen-grain linen-grain-dark relative bg-[#14110F] text-[#ECEAE5]"
    >
      <ChapterDivider chapterNumber="07" label="Processo de Confecção" surface="dark" />

      <div className="relative z-20 mx-auto max-w-7xl px-6 pt-10 pb-24 md:px-12 lg:px-16 lg:pb-32">
        {/* Chapter Header */}
        <header className="mb-12 flex flex-col justify-between gap-6 border-b border-[#C4AF94]/20 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-sans text-[10px] tracking-[0.28em] text-[#C4AF94] uppercase">
              {PROCESS_CONTENT.blueprintTitle}
            </span>
            <h2
              id="process-heading"
              className="mt-2 font-display text-4xl font-normal tracking-[0.06em] text-[#ECEAE5] md:text-5xl lg:text-6xl"
            >
              {PROCESS_CONTENT.title}
            </h2>
          </div>

          <p className="max-w-md font-serif text-base leading-relaxed text-[#DBD8D3]/85 md:text-lg">
            {PROCESS_CONTENT.blueprintSubtitle}
          </p>
        </header>

        {/* Centerpiece Scroll-Driven Bespoke Shirt SVG Blueprint */}
        <TailoringBlueprint />

        {/* Documentary Atelier Trio + Exact Commercial Conditions */}
        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {PROCESS_CONTENT.steps.map((step, idx) => (
            <article
              key={step.id}
              className={`flex flex-col border border-[#C4AF94]/20 bg-[#1B1714] p-4 md:p-5 ${
                idx === 1 ? 'md:-translate-y-4' : ''
              }`}
            >
              <StitchFrame
                image={step.image}
                reveal={idx === 0 ? 'left' : idx === 1 ? 'up' : 'right'}
                aspectClass="aspect-[3/4]"
                darkSurface
                cornerTag={`0${idx + 1} · ${step.label}`}
              />

              <div className="mt-6 flex flex-1 flex-col justify-between border-t border-[#C4AF94]/15 pt-5">
                <div>
                  <h3 className="font-display text-xl tracking-[0.1em] text-[#ECEAE5] uppercase">
                    {step.label}
                  </h3>
                  <p className="mt-2.5 font-serif text-base leading-relaxed text-[#DBD8D3]/90">
                    {step.detail}
                  </p>
                </div>

                <p className="mt-4 font-sans text-[10px] tracking-[0.2em] text-[#C4AF94]/75 uppercase">
                  {step.caption}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-dashed border-[#C4AF94]/25 pt-10 md:flex-row">
          <p className="font-serif text-lg text-[#DBD8D3]">
            Cada camisa é única e feita exclusivamente para as suas medidas.
          </p>
          <StitchButton
            label="Agendar horário presencial"
            href={buildGeneralAppointmentUrl()}
            variant="light"
            icon="whatsapp"
          />
        </div>
      </div>
    </section>
  );
};
