import React, { useId, useState } from 'react';

interface RoyalMedallionPortraitProps {
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPositionClass?: string;
}

/**
 * Rectangular portrait frame with clean Deep Saffron & Slate-Blue trim.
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
      <div className="relative w-12 h-[58px] min-[390px]:w-[52px] min-[390px]:h-[64px] sm:w-16 sm:h-[76px] md:w-[70px] md:h-[84px] rounded-xl p-[2px] bg-gradient-to-br from-[#FDBA74] via-[#EA580C] to-[#1E40AF] shadow-xs transition-transform duration-200 group-hover:scale-[1.02]">
        <div className="w-full h-full rounded-[10px] overflow-hidden bg-white ring-1 ring-white">
          {!imgFailed ? (
            <img
              src={src}
              alt={alt}
              width="70"
              height="84"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`w-full h-full object-cover ${objectPositionClass}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] font-serifDevanagari font-bold text-[#C2410C] text-center px-1 leading-tight">
              {caption}
            </div>
          )}
        </div>
      </div>

      <span className="hidden md:block mt-1 text-[11px] font-bold text-[#1E293B] leading-none whitespace-nowrap">
        {caption}
      </span>
    </div>
  );
};

/**
 * Heritage Accent Bar + Fort Kangura Battlement Strip
 */
export const KanguraBorderStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`w-full overflow-hidden ${className}`}>
    <div className="w-full h-[3px] mss-ornate-mosaic" />
    <svg
      viewBox="0 0 1200 10"
      preserveAspectRatio="none"
      className="w-full h-[5px] sm:h-[6px] block text-[#EA580C]/45"
    >
      <defs>
        <pattern id="mss-kangura-tooth" width="24" height="10" patternUnits="userSpaceOnUse">
          <path
            d="M0 0 H24 V2 H20 L18 6 H14 L12 2 H8 L6 6 H2 L0 2 Z"
            fill="currentColor"
          />
        </pattern>
      </defs>
      <rect width="1200" height="10" fill="url(#mss-kangura-tooth)" />
    </svg>
  </div>
);

/**
 * Saffron-Blue Fort Crest Bar
 */
export const MarathaMehraabCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`w-full h-[3.5px] rounded-full mss-ornate-mosaic ${className}`}
  />
);

export const RajmudraCornerAccents: React.FC = () => null;

/**
 * Section Divider with Ancient Maratha Fort Bastion & Torana Crest
 */
export const MarathaSectionDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`flex items-center gap-2.5 w-full ${className}`}>
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#CBD5E1] to-[#FB923C]" />
    <svg
      viewBox="0 0 40 16"
      className="w-9 h-3.5 shrink-0 text-[#C2410C]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 14 H38 M5 14 V8 H8 V10 H11 V7 H14 V10 H17 V5 L20 2 L23 5 V10 H26 V7 H29 V10 H32 V8 H35 V14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 14 V10.5 Q20 8 22.5 10.5 V14"
        fill="#1E40AF"
        fillOpacity="0.18"
        stroke="#1E40AF"
        strokeWidth="1.2"
      />
    </svg>
    <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#CBD5E1] to-[#FB923C]" />
  </div>
);

/**
 * Atmospheric Sahyadri Ancient Fort Rampart Silhouette
 */
export const MarathaFortBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 640 110"
    preserveAspectRatio="xMidYMax slice"
    className={`pointer-events-none select-none ${className}`}
    fill="none"
  >
    <path
      d="M0 110 L0 86 L28 84 L32 62 L40 62 L40 68 L48 68 L48 62 L56 62 L56 68 L64 68 L64 62 L74 62 L78 82 L132 78 L138 48 L146 48 L146 54 L154 54 L154 48 L162 48 L162 54 L170 54 L170 48 L180 48 L184 74 L250 70 L262 34 L272 34 L272 42 L282 42 L282 34 L292 34 L292 42 L302 42 L302 34 L314 34 L320 68 L392 72 L398 44 L408 44 L408 50 L416 50 L416 44 L424 44 L424 50 L432 50 L432 44 L442 44 L448 76 L514 80 L520 56 L528 56 L528 62 L536 62 L536 56 L544 56 L544 62 L554 62 L558 84 L640 88 L640 110 Z"
      fill="currentColor"
    />
    <path
      d="M276 110 V76 Q288 60 300 76 V110 Z"
      fill="#FFFFFF"
      fillOpacity="0.45"
    />
  </svg>
);

/**
 * Natural Multi-Wave Fluttering Bhagwa Jaripatka Flag on Ancient Fort Bastion
 */
