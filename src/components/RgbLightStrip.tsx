import React from 'react';

interface RgbLightStripProps {
  variant?: 'section' | 'edge';
  className?: string;
}

export const RgbLightStrip: React.FC<RgbLightStripProps> = ({
  variant = 'section',
  className = '',
}) => {
  if (variant === 'edge') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none relative w-full ${className}`}
      >
        {/* Soft glowing halo behind the edge strip */}
        <div className="pointer-events-none absolute inset-x-0 -top-[2px] h-[8px] overflow-hidden opacity-75 blur-[6px]">
          <div className="rgb-strip-track h-full" />
        </div>

        {/* Crisp LED bar + traveling highlight pulse */}
        <div className="relative h-[3px] w-full overflow-hidden">
          <div className="rgb-strip-track h-full" />
          <div className="rgb-strip-runner absolute inset-y-0 left-0" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full bg-[#0B192C] py-3.5 sm:py-4 ${className}`}
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="relative flex items-center justify-center">
          {/* Ambient neon halo */}
          <div className="pointer-events-none absolute inset-x-0 h-[12px] overflow-hidden rounded-full opacity-80 blur-[8px]">
            <div className="rgb-strip-track h-full" />
          </div>

          {/* Main thin neon LED tube */}
          <div className="relative h-[3.5px] w-full overflow-hidden rounded-full shadow-[0_0_10px_rgba(0,229,255,0.25)]">
            <div className="rgb-strip-track h-full" />
            <div className="rgb-strip-runner absolute inset-y-0 left-0 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
