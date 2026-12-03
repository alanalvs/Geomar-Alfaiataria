import React, { useEffect, useState } from 'react';
import { BRAND } from '../config/brand';
import { buildGeneralAppointmentUrl } from '../utils/whatsapp';

/**
 * Discreet tailored WhatsApp floating button, prioritized for mobile access
 * while preserving the editorial aesthetic on desktop.
 */
export const FloatingWhatsApp: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.45);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href={buildGeneralAppointmentUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Agendar atendimento via WhatsApp com ${BRAND.contactPerson}`}
      className={`group fixed right-4 bottom-5 z-40 flex items-center gap-3 border border-[#C4AF94]/50 bg-[#14110F] px-3.5 py-3 text-[#ECEAE5] shadow-[0_8px_24px_rgba(15,11,9,0.22)] transition-all duration-400 hover:border-[#C4AF94] hover:bg-[#1E1916] md:right-7 md:bottom-7 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      {/* Inner stitched hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] border border-dashed border-[#C4AF94]/35 transition-colors group-hover:border-[#C4AF94]/70"
      />

      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="relative z-10 h-5 w-5 text-[#C4AF94]">
        <path
          d="M12 3a9 9 0 0 0-7.79 13.5L3 21l4.65-1.18A9 9 0 1 0 12 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9.4 8.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.3 0 .5-.2.7l-.4.5c.5.9 1.2 1.6 2.1 2.1l.5-.4c.2-.2.4-.3.7-.2l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.5.5-2.6 0-1.6-.7-3.4-2.5-4.1-4.1-.5-1.1-.3-2.1 0-2.6Z"
          fill="currentColor"
        />
      </svg>

      <span className="relative z-10 font-sans text-[10px] font-medium tracking-[0.2em] uppercase md:hidden">
        WhatsApp
      </span>
      <span className="relative z-10 hidden font-sans text-[10px] font-medium tracking-[0.2em] uppercase md:inline">
        Agendar · {BRAND.contactPerson}
      </span>
    </a>
  );
};
