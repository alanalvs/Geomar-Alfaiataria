import React, { useLayoutEffect, useRef } from 'react';
import type { CatalogImage } from '../data/catalog';
import { useReducedMotion } from '../hooks/useReducedMotion';

type RevealDirection = 'up' | 'left' | 'right' | 'unroll';

interface StitchFrameProps {
  image: CatalogImage;
  reveal?: RevealDirection;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  darkSurface?: boolean;
  priority?: boolean;
  caption?: string;
  cornerTag?: string;
}

const CLIP_START: Record<RevealDirection, string> = {
  up: 'inset(14% 0% 0% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  unroll: 'inset(0% 0% 100% 0%)',
};

/**
 * Editorial photograph container with tailor's corner registration notches,
 * stitched border trace and a one-shot, directional photo reveal.
 */
export const StitchFrame: React.FC<StitchFrameProps> = ({
  image,
  reveal = 'up',
  aspectClass = 'aspect-[3/4]',
  className = '',
  imgClassName = 'object-cover object-top',
  darkSurface = false,
  priority = false,
  caption,
  cornerTag,
}) => {
  const frameRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame || reducedMotion) return;
    // Intersection includes the horizontal clipping of the women's runway.
    // A one-shot reveal needs no work on subsequent scroll events.
    frame.dataset.reveal = 'waiting';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      frame.dataset.reveal = 'playing';
      observer.disconnect();
    }, { rootMargin: '0px 0px -12% 0px' });
    observer.observe(frame);
    return () => {
      observer.disconnect();
      delete frame.dataset.reveal;
    };
  }, [reducedMotion]);

  const notchColor = darkSurface ? 'border-[#C4AF94]/55' : 'border-[#0F0B09]/40';
  const frameSurface = darkSurface ? 'bg-[#1D1916]' : 'bg-[#D2CEC8]';

  return (
    <figure
      ref={frameRef}
      className={`stitch-frame group relative ${className}`}
      style={{ '--reveal-inset': CLIP_START[reveal] } as React.CSSProperties}
    >
      <div className={`relative overflow-hidden ${aspectClass} ${frameSurface}`}>
        {/* Tailor corner registration marks */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-2 left-2 origin-top-left z-20 h-3 w-3 border-t border-l ${notchColor} transition-transform duration-500 group-hover:scale-[1.33]`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-2 right-2 origin-top-right z-20 h-3 w-3 border-t border-r ${notchColor} transition-transform duration-500 group-hover:scale-[1.33]`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-2 left-2 origin-bottom-left z-20 h-3 w-3 border-b border-l ${notchColor} transition-transform duration-500 group-hover:scale-[1.33]`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-2 bottom-2 origin-bottom-right z-20 h-3 w-3 border-r border-b ${notchColor} transition-transform duration-500 group-hover:scale-[1.33]`}
        />

        {/* Running stitch hairline overlay on hover */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 z-20 h-[calc(100%-24px)] w-[calc(100%-24px)] opacity-0 transition-opacity duration-500 group-hover:opacity-65"
          preserveAspectRatio="none"
        >
          <rect
            x="0.5"
            y="0.5"
            width="99%"
            height="99%"
            fill="none"
            stroke={darkSurface ? '#C4AF94' : '#ECEAE5'}
            strokeWidth="1"
            strokeDasharray="5 5"
          />
        </svg>

        {cornerTag && (
          <span
            className={`absolute top-4 left-4 z-20 px-2.5 py-1 text-[10px] font-sans uppercase tracking-[0.22em] ${
              darkSurface ? 'bg-[#14110F]/85 text-[#C4AF94]' : 'bg-[#ECEAE5]/90 text-[#0F0B09]'
            }`}
          >
            {cornerTag}
          </span>
        )}

        <div className="photo-mask h-full w-full">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            className={`h-full w-full transition-[scale] duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
          />
        </div>
      </div>

      {caption && (
        <figcaption
          className={`mt-3 text-xs font-sans tracking-[0.14em] uppercase ${
            darkSurface ? 'text-[#C4AF94]/80' : 'text-[#4E4844]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
