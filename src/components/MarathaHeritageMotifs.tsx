import React, { useState } from 'react';

interface RoyalMedallionPortraitProps {
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPositionClass?: string;
}

/**
 * Ornate octagonal-halo & circular metallic antique gold medallion
 * inspired by Chhatrapati Shivaji Maharaj's Rajmudra geometry.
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
      <div className="relative w-12 h-12 min-[390px]:w-14 min-[390px]:h-14 sm:w-[68px] sm:h-[68px] md:w-[78px] md:h-[78px] flex items-center justify-center">
        {/* Subtle Octagonal Rajmudra Outer Geometric Halo */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)] text-[#C59B27] drop-shadow-[0_2px_4px_rgba(74,14,14,0.22)] pointer-events-none"
        >
          <defs>
            <linearGradient id="rajmudraGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F8E29B" />
              <stop offset="35%" stopColor="#C59B27" />
              <stop offset="68%" stopColor="#8A6110" />
              <stop offset="100%" stopColor="#E9C664" />
            </linearGradient>
          </defs>
          <polygon
            points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30"
            fill="none"
            stroke="url(#rajmudraGoldRing)"
            strokeWidth="2.1"
            strokeLinejoin="round"
            opacity="0.88"
          />
          <polygon
            points="32,7 68,7 93,32 93,68 68,93 32,93 7,68 7,32"
            fill="none"
            stroke="#8C2D19"
            strokeWidth="0.9"
            opacity="0.38"
          />
          {/* Subtle Rajmudra corner pearls */}
          <circle cx="50" cy="3" r="1.8" fill="#F2D06B" />
          <circle cx="97" cy="50" r="1.8" fill="#F2D06B" />
          <circle cx="50" cy="97" r="1.8" fill="#F2D06B" />
          <circle cx="3" cy="50" r="1.8" fill="#F2D06B" />
        </svg>

        {/* Glossy Metallic Gold Circular Bezel */}
        <div className="mss-medallion-ring relative w-full h-full rounded-full p-[3px] sm:p-[3.5px] transition-transform duration-200 group-hover:scale-[1.03]">
          <div className="mss-medallion-inner relative w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#6B1612] to-[#3A0A0A] ring-1 ring-[#4A0E0E]/60">
            {!imgFailed ? (
              <img
                src={src}
                alt={alt}
                width="78"
                height="78"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`w-full h-full object-cover ${objectPositionClass} scale-[1.04]`}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[10px] font-serifDevanagari font-bold text-[#F5D576] text-center px-1 leading-tight">
                {caption}
              </div>
            )}
            {/* Subtle glossy top rim reflection */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-b from-white/22 via-transparent to-[#3A0A0A]/25 pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Respectful micro-caption visible on tablet & desktop */}
      <span className="hidden sm:block mt-1 text-[10px] md:text-[11px] font-serifDevanagari font-bold text-[#5C1A12] tracking-wide leading-none whitespace-nowrap">
        {caption}
      </span>
    </div>
  );
};

/**
 * Repeating antique gold Maratha Fort-Bastion (Kangura) geometric border pattern
 * for the navigation bar bottom and footer crown.
 */
export const KanguraBorderStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`w-full h-[6px] overflow-hidden select-none pointer-events-none ${className}`}
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='6' viewBox='0 0 24 6'%3E%3Cpath d='M0 6V4.2h4V2.2C4 1 5.2 0 7 0h2c1.8 0 3 1 3 2.2v2h4V2.2C16 1 17.2 0 19 0h2c1.8 0 3 1 3 2.2V6H0z' fill='%23d8ad3b' fill-opacity='0.82'/%3E%3C/svg%3E")`,
      backgroundRepeat: 'repeat-x',
      backgroundPosition: 'bottom left',
    }}
  />
);

/**
 * Traditional Maratha Cusped Arch (Mehraab / Jharokha) top ornament
 * for the Founder Profile card and dignified editorial panels.
 */
