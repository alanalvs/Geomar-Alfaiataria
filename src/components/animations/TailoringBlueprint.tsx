import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const PHASES = [
  {
    step: '01',
    title: 'Medidas',
    description: 'Levantamento presencial de colarinho, ombros, tórax, cintura e comprimento.',
  },
  {
    step: '02',
    title: 'Modelagem',
    description: 'Traçado exclusivo dos moldes em papel kraft respeitando o fio do tecido.',
  },
  {
    step: '03',
    title: 'Corte',
    description: 'Recorte manual com margem de costura precisa para caimento impecável.',
  },
  {
    step: '04',
    title: 'Costura & Botões',
    description: 'Pespontos alinhados, punhos estruturados, vista frontal e caseado sob medida.',
  },
  {
    step: '05',
    title: 'Peça Final',
    description: 'Uma camisa única, pronta para vestir você com elegância e conforto.',
  },
];

/**
 * Chapter 07 signature scroll-driven SVG drafting & sewing choreography.
 * Animates measurements -> pattern blocks -> shears cutting -> needle stitching -> finished shirt.
 */
export const TailoringBlueprint: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const shearsRef = useRef<SVGGElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const [activePhase, setActivePhase] = useState(0);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const svg = svgRef.current;
    if (!stage || !svg) return;

    const measurePaths = Array.from(svg.querySelectorAll<SVGGeometryElement>('.bp-measure'));
    const measureLabels = Array.from(svg.querySelectorAll<SVGElement>('.bp-measure-label'));
    const patternPaths = Array.from(svg.querySelectorAll<SVGGeometryElement>('.bp-pattern'));
    const cutPaths = Array.from(svg.querySelectorAll<SVGGeometryElement>('.bp-cut'));
    const stitchPaths = Array.from(svg.querySelectorAll<SVGGeometryElement>('.bp-stitch'));
    const finalGroup = svg.querySelector<SVGGElement>('.bp-final-shirt');
    const buttonGroups = Array.from(svg.querySelectorAll<SVGGElement>('.bp-button'));
    const cutTrack = svg.querySelector<SVGPathElement>('#bp-cut-track');
    const stitchTrack = svg.querySelector<SVGPathElement>('#bp-stitch-track');

    const prepDraw = (els: SVGGeometryElement[]) => {
      els.forEach((el) => {
        const len = el.getTotalLength();
        el.style.strokeDasharray = `${len}`;
        el.style.strokeDashoffset = `${len}`;
      });
    };

    if (reducedMotion) {
      [...measurePaths, ...patternPaths, ...cutPaths, ...stitchPaths].forEach((el) => {
        el.style.strokeDasharray = 'none';
        el.style.strokeDashoffset = '0';
        el.style.opacity = '0.9';
      });
      measureLabels.forEach((el) => {
        el.style.opacity = '0.8';
      });
      buttonGroups.forEach((el) => {
        el.style.opacity = '1';
      });
      if (finalGroup) finalGroup.style.opacity = '1';
      setActivePhase(4);
      return;
    }

    const ctx = gsap.context(() => {
      prepDraw(measurePaths);
      prepDraw(patternPaths);
      prepDraw(stitchPaths);

      // Cut paths use dashed pattern after reveal via opacity + clip or dashoffset
      cutPaths.forEach((el) => {
        const len = el.getTotalLength();
        el.dataset.origDash = el.getAttribute('stroke-dasharray') ?? '';
        el.style.strokeDasharray = `${len}`;
        el.style.strokeDashoffset = `${len}`;
      });

      gsap.set(measureLabels, { opacity: 0, y: 6 });
      gsap.set(buttonGroups, { opacity: 0, scale: 0.4, transformOrigin: 'center center' });
      if (finalGroup) gsap.set(finalGroup, { opacity: 0 });
      if (shearsRef.current) gsap.set(shearsRef.current, { opacity: 0 });
      if (needleRef.current) gsap.set(needleRef.current, { opacity: 0 });

      const buildTimeline = (pinStage: boolean) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: pinStage ? 'top top+=72' : 'top 80%',
            end: pinStage ? '+=185%' : 'bottom 35%',
            scrub: pinStage ? 1 : 0.7,
            pin: pinStage,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(4, Math.floor(self.progress * 5));
              setActivePhase(idx);
            },
          },
        });

        // Phase 1: Measurements
        tl.to(measurePaths, { strokeDashoffset: 0, duration: 1, stagger: 0.08, ease: 'none' }, 0)
          .to(measureLabels, { opacity: 0.9, y: 0, duration: 0.6, stagger: 0.08 }, 0.3);

        // Phase 2: Pattern Drafting
        tl.to(patternPaths, { strokeDashoffset: 0, duration: 1.5, stagger: 0.1, ease: 'none' }, 0.9);

        // Phase 3: Cutting Allowance + Traveling Tailor Shears
        tl.to(
          cutPaths,
          {
            strokeDashoffset: 0,
            duration: 1.2,
            stagger: 0.08,
            ease: 'none',
            onComplete: () => {
              cutPaths.forEach((el) => {
                el.style.strokeDasharray = '6 5';
              });
            },
          },
          2.2
        );

        if (cutTrack && shearsRef.current) {
          const cutLen = cutTrack.getTotalLength();
          const shearState = { p: 0 };
          tl.to(shearsRef.current, { opacity: 1, duration: 0.12 }, 2.2)
            .to(
              shearState,
              {
                p: 1,
                duration: 1.15,
                ease: 'none',
                onUpdate: () => {
                  if (!shearsRef.current) return;
                  const pt = cutTrack.getPointAtLength(shearState.p * cutLen);
                  const pt2 = cutTrack.getPointAtLength(Math.min(cutLen, shearState.p * cutLen + 5));
                  const ang = (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI;
                  shearsRef.current.setAttribute('transform', `translate(${pt.x}, ${pt.y}) rotate(${ang})`);
                },
              },
              2.22
            )
            .to(shearsRef.current, { opacity: 0, duration: 0.15 }, 3.35);
        }

        // Phase 4: Topstitching + Needle + Cross-stitched Buttons
        tl.to(stitchPaths, { strokeDashoffset: 0, duration: 1.4, stagger: 0.08, ease: 'none' }, 3.4);

        if (stitchTrack && needleRef.current) {
          const sLen = stitchTrack.getTotalLength();
          const needleState = { p: 0 };
          tl.to(needleRef.current, { opacity: 1, duration: 0.12 }, 3.4)
            .to(
              needleState,
              {
                p: 1,
                duration: 1.35,
                ease: 'none',
                onUpdate: () => {
                  if (!needleRef.current) return;
                  const pt = stitchTrack.getPointAtLength(needleState.p * sLen);
                  const pt2 = stitchTrack.getPointAtLength(Math.min(sLen, needleState.p * sLen + 5));
                  const ang = (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI;
                  needleRef.current.setAttribute(
                    'transform',
                    `translate(${pt.x}, ${pt.y}) rotate(${ang + 65})`
                  );
                },
              },
              3.42
            )
            .to(needleRef.current, { opacity: 0, duration: 0.15 }, 4.75);
        }

        tl.to(
          buttonGroups,
          { opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(1.6)' },
          3.9
        );

        // Phase 5: Final Bespoke Shirt Emergence
        if (finalGroup) {
          tl.to(finalGroup, { opacity: 1, duration: 0.9, ease: 'power2.out' }, 4.65);
        }
        tl.to([...measurePaths, ...measureLabels], { opacity: 0.28, duration: 0.6 }, 4.75);
      };

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => buildTimeline(true));
      mm.add('(max-width: 1023px)', () => buildTimeline(false));
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={stageRef}
      className="relative grid grid-cols-1 items-center gap-8 border border-[#C4AF94]/25 bg-[#14110F] p-5 md:p-8 lg:grid-cols-12 lg:gap-10 lg:p-12"
    >
      {/* Left: Drafting Table Vector Canvas */}
      <div className="tailor-grid relative overflow-hidden border border-[#C4AF94]/20 bg-[#181412] p-3 md:p-6 lg:col-span-7">
        {/* Top corner atelier scale tags */}
        <div className="mb-3 flex items-center justify-between border-b border-[#C4AF94]/15 pb-2 font-sans text-[10px] tracking-[0.24em] text-[#C4AF94]/75 uppercase">
          <span>Prancha de Modelagem · Camisa Sob Medida</span>
          <span>Escala 1:10 · Fio Reto</span>
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 760 640"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Animação ilustrando o traçado de molde, corte e costura de uma camisa sob medida"
        >
          <defs>
            <linearGradient id="shirtSheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ECEAE5" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#C4AF94" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#ECEAE5" stopOpacity="0.11" />
            </linearGradient>
            <pattern id="subtleTwill" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#ECEAE5" strokeWidth="0.6" opacity="0.12" />
            </pattern>
          </defs>

          {/* Subtle millimeter baseline ruler */}
          <g opacity="0.3">
            <line x1="40" y1="608" x2="720" y2="608" stroke="#C4AF94" strokeWidth="1" />
            {Array.from({ length: 35 }).map((_, i) => {
              const x = 40 + i * 20;
              const tall = i % 5 === 0;
              return (
                <line
                  key={i}
                  x1={x}
                  y1={608}
                  x2={x}
                  y2={tall ? 596 : 602}
                  stroke="#C4AF94"
                  strokeWidth={tall ? 1.1 : 0.7}
                />
              );
            })}
          </g>

          {/* PHASE 5: Final Bespoke Shirt Silhouette Fill (fades in last) */}
          <g className="bp-final-shirt">
            <path
              d="M322 86 Q380 112 438 86 L516 122 L636 332 L584 366 L508 238 L508 518 Q444 552 380 552 Q316 552 252 518 L252 238 L176 366 L124 332 L244 122 Z"
              fill="url(#shirtSheen)"
            />
            <path
              d="M322 86 Q380 112 438 86 L516 122 L636 332 L584 366 L508 238 L508 518 Q444 552 380 552 Q316 552 252 518 L252 238 L176 366 L124 332 L244 122 Z"
              fill="url(#subtleTwill)"
            />
            {/* Woven GM Collar Label */}
            <rect x="358" y="108" width="44" height="22" fill="#14110F" stroke="#C4AF94" strokeWidth="1" />
            <text
              x="380"
              y="123"
              textAnchor="middle"
              fill="#ECEAE5"
              fontSize="11"
              fontFamily="Cinzel, serif"
              letterSpacing="2"
            >
              GM
            </text>
          </g>

          {/* PHASE 1: Measurement Dimension Lines */}
          <g fill="none" stroke="#C4AF94" strokeWidth="1">
            {/* Shoulder width */}
            <path className="bp-measure" d="M244 64 L516 64" />
            <path className="bp-measure" d="M244 56 L244 114 M516 56 L516 114" opacity="0.6" />
            {/* Chest width */}
            <path className="bp-measure" d="M236 254 L524 254" />
            {/* Waist taper */}
            <path className="bp-measure" d="M246 378 L514 378" />
            {/* Total garment length */}
            <path className="bp-measure" d="M686 86 L686 552" />
            <path className="bp-measure" d="M678 86 L694 86 M678 552 L694 552" />
            {/* Grainline arrow */}
            <path className="bp-measure" d="M442 296 L442 468" />
          </g>

          {/* Measurement Labels */}
          <g fill="#C4AF94" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" letterSpacing="2">
            <text className="bp-measure-label" x="380" y="54" textAnchor="middle">
              OMBRO · MEDIDA EXATA
            </text>
            <text className="bp-measure-label" x="380" y="246" textAnchor="middle">
              TÓRAX
            </text>
            <text className="bp-measure-label" x="380" y="370" textAnchor="middle">
              CINTURA / PENCES
            </text>
            <text
              className="bp-measure-label"
              x="674"
              y="320"
              textAnchor="middle"
              transform="rotate(-90 674 320)"
            >
              COMPRIMENTO SOB MEDIDA
            </text>
            <text
              className="bp-measure-label"
              x="456"
              y="386"
              textAnchor="middle"
              transform="rotate(-90 456 386)"
              fontSize="8"
            >
              FIO DO TECIDO
            </text>
          </g>

          {/* PHASE 2: Pattern Blocks (Body, Collar, Sleeves, Cuffs, Placket, Pocket) */}
          <g fill="none" stroke="#ECEAE5" strokeWidth="1.6" strokeLinejoin="round">
            {/* Main Torso Contour */}
            <path
              className="bp-pattern"
              d="M322 86 Q380 112 438 86 L516 122 C500 165 496 205 508 238 L502 380 L508 518 Q444 552 380 552 Q316 552 252 518 L258 380 L252 238 C264 205 260 165 244 122 Z"
            />
            {/* Structured Collar & Points */}
            <path
              className="bp-pattern"
              d="M322 86 L306 118 L352 154 L380 124 L408 154 L454 118 L438 86"
            />
            <path className="bp-pattern" d="M326 92 Q380 120 434 92" />
            {/* Shoulder Yoke */}
            <path className="bp-pattern" d="M244 122 L322 106 M516 122 L438 106" />
            {/* Left Sleeve & Cuff */}
            <path className="bp-pattern" d="M244 122 L124 332 L176 366 L252 238" />
            <path className="bp-pattern" d="M138 308 L190 342" />
            {/* Right Sleeve & Cuff */}
            <path className="bp-pattern" d="M516 122 L636 332 L584 366 L508 238" />
            <path className="bp-pattern" d="M622 308 L570 342" />
            {/* Front Placket (Vista) */}
            <path className="bp-pattern" d="M368 124 L368 552 M392 124 L392 552" />
            {/* Optional Tailored Pocket Outline */}
            <path className="bp-pattern" d="M418 220 H476 V282 L447 298 L418 282 Z" opacity="0.7" />
          </g>

          {/* PHASE 3: Cutting Seam Allowance Perimeter */}
          <g fill="none" stroke="#C4AF94" strokeWidth="1.2">
            <path
              id="bp-cut-track"
              className="bp-cut"
              d="M314 74 Q380 102 446 74 L528 112 L652 336 L588 380 L520 264 L520 526 Q450 564 380 564 Q310 564 240 526 L240 264 L172 380 L108 336 L232 112 Z"
            />
          </g>

          {/* PHASE 4: Precision Topstitching Seams & Placket Stitching */}
          <g fill="none" stroke="#C4AF94" strokeWidth="1.1" strokeDasharray="3.5 3.5">
            <path
              id="bp-stitch-track"
              className="bp-stitch"
              d="M326 94 L314 118 L352 146 L380 124 L408 146 L446 118 L434 94 M373 130 L373 546 M387 130 L387 546 M262 246 L266 380 L260 512 Q320 542 380 542 Q440 542 500 512 L494 380 L498 246"
            />
            <path
              className="bp-stitch"
              d="M144 316 L186 344 M616 316 L574 344 M424 226 H470 V279 L447 292 L424 279 Z"
            />
          </g>

          {/* 6 Cross-Stitched Tailored Buttons */}
          {[162, 224, 286, 348, 410, 472].map((cy, idx) => (
            <g key={idx} className="bp-button" transform={`translate(380, ${cy})`}>
              <circle r="5.5" fill="#14110F" stroke="#ECEAE5" strokeWidth="1.2" />
              <path d="M-2 -2L2 2M-2 2L2 -2" stroke="#C4AF94" strokeWidth="1.1" />
            </g>
          ))}

          {/* Animated Tailor's Shears (Phase 3) */}
          <g ref={shearsRef} style={{ opacity: 0 }}>
            <circle cx="-10" cy="-6" r="4.5" fill="#14110F" stroke="#C4AF94" strokeWidth="1.3" />
            <circle cx="-10" cy="6" r="4.5" fill="#14110F" stroke="#C4AF94" strokeWidth="1.3" />
            <path d="M-6 -4L14 4M-6 4L14 -4" stroke="#ECEAE5" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Animated Sewing Needle (Phase 4) */}
          <g ref={needleRef} style={{ opacity: 0 }}>
            <line x1="0" y1="-22" x2="0" y2="8" stroke="#ECEAE5" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="0" cy="-17" rx="1.4" ry="2.8" fill="#14110F" stroke="#C4AF94" strokeWidth="1" />
          </g>
        </svg>
      </div>

      {/* Right: Synchronized 5-Stage Bespoke Craft Narrative */}
      <div className="flex flex-col gap-4 lg:col-span-5">
        <span className="font-sans text-[10px] tracking-[0.28em] text-[#C4AF94] uppercase">
          Etapas da Confecção
        </span>
        <h3 className="font-display text-2xl leading-snug tracking-[0.06em] text-[#ECEAE5] md:text-3xl">
          CONSTRUÇÃO SOB MEDIDA
        </h3>
        <p className="font-serif text-base leading-relaxed text-[#DBD8D3]/85">
          Cada camisa nasce do zero: das suas medidas presenciais ao risco do molde, corte manual e costura detalhada.
        </p>

        <ol className="mt-2 space-y-2.5">
          {PHASES.map((phase, idx) => {
            const isCurrent = idx === activePhase;
            const isDone = idx < activePhase;
            return (
              <li
                key={phase.step}
                className={`border-l-2 py-2 pl-4 transition-all duration-300 ${
                  isCurrent
                    ? 'border-[#C4AF94] bg-[#ECEAE5]/[0.05]'
                    : isDone
                      ? 'border-[#C4AF94]/45 opacity-80'
                      : 'border-[#ECEAE5]/15 opacity-55'
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-sans text-[10px] tracking-[0.24em] text-[#C4AF94]">
                    {phase.step}
                  </span>
                  <span className="font-display text-sm tracking-[0.12em] text-[#ECEAE5] uppercase">
                    {phase.title}
                  </span>
                </div>
                <p className="mt-1 font-serif text-sm leading-relaxed text-[#DBD8D3]/80">
                  {phase.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};
