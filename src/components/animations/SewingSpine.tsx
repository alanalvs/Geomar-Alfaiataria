import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface SewingSpineProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Continuous scroll-driven sewing thread running down the entire experience.
 * Measures the live document height via ResizeObserver and animates both
 * strokeDashoffset and a riding sewing needle tangent to the path.
 */
export const SewingSpine: React.FC<SewingSpineProps> = ({ containerRef }) => {
  const [docSize, setDocSize] = useState({ width: 1200, height: 6400 });
  const [isMobile, setIsMobile] = useState(false);

  const svgRef = useRef<SVGSVGElement>(null);
  const threadRef = useRef<SVGPathElement>(null);
  const stitchRef = useRef<SVGPathElement>(null);
  const needleGroupRef = useRef<SVGGElement>(null);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const updateSize = () => {
      const container = containerRef.current;
      const height = container ? Math.max(container.scrollHeight, 1200) : document.body.scrollHeight;
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setDocSize({ width, height });
    };

    updateSize();
    const ro = new ResizeObserver(() => updateSize());
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', updateSize, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, [containerRef]);

  const { pathD, knotPoints } = useMemo(() => {
    const h = docSize.height;

    if (isMobile) {
      // Clean left-edge basting stitch line on mobile so content stays unobstructed
      const x = 14;
      const knots = [0.12, 0.28, 0.44, 0.6, 0.76, 0.92].map((r) => ({
        x,
        y: Math.round(h * r),
      }));
      return {
        pathD: `M ${x} 160 L ${x} ${Math.max(300, h - 140)}`,
        knotPoints: knots,
      };
    }

    // Desktop editorial asymmetric weave running through margins & chapter seams
    const w = 1200;
    const startY = 380;
    const endY = Math.max(startY + 600, h - 220);
    const span = endY - startY;

    const p = (ratio: number) => Math.round(startY + span * ratio);

    const knots = [
      { x: 96, y: p(0.11) },
      { x: 1110, y: p(0.24) },
      { x: 76, y: p(0.41) },
      { x: 1118, y: p(0.57) },
      { x: 84, y: p(0.75) },
      { x: 600, y: endY },
    ];

    const d = [
      `M ${w * 0.5} ${startY}`,
      `C ${w * 0.5} ${p(0.05)}, 96 ${p(0.05)}, 96 ${p(0.11)}`,
      `C 96 ${p(0.18)}, 1110 ${p(0.16)}, 1110 ${p(0.24)}`,
      `C 1110 ${p(0.32)}, 76 ${p(0.33)}, 76 ${p(0.41)}`,
      `C 76 ${p(0.49)}, 1118 ${p(0.49)}, 1118 ${p(0.57)}`,
      `C 1118 ${p(0.66)}, 84 ${p(0.66)}, 84 ${p(0.75)}`,
      `C 84 ${p(0.84)}, 1090 ${p(0.86)}, 1090 ${p(0.92)}`,
      `C 1090 ${p(0.96)}, 600 ${p(0.96)}, 600 ${endY}`,
    ].join(' ');

    return { pathD: d, knotPoints: knots };
  }, [docSize.height, isMobile]);

  useLayoutEffect(() => {
    const mainPath = threadRef.current;
    const stitchPath = stitchRef.current;
    const needle = needleGroupRef.current;
    const container = containerRef.current;

    if (!mainPath || !stitchPath || !container) return;

    const totalLen = mainPath.getTotalLength();
    if (!totalLen || Number.isNaN(totalLen)) return;

    if (reducedMotion) {
      mainPath.style.strokeDasharray = `${totalLen}`;
      mainPath.style.strokeDashoffset = '0';
      stitchPath.style.opacity = '0.45';
      if (needle) needle.style.opacity = '0';
      return;
    }

    const ctx = gsap.context(() => {
      mainPath.style.strokeDasharray = `${totalLen}`;
      mainPath.style.strokeDashoffset = `${totalLen}`;

      const state = { progress: 0 };

      const updateNeedle = (prog: number) => {
        const clamped = Math.min(0.999, Math.max(0.001, prog));
        const dist = clamped * totalLen;
        mainPath.style.strokeDashoffset = `${totalLen - dist}`;

        if (needle) {
          const pt = mainPath.getPointAtLength(dist);
          const ahead = mainPath.getPointAtLength(Math.min(totalLen, dist + 6));
          const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
          needle.setAttribute('transform', `translate(${pt.x}, ${pt.y}) rotate(${angle + 90})`);
          needle.style.opacity = prog > 0.01 && prog < 0.995 ? '1' : '0';
        }
      };

      updateNeedle(0);

      gsap.to(state, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
          onUpdate: (self) => updateNeedle(self.progress),
        },
      });
    }, svgRef);

    return () => ctx.revert();
  }, [pathD, reducedMotion, containerRef]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox={`0 0 ${isMobile ? docSize.width : 1200} ${docSize.height}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute top-0 left-0 z-10 h-full w-full overflow-visible"
    >
      {/* Subtle tailor's chalk guide line */}
      <path
        d={pathD}
        fill="none"
        stroke="#C4AF94"
        strokeWidth="1"
        strokeDasharray="2 10"
        opacity="0.22"
      />

      {/* Running stitch accompaniment */}
      <path
        ref={stitchRef}
        d={pathD}
        fill="none"
        stroke="#8B735B"
        strokeWidth="1"
        strokeDasharray="6 8"
        opacity="0.35"
      />

      {/* Progressive active sewing thread */}
      <path
        ref={threadRef}
        d={pathD}
        fill="none"
        stroke="#C4AF94"
        strokeWidth={isMobile ? '1.35' : '1.65'}
        strokeLinecap="round"
        opacity="0.82"
      />

      {/* Chapter stitch knot markers */}
      {knotPoints.map((pt, idx) => (
        <g key={idx} transform={`translate(${pt.x}, ${pt.y})`} opacity="0.55">
          <circle r={isMobile ? 2.5 : 3.5} fill="#14110F" stroke="#C4AF94" strokeWidth="1.2" />
          <path d="M-5 -5L5 5M-5 5L5 -5" stroke="#C4AF94" strokeWidth="0.9" />
        </g>
      ))}

      {/* Stylized Riding Sewing Needle */}
      <g ref={needleGroupRef} style={{ opacity: 0 }}>
        <line x1="0" y1="-26" x2="0" y2="10" stroke="#ECEAE5" strokeWidth="2.1" strokeLinecap="round" />
        <line x1="0" y1="-26" x2="0" y2="10" stroke="#0F0B09" strokeWidth="0.7" strokeLinecap="round" />
        <ellipse cx="0" cy="-21" rx="1.6" ry="3.5" fill="#14110F" stroke="#C4AF94" strokeWidth="1.1" />
        <circle cx="0" cy="0" r="3" fill="#C4AF94" opacity="0.4" />
      </g>
    </svg>
  );
};
