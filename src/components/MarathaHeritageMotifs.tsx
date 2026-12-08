import React, { useState } from 'react';

interface RoyalMedallionPortraitProps {
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPositionClass?: string;
}

/**
 * Clean, lightweight portrait medallion with a subtle warm amber/ochre ring
 * tailored for the modern light-mode white header.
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
      <div className="relative w-11 h-11 min-[390px]:w-12 min-[390px]:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full p-[2px] bg-gradient-to-br from-[#F59E0B] via-[#D97706] to-[#B45309] shadow-xs transition-transform duration-150 group-hover:scale-[1.03]">
        <div className="w-full h-full rounded-full overflow-hidden bg-[#FDFBF7] ring-2 ring-white">
          {!imgFailed ? (
            <img
              src={src}
              alt={alt}
              width="64"
              height="64"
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

      <span className="hidden sm:block mt-1 text-[10px] md:text-[11px] font-semibold text-[#475569] leading-none whitespace-nowrap">
        {caption}
      </span>
    </div>
  );
};

/**
 * Sleek minimal warm saffron/amber top accent line.
 */
export const KanguraBorderStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`w-full h-[2px] bg-gradient-to-r from-[#F59E0B]/20 via-[#D97706]/65 to-[#F59E0B]/20 ${className}`}
  />
);

/**
 * Clean minimal warm ochre hairline divider for editorial headings.
 */
export const MarathaMehraabCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`w-full h-[3px] rounded-full bg-gradient-to-r from-[#D97706] via-[#F97316] to-[#F59E0B]/30 ${className}`}
  />
);

/**
 * Lightweight no-op corner accents kept for clean export compatibility.
 */
export const RajmudraCornerAccents: React.FC = () => null;

/**
 * Clean subtle hairline divider with warm ochre center mark.
 */
export const MarathaSectionDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`flex items-center gap-3 w-full ${className}`}>
    <div className="flex-1 h-px bg-[#E7E5E4]" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#D97706] shrink-0" />
    <div className="flex-1 h-px bg-[#E7E5E4]" />
  </div>
);