export const MarathaMehraabCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 26"
    fill="none"
    aria-hidden="true"
    className={`w-full h-5 sm:h-6 pointer-events-none select-none ${className}`}
    preserveAspectRatio="none"
  >
    <defs>
      <linearGradient id="mehraabGold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#C59B27" stopOpacity="0.25" />
        <stop offset="25%" stopColor="#D9A936" stopOpacity="0.85" />
        <stop offset="50%" stopColor="#F2D06B" stopOpacity="1" />
        <stop offset="75%" stopColor="#D9A936" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#C59B27" stopOpacity="0.25" />
      </linearGradient>
    </defs>
    {/* Cusped Maratha arch curve */}
    <path
      d="M8 22 H118 C132 22 140 16 150 13 C162 10 172 5 180 2 C188 5 198 10 210 13 C220 16 228 22 242 22 H352"
      stroke="url(#mehraabGold)"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M28 25 H128 C142 25 152 19 162 16 C170 13 176 10 180 7.5 C184 10 190 13 198 16 C208 19 218 25 232 25 H332"
      stroke="#8C2D19"
      strokeOpacity="0.35"
      strokeWidth="1"
    />
    {/* Central Kalash / Bhagwa diamond finial */}
    <polygon points="180,9 185,15 180,21 175,15" fill="#C85A17" stroke="#F2D06B" strokeWidth="1" />
    <circle cx="152" cy="18" r="1.7" fill="#C59B27" />
    <circle cx="208" cy="18" r="1.7" fill="#C59B27" />
  </svg>
);

/**
 * Octagonal Rajmudra-inspired subtle corner accents for Hero frame and ceremonial sections.
 */
export const RajmudraCornerAccents: React.FC = () => (
  <>
    <svg
      viewBox="0 0 42 42"
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-2 left-2 w-7 h-7 sm:w-9 sm:h-9 text-[#E8C15C]/70"
    >
      <path d="M2 24V12L12 2H24" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 22V14L14 6H22" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
      <polygon points="12,12 15,15 12,18 9,15" fill="#C85A17" stroke="#F2D06B" strokeWidth="0.8" />
    </svg>
    <svg
      viewBox="0 0 42 42"
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-2 right-2 w-7 h-7 sm:w-9 sm:h-9 text-[#E8C15C]/70 -scale-x-100"
    >
      <path d="M2 24V12L12 2H24" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 22V14L14 6H22" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
      <polygon points="12,12 15,15 12,18 9,15" fill="#C85A17" stroke="#F2D06B" strokeWidth="0.8" />
    </svg>
    <svg
      viewBox="0 0 42 42"
      aria-hidden="true"
      className="pointer-events-none select-none absolute bottom-2 left-2 w-7 h-7 sm:w-9 sm:h-9 text-[#E8C15C]/70 -scale-y-100"
    >
      <path d="M2 24V12L12 2H24" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 22V14L14 6H22" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
      <polygon points="12,12 15,15 12,18 9,15" fill="#C85A17" stroke="#F2D06B" strokeWidth="0.8" />
    </svg>
    <svg
      viewBox="0 0 42 42"
      aria-hidden="true"
      className="pointer-events-none select-none absolute bottom-2 right-2 w-7 h-7 sm:w-9 sm:h-9 text-[#E8C15C]/70 -scale-x-100 -scale-y-100"
    >
      <path d="M2 24V12L12 2H24" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 22V14L14 6H22" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
      <polygon points="12,12 15,15 12,18 9,15" fill="#C85A17" stroke="#F2D06B" strokeWidth="0.8" />
    </svg>
  </>
);

/**
 * Dignified Maratha Section Divider with subtle octagonal Rajmudra emblem & saffron accent.
 */
export const MarathaSectionDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`flex items-center gap-3 w-full ${className}`}>
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#C59B27]/60 to-[#C59B27]/85" />
    <svg viewBox="0 0 48 18" className="w-12 h-[18px] shrink-0 text-[#C59B27]">
      <polygon
        points="19,2 29,2 34,9 29,16 19,16 14,9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <polygon points="24,5 28,9 24,13 20,9" fill="#C85A17" opacity="0.88" />
      <circle cx="8" cy="9" r="1.5" fill="currentColor" opacity="0.7" />
      <circle cx="40" cy="9" r="1.5" fill="currentColor" opacity="0.7" />
    </svg>
    <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#C59B27]/60 to-[#C59B27]/85" />
  </div>
);
