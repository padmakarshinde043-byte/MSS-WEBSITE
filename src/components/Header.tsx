import React, { useRef, useEffect } from 'react';
import { ORG_DETAILS } from '../data/mahasanghData';
import { HeaderPushBellButton } from './PushNotificationPrompt';
import { resolveTabFromLocation } from '../utils/routes';
import { MAIN_NAV_PAGES } from '../utils/pageNavigation';
import { resolvePublicUrl } from '../utils/publicUrl';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onPrefetchTab?: (tabId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab, onPrefetchTab }) => {
  const scrollNavRef = useRef<HTMLDivElement | null>(null);
  const logoTapCountRef = useRef<number>(0);
  const logoTapTimerRef = useRef<number | null>(null);

  const navItems = MAIN_NAV_PAGES;

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    return () => {
      if (logoTapTimerRef.current !== null) {
        window.clearTimeout(logoTapTimerRef.current);
      }
    };
  }, []);

  // Secret 5-tap gesture on the Mahasangh emblem logo opens Admin Login in the same browser/TWA app
  const handleLogoClick = () => {
    if (logoTapTimerRef.current !== null) {
      window.clearTimeout(logoTapTimerRef.current);
    }

    const nextCount = logoTapCountRef.current + 1;
    logoTapCountRef.current = nextCount;

    if (nextCount === 3) {
      onPrefetchTab?.('admin');
    }

    if (nextCount >= 5) {
      logoTapCountRef.current = 0;
      logoTapTimerRef.current = null;
      setCurrentTab('admin');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    logoTapTimerRef.current = window.setTimeout(() => {
      logoTapCountRef.current = 0;
      logoTapTimerRef.current = null;
    }, 2500);

    if (nextCount === 1 && currentTab !== 'home') {
      handleNavClick('home');
    }
  };

  // Keep active mobile item in view when tab changes
  useEffect(() => {
    if (scrollNavRef.current) {
      const activeEl = scrollNavRef.current.querySelector<HTMLButtonElement>('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentTab]);

  return (
    <header className="sticky top-0 z-50 bg-white/98 backdrop-blur-md border-b border-teal-200/80 shadow-sm">
      {/* Signature Watercolor Top Accent Line (Teal -> Gold -> Saffron) */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#1B7A74] via-[#F7C948] to-[#EE7C15]" />

      {/* 1. Main Header Strip (सब मेनूच्या वरील मुख्य पट्टी) */}
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-4 bg-gradient-to-r from-[#ECF8F4] via-[#FFFDF6] to-[#FFF4D8]">
        {/* Left: Official Organization Emblem Logo (Unclipped Rounded Square) */}
        <button
          type="button"
          onClick={handleLogoClick}
          className="flex items-center group focus:outline-none shrink-0 touch-manipulation select-none cursor-pointer"
          aria-label="मराठा सेवा संघ महाराष्ट्र राज्य मुख्यपृष्ठ"
        >
          <div className="relative">
            <img
              src={resolvePublicUrl('/mss-logo.svg')}
              alt="मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत मानचिन्ह"
              width="80"
              height="80"
              loading="eager"
              decoding="async"
              {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
              className="w-12 h-12 min-[380px]:w-14 min-[380px]:h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain rounded-xl ring-2 ring-[#0B2545]/20 shadow-md group-hover:scale-105 transition-transform bg-[#F8D200]"
            />
          </div>
        </button>

        {/* Center: 3 ओळी */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex-1 flex flex-col items-center justify-center text-center px-1 focus:outline-none group"
        >
          {/* पहिली ओळ: स्थापना व राज्य */}
          <span className="text-xs min-[360px]:text-sm sm:text-base md:text-lg font-bold text-[#156B65] tracking-wide leading-tight">
            महाराष्ट्र राज्य · स्थापना २२ जुलै १९९०
          </span>

          {/* दुसरी ओळ: मराठा सेवा संघ (Royal Navy रंगामध्ये) */}
          <span className="block font-serifDevanagari font-black text-base min-[360px]:text-lg min-[400px]:text-xl sm:text-2xl md:text-3xl lg:text-[32px] text-[#0B2545] group-hover:text-[#156B65] transition-colors tracking-tight leading-tight my-0.5">
            मराठा सेवा संघ महाराष्ट्र राज्य
          </span>

          {/* तिसरी ओळ: नोंदणी क्रमांक */}
          <span className="text-[10px] min-[360px]:text-[11px] sm:text-xs text-[#36536E] font-semibold tracking-wide leading-tight">
            नोंदणी क्र. {ORG_DETAILS.registrationShort} · मुख्यालय: अकोला
          </span>
        </button>

        {/* Right: Notification Center Inbox with Unread Count Badge */}
        <HeaderPushBellButton
          onNavigatePath={(path) => {
            const targetTab = resolveTabFromLocation(path, '');
            handleNavClick(targetTab);
          }}
        />
      </div>

      {/* 2. Submenu Bar (Teal -> Cream -> Golden Saffron Watercolor Ribbon) */}
      <div className="mss-theme-ribbon border-y border-teal-700/15 shadow-xs">
        <div className="max-w-[1320px] mx-auto px-2 sm:px-4">
          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex flex-nowrap items-center overflow-x-auto no-scrollbar justify-start xl:justify-center gap-0.5 xl:gap-1 py-1.5" aria-label="मुख्य नेव्हिगेशन">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => onPrefetchTab?.(item.id)}
                  onFocus={() => onPrefetchTab?.(item.id)}
                  onClick={() => handleNavClick(item.id)}
                  className={`mhs-btn-press whitespace-nowrap shrink-0 text-[11.5px] xl:text-[12.5px] px-2 xl:px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0B2545] text-white font-black shadow-sm ring-1 ring-[#0B2545]'
                      : 'text-[#0B2545] hover:text-[#071A33] hover:bg-white/60 font-bold'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Submenu Scrolling Ribbon */}
          <div className="lg:hidden py-1.5">
            <div
              ref={scrollNavRef}
              className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth px-1"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {navItems.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    data-active={isActive ? 'true' : 'false'}
                    onTouchStart={() => onPrefetchTab?.(item.id)}
                    onClick={() => handleNavClick(item.id)}
                    className={`mhs-btn-press shrink-0 text-sm sm:text-base px-3 py-1.5 rounded-lg transition-all whitespace-nowrap active:scale-98 ${
                      isActive
                        ? 'bg-[#0B2545] text-white font-black shadow-sm ring-1 ring-[#0B2545]'
                        : 'text-[#0B2545] hover:text-[#071A33] bg-white/55 hover:bg-white/80 border border-white/70 font-bold'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
