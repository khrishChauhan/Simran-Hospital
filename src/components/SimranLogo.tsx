import React from 'react';

interface SimranLogoProps {
  compact?: boolean;
  light?: boolean;
}

export const SimranLogo: React.FC<SimranLogoProps> = ({ compact = false, light = false }) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 38 : 46}
        height={compact ? 38 : 46}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill={light ? '#ffffff' : '#00aecd'}
        />
        <path
          d="M20 11H28V20H37V28H28V37H20V28H11V20H20V11Z"
          fill={light ? '#00aecd' : '#ffffff'}
          fillOpacity="0.22"
        />
        <path
          d="M19.5 11.5C19.5 10.6716 20.1716 10 21 10H27C27.8284 10 28.5 10.6716 28.5 11.5V19.5H36.5C37.3284 19.5 38 20.1716 38 21V27C38 27.8284 37.3284 28.5 36.5 28.5H28.5V36.5C28.5 37.3284 27.8284 38 27 38H21C20.1716 38 19.5 37.3284 19.5 36.5V28.5H11.5C10.6716 28.5 10 27.8284 10 27V21C10 20.1716 10.6716 19.5 11.5 19.5H19.5V11.5Z"
          stroke={light ? '#00aecd' : '#ffffff'}
          strokeWidth="2"
        />
        <path
          d="M9 24.5H16.5L19.5 18L23 30L26.5 21L29 24.5H39"
          stroke={light ? '#e53d34' : '#f1624b'}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-bold tracking-tight ${compact ? 'text-lg' : 'text-xl sm:text-2xl'} ${
            light ? 'text-white' : 'text-[#373435]'
          }`}
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          Simran <span className={light ? 'text-white/90' : 'text-[#00aecd]'}>Hospital</span>
        </span>
        {!compact && (
          <span
            className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] ${
              light ? 'text-white/85' : 'text-[#666666]'
            }`}
          >
            Caring for What Matters the Most
          </span>
        )}
      </div>
    </div>
  );
};
