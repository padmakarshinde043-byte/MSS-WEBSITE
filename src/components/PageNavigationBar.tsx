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
      className="bg-[#FFF8F4] border-t border-[#F5CFC7] text-[#3A0E1E]"
    >
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 py-2.5 sm:py-4">
        <div className="grid grid-cols-2 gap-2 sm:gap-4 items-stretch">
          <button
            type="button"
            onMouseEnter={() => onPrefetchTab?.(prev.id)}
            onFocus={() => onPrefetchTab?.(prev.id)}
            onTouchStart={() => onPrefetchTab?.(prev.id)}
            onClick={() => handleSelect(prev.id)}
            aria-label={`मागील पान: ${prev.label}`}
            className="mss-glossy-blue hover:border-[#DB2777]/60 group min-h-[48px] sm:min-h-[56px] w-full flex items-center justify-start gap-2.5 sm:gap-3.5 px-2.5 sm:px-4 py-2 rounded-2xl text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB2777]"
          >
            <span
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl mss-icon-blue flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105"
              aria-hidden="true"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-transform duration-150 group-hover:-translate-x-0.5" />
            </span>
            <span className="min-w-0 flex-1 flex flex-col">
              <span className="text-[11.5px] sm:text-xs font-bold text-[#BE185D] leading-tight whitespace-nowrap">
                मागील पान
              </span>
              <span className="text-[14px] sm:text-[15.5px] font-extrabold text-[#3A0E1E] leading-snug truncate">
                {prev.label}
              </span>
            </span>
          </button>

          <button
            type="button"
            onMouseEnter={() => onPrefetchTab?.(next.id)}
            onFocus={() => onPrefetchTab?.(next.id)}
            onTouchStart={() => onPrefetchTab?.(next.id)}
            onClick={() => handleSelect(next.id)}
            aria-label={`पुढील पान: ${next.label}`}
            className="mss-glossy-amber hover:border-[#EA580C]/60 group min-h-[48px] sm:min-h-[56px] w-full flex items-center justify-end gap-2.5 sm:gap-3.5 px-2.5 sm:px-4 py-2 rounded-2xl text-right transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
          >
            <span className="min-w-0 flex-1 flex flex-col items-end">
              <span className="text-[11.5px] sm:text-xs font-bold text-[#C2410C] leading-tight whitespace-nowrap">
                पुढील पान
              </span>
              <span className="text-[14px] sm:text-[15.5px] font-extrabold text-[#3A0E1E] leading-snug truncate max-w-full">
                {next.label}
              </span>
            </span>
            <span
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105"
              aria-hidden="true"
            >
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};
