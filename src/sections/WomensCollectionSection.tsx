import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChapterDivider } from '../components/ChapterDivider';
import { StitchButton } from '../components/StitchButton';
import { StitchFrame } from '../components/StitchFrame';
import { WOMENS_COLLECTION } from '../data/catalog';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { buildModelInquiryUrl } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 04 — Modelos Femininos:
 * On desktop (>= 1024px), unfolds as a pinned horizontal editorial runway gallery driven by vertical scroll.
 * On mobile/tablet (< 1024px), adapts into an asymmetric vertical magazine spread.
 */
export const WomensCollectionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const runwayViewportRef = useRef<HTMLDivElement>(null);
  const runwayTrackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current || !runwayViewportRef.current || !runwayTrackRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const viewport = runwayViewportRef.current;
        const track = runwayTrackRef.current;
        if (!viewport || !track) return;

        const getScrollAmount = () => Math.max(0, track.scrollWidth - viewport.clientWidth + 48);

        const runway = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: viewport,
            start: 'top top+=68',
            end: () => `+=${Math.max(900, getScrollAmount() * 1.15)}`,
            scrub: 0.9,
            pin: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        // A keyboard visitor can tab into a card ahead of the current pin position.
        const alignFocusedCard = (event: FocusEvent) => {
          const link = event.target;
          const trigger = runway.scrollTrigger;
          if (!(link instanceof HTMLElement) || !link.matches(':focus-visible') || !trigger) return;
          const card = link.closest('article');
          if (!card) return;
          const box = card.getBoundingClientRect();
          const bounds = viewport.getBoundingClientRect();
          if (box.left >= bounds.left && box.right <= bounds.right && trigger.isActive) return;
          const offset = box.left - track.getBoundingClientRect().left;
          const fraction = Math.min(1, offset / Math.max(1, getScrollAmount()));
          window.scrollTo({ top: trigger.start + fraction * (trigger.end - trigger.start), behavior: 'instant' });
          ScrollTrigger.update();
          trigger.getTween()?.progress(1);
        };
        viewport.addEventListener('focusin', alignFocusedCard);
        return () => viewport.removeEventListener('focusin', alignFocusedCard);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="capitulo-04"
      ref={sectionRef}
      aria-labelledby="womens-heading"
      className="linen-grain relative bg-[#ECEAE5] text-[#0F0B09]"
    >
      <ChapterDivider chapterNumber="04" label="Modelos Femininos" surface="paper" />

      {/* Pinned Runway Viewport on Desktop / Flowing Editorial Stack on Mobile */}
      <div
        ref={runwayViewportRef}
        className="relative z-20 mx-auto max-w-[1600px] overflow-clip px-6 pt-8 pb-20 md:px-12 lg:px-16 lg:py-10"
      >
        {/* Runway Header */}
        <header className="mb-8 flex flex-col justify-between gap-4 border-b border-[#0F0B09]/15 pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-sans text-[10px] tracking-[0.28em] text-[#4E4844] uppercase">
              Coleção Feminina · Editorial
            </span>
            <h2
              id="womens-heading"
              className="mt-2 font-display text-4xl font-normal tracking-[0.06em] text-[#0F0B09] md:text-5xl"
            >
              {WOMENS_COLLECTION.title}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <p className="font-serif text-sm text-[#4E4844] md:text-base">
              {WOMENS_COLLECTION.customizationNote}
            </p>
            {/* Desktop Runway Progress Bar */}
            <div className="hidden h-[2px] w-56 bg-[#0F0B09]/15 motion-safe:lg:block" aria-hidden="true">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#0F0B09]"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </header>

        {/* Horizontal Track on Desktop (>= lg), Vertical Editorial Grid on < lg */}
        <div
          ref={runwayTrackRef}
          className="flex flex-col gap-16 motion-safe:lg:w-max motion-safe:lg:flex-row motion-safe:lg:items-center motion-safe:lg:gap-14 motion-safe:lg:pr-20"
        >
          {WOMENS_COLLECTION.models.map((model, idx) => {
            const staggeredOffset =
              idx === 1 ? 'lg:mt-8' : idx === 2 ? 'lg:-mt-6' : '';
            const revealDir = idx % 2 === 0 ? 'left' : 'right';

            return (
              <article
                key={model.id}
                className={`grid grid-cols-1 items-center gap-7 md:grid-cols-12 motion-safe:lg:w-[760px] lg:shrink-0 lg:gap-8 motion-safe:xl:w-[820px] ${staggeredOffset}`}
              >
                <div className="md:col-span-6">
                  <StitchFrame
                    image={model.image}
                    reveal={revealDir}
                    aspectClass={idx === 2 ? 'aspect-[4/6]' : 'aspect-[3/4]'}
                    cornerTag={`0${idx + 1} · Feminino`}
                    className="mx-auto max-w-sm md:max-w-none"
                  />
                </div>

                <div className="relative md:col-span-6">
                  <span
                    aria-hidden="true"
                    className="font-display text-6xl leading-none text-[#0F0B09]/[0.07] select-none md:text-7xl"
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="-mt-4 font-display text-3xl tracking-[0.08em] text-[#0F0B09] uppercase md:text-4xl">
                    {model.name}
                  </h3>

                  <div className="my-4 h-px w-16 bg-[#0F0B09]/35" aria-hidden="true" />

                  <ul className="space-y-3 font-serif text-base leading-relaxed text-[#0F0B09]/85 md:text-lg">
                    {model.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 border border-[#0F0B09]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <StitchButton
                      label={`Saber mais · ${model.name}`}
                      href={buildModelInquiryUrl(model.whatsappSubject)}
                      variant="outline-dark"
                      icon="whatsapp"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
