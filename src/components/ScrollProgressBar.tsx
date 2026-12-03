import React, { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Hairline top scroll progress thread driven via GPU transform scaleX.
 */
export const ScrollProgressBar: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = (trigger: ScrollTrigger) => {
      if (barRef.current) barRef.current.style.transform = `scaleX(${trigger.progress})`;
    };
    const trigger = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update });
    update(trigger);
    return () => trigger.kill();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[#C4AF94]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};
