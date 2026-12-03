import { navigateToChapter } from '../utils/navigation';
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChapterDivider } from '../components/ChapterDivider';
import { StitchButton } from '../components/StitchButton';
import { BRAND } from '../config/brand';
import { BRAND_ASSETS, CONTACT_CONTENT } from '../data/catalog';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { buildGeneralAppointmentUrl } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 08 — Contato: Concluding chapter where the continuous sewing thread
 * completes its journey into the authentic brand crest and invites the visitor
 * to book a fitting with Rafaela.
 */
export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const seamFinishRef = useRef<SVGPathElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (seamFinishRef.current) {
        const len = seamFinishRef.current.getTotalLength();
        gsap.set(seamFinishRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(seamFinishRef.current, {
          strokeDashoffset: 0,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
        });
      }

      if (lockupRef.current) {
        gsap.fromTo(
          lockupRef.current,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToTop = () => {
    navigateToChapter('capitulo-01');
  };

  return (
    <section
      id="capitulo-08"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="linen-grain relative bg-[#DBD8D3] text-[#0F0B09]"
    >
      <ChapterDivider chapterNumber="08" label="Contato & Prova" surface="light" />

      <div className="relative z-20 mx-auto max-w-7xl px-6 pt-12 pb-16 md:px-12 lg:px-16 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 border-b border-[#0F0B09]/18 pb-16 lg:grid-cols-12 lg:gap-14">
          {/* Left: Closing Headline, Invitation & Direct Channels */}
          <div className="lg:col-span-7">
            <span className="font-sans text-[10px] tracking-[0.28em] text-[#4E4844] uppercase">
              Capítulo 08 · Encerramento
            </span>

            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl leading-[1.18] font-normal tracking-[0.05em] text-[#0F0B09] md:text-5xl"
            >
              {CONTACT_CONTENT.headline}
            </h2>

            <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-[#0F0B09]/85">
              {CONTACT_CONTENT.description}
            </p>

            <div className="mt-9">
              <StitchButton
                label={CONTACT_CONTENT.ctaLabel}
                href={buildGeneralAppointmentUrl()}
                variant="dark"
                icon="whatsapp"
                className="w-full sm:w-auto"
              />
            </div>

            {/* Official Contact Directory from PDF Page 8 */}
            <div className="mt-12 border-t border-[#0F0B09]/15 pt-8">
              <h3 className="font-sans text-[11px] font-medium tracking-[0.28em] text-[#4E4844] uppercase">
                {CONTACT_CONTENT.sectionLabel}
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <a
                  href={buildGeneralAppointmentUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[#0F0B09]/20 bg-[#ECEAE5]/75 p-4 transition-colors hover:border-[#0F0B09] hover:bg-[#ECEAE5]"
                >
                  <span className="block font-sans text-[10px] tracking-[0.22em] text-[#4E4844] uppercase">
                    WhatsApp · Atendimento
                  </span>
                  <span className="mt-1.5 block font-serif text-lg text-[#0F0B09] group-hover:underline">
                    {BRAND.phoneDisplay}
                  </span>
                </a>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[#0F0B09]/20 bg-[#ECEAE5]/75 p-4 transition-colors hover:border-[#0F0B09] hover:bg-[#ECEAE5]"
                >
                  <span className="block font-sans text-[10px] tracking-[0.22em] text-[#4E4844] uppercase">
                    Instagram
                  </span>
                  <span className="mt-1.5 block font-serif text-lg text-[#0F0B09] group-hover:underline">
                    {BRAND.instagramHandle}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Concluding Stitch Knot into Authentic Brand Lockup */}
          <div
            ref={lockupRef}
            className="relative flex flex-col items-center justify-center border border-[#0F0B09]/15 bg-[#ECEAE5]/70 px-8 py-14 lg:col-span-5 lg:py-20"
          >
            {/* Concluding sewing arc */}
            <svg
              aria-hidden="true"
              viewBox="0 0 260 60"
              className="mb-4 h-12 w-56 overflow-visible"
            >
              <path
                ref={seamFinishRef}
                d="M 10 10 C 70 48, 190 48, 250 10"
                fill="none"
                stroke="#0F0B09"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.55"
              />
              <circle cx="130" cy="38" r="3" fill="#0F0B09" />
            </svg>

            <img
              src={BRAND_ASSETS.logoTransparent.src}
              alt={BRAND_ASSETS.logoTransparent.alt}
              width={BRAND_ASSETS.logoTransparent.width}
              height={BRAND_ASSETS.logoTransparent.height}
              loading="lazy"
              className="h-auto w-60 object-contain md:w-72"
            />

            <p className="mt-6 text-center font-serif text-sm text-[#4E4844]">
              Elegância, conforto e caimento perfeito sob medida.
            </p>
          </div>
        </div>

        {/* Colophon Footer */}
        <footer className="flex flex-col items-center justify-between gap-4 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-sans text-[10px] tracking-[0.22em] text-[#4E4844] uppercase">
            © {new Date().getFullYear()} {BRAND.name} · Tradição Familiar Sob Medida
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="cursor-pointer border-b border-[#0F0B09]/35 pb-0.5 font-sans text-[10px] tracking-[0.24em] text-[#0F0B09] uppercase transition-opacity hover:opacity-65"
          >
            Voltar ao início ↑
          </button>
        </footer>
      </div>
    </section>
  );
};
