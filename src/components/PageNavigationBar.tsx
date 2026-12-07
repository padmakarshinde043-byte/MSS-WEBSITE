import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getAdjacentPages } from '../utils/pageNavigation';

interface PageNavigationBarProps {
  currentTab: string;
  onNavigate: (tabId: string) => void;
  onPrefetchTab?: (tabId: string) => void;
}

export const PageNavigationBar: React.FC<PageNavigationBarProps> = ({
  currentTab,
  onNavigate,
  onPrefetchTab,
}) => {
  const { prev, next } = getAdjacentPages(currentTab);

  const handleSelect = (tabId: string) => {
    onNavigate(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="मागील व पुढील पान नेव्हिगेशन"
      className="mss-theme-ribbon border-t border-[#DFC8A2] text-[#4A0E0E]"
    >
      <div className="max-w-[1240px] mx-auto px-3 sm:px-6 py-2.5 sm:py-3">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 items-stretch">
          {/* Previous Page Link */}
          <button
            type="button"
            onMouseEnter={() => onPrefetchTab?.(prev.id)}
            onFocus={() => onPrefetchTab?.(prev.id)}
            onTouchStart={() => onPrefetchTab?.(prev.id)}
            onClick={() => handleSelect(prev.id)}
            aria-label={`मागील पान: ${prev.label}`}
            className="mss-heritage-card group min-h-[52px] w-full flex items-center justify-start gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-xl text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
          >
            <span
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#F5ECDC] border border-[#C59B27]/40 group-hover:bg-[#4A0E0E] flex items-center justify-center shrink-0 transition-colors duration-150"
              aria-hidden="true"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-[#4A0E0E] group-hover:text-[#F8E29B] transition-transform duration-150 group-hover:-translate-x-0.5" />
            </span>
            <span className="min-w-0 flex-1 flex flex-col">
              <span className="text-[11px] sm:text-xs font-bold text-[#8C2D19] leading-tight whitespace-nowrap">
                मागील पान
              </span>
              <span className="text-xs sm:text-sm md:text-[15px] font-extrabold text-[#4A0E0E] leading-snug truncate mt-0.5">
                {prev.label}
              </span>
            </span>
          </button>

          {/* Next Page Link */}
          <button
            type="button"
            onMouseEnter={() => onPrefetchTab?.(next.id)}
            onFocus={() => onPrefetchTab?.(next.id)}
            onTouchStart={() => onPrefetchTab?.(next.id)}
            onClick={() => handleSelect(next.id)}
            aria-label={`पुढील पान: ${next.label}`}
            className="mss-heritage-card group min-h-[52px] w-full flex items-center justify-end gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-xl text-right transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
          >
            <span className="min-w-0 flex-1 flex flex-col items-end">
              <span className="text-[11px] sm:text-xs font-bold text-[#8C2D19] leading-tight whitespace-nowrap">
                पुढील पान
              </span>
              <span className="text-xs sm:text-sm md:text-[15px] font-extrabold text-[#4A0E0E] leading-snug truncate max-w-full mt-0.5">
                {next.label}
              </span>
            </span>
            <span
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-[#C86419] to-[#8C2D19] group-hover:from-[#4A0E0E] group-hover:to-[#6B1612] border border-[#C59B27]/50 flex items-center justify-center shrink-0 transition-colors duration-150 shadow-2xs"
              aria-hidden="true"
            >
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFF5D4] transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};
