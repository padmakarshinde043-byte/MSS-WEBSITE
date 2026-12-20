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
      <div className="relative w-12 h-[60px] min-[390px]:w-[54px] min-[390px]:h-[66px] sm:w-16 sm:h-[78px] md:w-[72px] md:h-[88px] rounded-xl p-[2px] bg-gradient-to-br from-[#FCD34D] via-[#D97706] to-[#B45309] shadow-[0_4px_12px_-3px_rgba(180,83,9,0.34)] transition-transform duration-200 group-hover:scale-[1.03]">
        <div className="w-full h-full rounded-[10px] overflow-hidden bg-[#FFFBF5] ring-1 ring-white">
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

      <span className="hidden md:block mt-1 text-[11px] font-bold text-[#0F172A] leading-none whitespace-nowrap">
        {caption}
      </span>
    </div>
  );
};

export const KanguraBorderStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`w-full h-[2px] bg-gradient-to-r from-[#EA580C]/20 via-[#EA580C] to-[#0F172A]/30 ${className}`}
  />
);

export const MarathaMehraabCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`w-full h-[3px] rounded-full bg-gradient-to-r from-[#EA580C] via-[#C2410C] to-[#0F172A]/20 ${className}`}
  />
);

export const RajmudraCornerAccents: React.FC = () => null;

export const MarathaSectionDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`flex items-center gap-3 w-full ${className}`}>
    <div className="flex-1 h-px bg-[#E7DFD4]" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#EA580C] shrink-0" />
    <div className="flex-1 h-px bg-[#E7DFD4]" />
  </div>
);