export const WavingBhagwaFlag: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const clipId = `bhagwa-clip-${uid}`;
  const gradId = `bhagwa-silk-${uid}`;
  const sheenId = `bhagwa-sheen-${uid}`;
  const poleId = `bhagwa-pole-${uid}`;
  const bastionId = `fort-bastion-${uid}`;

  const frameA =
    'M 22 14 C 46 11, 68 18, 96 13 C 106 11, 114 10, 120 12 L 94 27 C 104 30, 113 33, 122 31 C 102 41, 76 46, 56 43 C 42 41, 30 43, 22 42 Z';
  const frameB =
    'M 22 14 C 44 17, 70 11, 96 16 C 106 18, 115 17, 122 14 L 93 29 C 103 32, 112 30, 120 29 C 100 39, 76 41, 56 45 C 42 47, 30 42, 22 42 Z';
  const frameC =
    'M 22 14 C 48 16, 68 10, 94 12 C 105 14, 114 16, 121 15 L 95 28 C 105 29, 114 32, 121 33 C 99 43, 74 44, 54 41 C 41 39, 30 43, 22 42 Z';
  const frameD =
    'M 22 14 C 45 11, 72 17, 97 15 C 106 14, 114 11, 119 11 L 94 26 C 104 28, 113 34, 122 32 C 101 40, 77 45, 57 44 C 43 43, 30 42, 22 42 Z';

  const clothValues = `${frameA};${frameB};${frameC};${frameD};${frameA}`;

  return (
    <div
      className={`inline-flex items-center select-none pointer-events-none ${className}`}
      aria-label="फडकणारा भगवा जरीपटका ध्वज व गडकिल्ला बुरुज"
      role="img"
    >
      <svg
        viewBox="0 0 132 76"
        className="w-full h-full overflow-visible drop-shadow-[0_3px_6px_rgba(194,65,12,0.18)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradId} x1="22" y1="12" x2="122" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EA580C" />
            <stop offset="32%" stopColor="#F97316" />
            <stop offset="68%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>

          <linearGradient id={sheenId} x1="0" y1="0" x2="72" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C2D12" stopOpacity="0" />
            <stop offset="22%" stopColor="#7C2D12" stopOpacity="0.2" />
            <stop offset="46%" stopColor="#FDE68A" stopOpacity="0.32" />
            <stop offset="68%" stopColor="#9A3412" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={poleId} x1="17" y1="0" x2="22" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#78350F" />
            <stop offset="45%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>

          <linearGradient id={bastionId} x1="0" y1="52" x2="0" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#64748B" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.22" />
          </linearGradient>

          <clipPath id={clipId}>
            <path d={frameA}>
              <animate
                attributeName="d"
                values={clothValues}
                dur="4.4s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.25;0.5;0.75;1"
                keySplines="0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95"
              />
            </path>
          </clipPath>
        </defs>

        <path
          d="M4 74 L7 62 H11 V65 H15 V61 H24 V65 H28 V62 H32 L35 74 Z"
          fill={`url(#${bastionId})`}
          stroke="#475569"
          strokeOpacity="0.5"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M2 74 H37" stroke="#1E40AF" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />

        <rect x="18" y="10" width="3.2" height="53" rx="1.6" fill={`url(#${poleId})`} />
        <circle cx="19.6" cy="8.2" r="2.6" fill="#F59E0B" stroke="#78350F" strokeWidth="0.9" />
        <path d="M19.6 3.5 L21 6.2 H18.2 Z" fill="#FDE68A" stroke="#78350F" strokeWidth="0.7" />

        <ellipse cx="21" cy="15.5" rx="1.8" ry="1.1" fill="#F59E0B" />
        <ellipse cx="21" cy="41.5" rx="1.8" ry="1.1" fill="#F59E0B" />

        <path
          d={frameA}
          fill={`url(#${gradId})`}
          stroke="#FDE68A"
          strokeWidth="1.1"
          strokeLinejoin="round"
        >
          <animate
            attributeName="d"
            values={clothValues}
            dur="4.4s"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;0.25;0.5;0.75;1"
            keySplines="0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95"
          />
        </path>

        <g clipPath={`url(#${clipId})`} pointerEvents="none">
          <g className="mss-flag-sheen-anim">
            <rect x="10" y="6" width="84" height="48" fill={`url(#${sheenId})`} />
            <rect x="74" y="6" width="84" height="48" fill={`url(#${sheenId})`} />
          </g>
        </g>
      </svg>
    </div>
  );
};
