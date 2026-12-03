import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChapterRail } from './components/ChapterRail';
import { EditorialHeader } from './components/EditorialHeader';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SewingSpine } from './components/animations/SewingSpine';
import { useActiveChapter } from './hooks/useActiveChapter';
import { ContactSection } from './sections/ContactSection';
import { CraftsmanshipSection } from './sections/CraftsmanshipSection';
import { FabricsSection } from './sections/FabricsSection';
import { HeritageSection } from './sections/HeritageSection';
import { HeroSection } from './sections/HeroSection';
import { KidsCollectionSection } from './sections/KidsCollectionSection';
import { MensCollectionSection } from './sections/MensCollectionSection';
import { WomensCollectionSection } from './sections/WomensCollectionSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const mainRef = useRef<HTMLElement>(null);
  const activeChapterIndex = useActiveChapter();

  useEffect(() => {
    let cancelled = false;
    const refreshTriggers = () => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshTriggers);
    }
    window.addEventListener('load', refreshTriggers);

    return () => {
      cancelled = true;
      window.removeEventListener('load', refreshTriggers);
    };
  }, []);

  return (
    <div className="site-shell min-h-screen bg-[#DBD8D3] text-[#0F0B09]">
      <a
        href="#capitulo-01"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#14110F] focus:px-4 focus:py-2 focus:font-sans focus:text-xs focus:tracking-[0.2em] focus:text-[#ECEAE5] focus:uppercase"
      >
        Ir para o conteúdo principal
      </a>

      <ScrollProgressBar />
      <EditorialHeader activeChapterIndex={activeChapterIndex} />
      <ChapterRail activeIndex={activeChapterIndex} />
      <FloatingWhatsApp />

      <main ref={mainRef} className="relative">
        {/* Continuous scroll-driven signature sewing thread across all 8 chapters */}
        <SewingSpine containerRef={mainRef} />

        <HeroSection />
        <HeritageSection />
        <MensCollectionSection />
        <WomensCollectionSection />
        <KidsCollectionSection />
        <FabricsSection />
        <CraftsmanshipSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
