import React from 'react';

interface SimranLogoProps {
  compact?: boolean;
  light?: boolean;
}

export const SimranLogo: React.FC<SimranLogoProps> = ({ compact = false, light = false }) => {
  return (
    <div
      className={`inline-flex items-center select-none ${
        light ? 'bg-white/95 px-3 py-1.5 rounded-xl shadow-xs' : ''
      }`}
    >
      <img
        src="/images/simran-logo.png"
        alt="SIMRAN HOSPITAL — Care • Compassion • Commitment"
        className={`${
          compact ? 'h-10 sm:h-11' : 'h-12 sm:h-14'
        } w-auto object-contain`}
      />
    </div>
  );
};
