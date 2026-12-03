import React from 'react';

type StitchButtonVariant = 'dark' | 'light' | 'outline-dark' | 'outline-light';

interface StitchButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: StitchButtonVariant;
  className?: string;
  ariaLabel?: string;
  external?: boolean;
  icon?: 'arrow' | 'whatsapp';
}

const VARIANT_STYLES: Record<StitchButtonVariant, string> = {
  dark: 'bg-[#0F0B09] text-[#ECEAE5] border-[#0F0B09] hover:bg-[#1E1815]',
  light: 'bg-[#ECEAE5] text-[#0F0B09] border-[#ECEAE5] hover:bg-[#FFFFFF]',
  'outline-dark':
    'bg-transparent text-[#0F0B09] border-[#0F0B09]/40 hover:border-[#0F0B09] hover:bg-[#0F0B09]/[0.04]',
  'outline-light':
    'bg-transparent text-[#ECEAE5] border-[#ECEAE5]/40 hover:border-[#ECEAE5] hover:bg-[#ECEAE5]/[0.06]',
};

const STITCH_STROKE: Record<StitchButtonVariant, string> = {
  dark: '#C4AF94',
  light: '#0F0B09',
  'outline-dark': '#0F0B09',
  'outline-light': '#C4AF94',
};

/**
 * Tailored rectangular editorial button with an animated running-stitch inner seam on hover.
 */
export const StitchButton: React.FC<StitchButtonProps> = ({
  label,
  href,
  onClick,
  variant = 'dark',
  className = '',
  ariaLabel,
  external = true,
  icon = 'arrow',
}) => {
  const sharedClasses = [
    'group relative inline-flex items-center justify-center gap-3 px-6 py-3.5',
    'border text-[11px] font-sans font-medium uppercase tracking-[0.22em]',
    'transition-colors duration-300 stitch-hover-animate cursor-pointer select-none',
    VARIANT_STYLES[variant],
    className,
  ].join(' ');

  const innerContent = (
    <>
      {/* Subtle running-stitch inner border */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] h-[calc(100%-6px)] w-[calc(100%-6px)] opacity-35 transition-opacity duration-300 group-hover:opacity-90"
        preserveAspectRatio="none"
      >
        <rect
          x="0.5"
          y="0.5"
          width="99%"
          height="98%"
          fill="none"
          stroke={STITCH_STROKE[variant]}
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stitch-border-path"
        />
      </svg>

      <span className="relative z-10">{label}</span>

      {icon === 'whatsapp' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110"
        >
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
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 12"
          fill="none"
          className="relative z-10 h-3 w-5 transition-transform duration-300 group-hover:translate-x-1"
        >
          <line x1="0" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.2" />
          <path d="M17 2L22 6L17 10" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel ?? label}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel ?? label} className={sharedClasses}>
      {innerContent}
    </button>
  );
};
