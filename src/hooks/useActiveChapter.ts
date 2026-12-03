import { useEffect, useState } from 'react';
import { CHAPTERS } from '../config/brand';

/**
 * Tracks which of the 8 editorial chapters is currently centered in the viewport.
 */
export function useActiveChapter(): number {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sections = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestIdx = 0;
        let bestScore = -1;

        CHAPTERS.forEach((ch, idx) => {
          const score = ratios.get(ch.id) ?? 0;
          if (score > bestScore) {
            bestScore = score;
            bestIdx = idx;
          }
        });

        if (bestScore > 0) {
          setActiveIndex(bestIdx);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return activeIndex;
}
