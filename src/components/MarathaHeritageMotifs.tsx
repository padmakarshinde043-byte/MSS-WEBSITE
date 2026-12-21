import React, { useState } from 'react';

interface RoyalMedallionPortraitProps {
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPositionClass?: string;
}

/**
 * Circular portrait medallion with crisp golden frame tailored for the glassmorphism header.
 */
export const RoyalMedallionPortrait: React.FC<RoyalMedallionPortraitProps> = ({
  src,
  alt,
  title,
  caption,
  objectPositionClass = 'object-top',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="flex flex-col items-center shrink-0 select-none group"
      title={title}
    >
      <div className="relative w-12 h-[60px] min-[390px]:w-[54px] min-[390px]:h-[66px] sm:w-16 sm:h-[78px] md:w-[72px] md:h-[88px] rounded-xl p-[2px] bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#B45309] shadow-[0_6px_16px_-4px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-[1.03]">
        <div className="w-full h-full rounded-[10px] overflow-hidden bg-[#FFFBF5] ring-1 ring-white/80">
          {!imgFailed ? (
            <img
              src={src}
              alt={alt}
              width="72"
              height="88"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`w-full h-full object-cover ${objectPositionClass}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] font-serifDevanagari font-bold text-[#B45309] text-center px-1 leading-tight">
              {caption}
            </div>
          )}
        </div>
      </div>

      <span className="hidden md:block mt-1 text-[11.5px] font-bold text-[#F8FAFC] leading-none whitespace-nowrap">
        {caption}
      </span>
    </div>
  );
};

export const KanguraBorderStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`w-full h-[2.5px] bg-gradient-to-r from-[#F59E0B]/35 via-[#1D54A6] to-[#38BDF8]/40 ${className}`}
  />
);

export const MarathaMehraabCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`w-full h-[3px] rounded-full bg-gradient-to-r from-[#0B2350] via-[#1D54A6] to-[#F59E0B] ${className}`}
  />
);

export const RajmudraCornerAccents: React.FC = () => null;

export const MarathaSectionDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`flex items-center gap-3 w-full ${className}`}>
    <div className="flex-1 h-px bg-[#CFE0FA]" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#1D54A6] shrink-0" />
    <div className="flex-1 h-px bg-[#CFE0FA]" />
  </div>
);
