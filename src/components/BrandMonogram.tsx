import React from 'react';

interface BrandMonogramProps {
  className?: string;
  strokeColor?: string;
  threadColor?: string;
  ariaHidden?: boolean;
}

/**
 * Vector monogram inspired by the original Geomar GM + vertical sewing needle emblem.
 */
export const BrandMonogram: React.FC<BrandMonogramProps> = ({
  className = 'w-10 h-10',
  strokeColor = 'currentColor',
  threadColor = '#C4AF94',
  ariaHidden = true,
}) => {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-hidden={ariaHidden}
      role={ariaHidden ? undefined : 'img'}
    >
      {/* Letter G */}
      <path
        d="M34.5 23.5C29.8 19.6 22.8 20.1 18.6 25.1C14.3 30.2 14.3 40.3 18.7 45.4C23.1 50.4 31.1 50.6 35.4 45.8V37.6H27.8"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      {/* Vertical Sewing Needle */}
      <line
        x1="40"
        y1="8"
        x2="40"
        y2="68"
        stroke={strokeColor}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Needle Eye */}
      <ellipse cx="40" cy="12" rx="1.6" ry="3.2" stroke={strokeColor} strokeWidth="1.3" />
      {/* Intertwined Thread */}
      <path
        d="M40 12.8C48.5 15.2 49.5 25.6 39.8 30.8C32.4 34.8 32.8 46.2 40.2 50.5C45.8 53.7 45.2 61.5 41.2 65.5"
        stroke={threadColor}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Letter M */}
      <path
        d="M46.5 51V24.5L56.5 40.8L66.5 24.5V51"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
};
