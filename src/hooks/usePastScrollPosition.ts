import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function usePastScrollPosition(start: number | (() => number)): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start,
      end: 'max',
      onEnter: () => setPast(true),
      onLeaveBack: () => setPast(false),
      onRefresh: self => setPast(self.scroll() > self.start),
    });
    return () => trigger.kill();
  }, [start]);
  return past;
}
