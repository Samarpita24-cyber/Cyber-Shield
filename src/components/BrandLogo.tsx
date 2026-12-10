import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = false,
}) => {
  const iconDimensions = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const titleClasses =
    size === 'sm'
      ? 'text-sm tracking-[0.14em]'
      : size === 'lg'
        ? 'text-xl tracking-[0.16em]'
        : 'text-base tracking-[0.14em]';

  return (
    <div className="flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        {/* Outer angular shield frame in solid crimson */}
        <path
          d="M18 3L5 8.2V17.4C5 25.1 10.6 31.4 18 33.5C25.4 31.4 31 25.1 31 17.4V8.2L18 3Z"
          stroke="#8D2028"
          strokeWidth="2.5"
          strokeLinejoin="miter"
        />
        {/* Inner structural geometric core inspired by sharp cyber emblems */}
        <path
          d="M18 9.2L10.5 12.2V17.5C10.5 22.1 13.7 26.1 18 27.6C22.3 26.1 25.5 22.1 25.5 17.5V12.2L18 9.2Z"
          fill="#8D2028"
        />
        <path
          d="M18 13.5V22.5M14.5 16.5L18 13.5L21.5 16.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
      <div className="min-w-0">
        <span
          className={`block font-bold text-white whitespace-nowrap leading-none ${titleClasses}`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          CYBER SHIELD
        </span>
        {showTagline && (
          <span className="mt-1 block text-xs text-[#A1A1AA] leading-snug">
            A Smart Platform for Reporting, Tracking &amp; Preventing Cybercrime.
          </span>
        )}
      </div>
    </div>
  );
};
