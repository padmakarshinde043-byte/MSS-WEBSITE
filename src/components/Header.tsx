import React, { useRef, useEffect } from 'react';
import { ORG_DETAILS } from '../data/mahasanghData';
import { HeaderPushBellButton } from './PushNotificationPrompt';
import { resolveTabFromLocation } from '../utils/routes';
import { MAIN_NAV_PAGES } from '../utils/pageNavigation';
import { resolvePublicUrl } from '../utils/publicUrl';
import { RoyalMedallionPortrait } from './MarathaHeritageMotifs';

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

  // Secret 5-tap gesture on the organization logo opens Admin Login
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

  useEffect(() => {
    if (scrollNavRef.current) {
      const activeEl = scrollNavRef.current.querySelector<HTMLButtonElement>('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentTab]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E7E5E4] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)]">
      {/* Sleek Modern Warm Saffron/Amber Top Accent Bar (#D97706) */}
      <div className="h-1 w-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#F97316]" />

      {/* 1. Clean White Header Strip with Subtle Cultural Warmth & Dark Slate Text (#0F172A) */}
      <div className="bg-white border-b border-[#F1EFEA]">
        <div className="max-w-[1320px] mx-auto px-2.5 sm:px-5 lg:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3 md:gap-4">
          {/* Left Side: Rajmata Jijau Portrait + Official Organization Emblem */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <RoyalMedallionPortrait
              src={resolvePublicUrl('/images/rajmata-jijau-opt.webp')}
              alt="राष्ट्रमाता राजमाता जिजाऊ"
              title="राष्ट्रमाता राजमाता जिजाऊ"
              caption="राजमाता जिजाऊ"
              objectPositionClass="object-top"
            />

            <button
              type="button"
              onClick={handleLogoClick}
              className="flex items-center group focus:outline-none shrink-0 touch-manipulation select-none cursor-pointer"
              aria-label="मराठा सेवा संघ महाराष्ट्र राज्य मुख्यपृष्ठ"
            >
              <div className="p-[2px] rounded-xl bg-[#FEF3C7] border border-[#D97706]/40 shadow-2xs group-hover:scale-[1.03] transition-transform">
                <img
                  src={resolvePublicUrl('/mss-logo.svg')}
                  alt="मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत मानचिन्ह"
                  width="56"
                  height="56"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                  className="w-9 h-9 min-[390px]:w-11 min-[390px]:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain rounded-[9px] bg-[#F8D200]"
                />
              </div>
            </button>
          </div>

          {/* Center: Crisp Dark Slate Organization Title Lockup */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex-1 min-w-0 flex flex-col items-center justify-center text-center px-1 focus:outline-none group cursor-pointer"
          >
            <span className="text-[10px] min-[390px]:text-xs font-semibold text-[#B45309] tracking-wide leading-tight">
              महाराष्ट्र राज्य · स्थापना 1 सप्टेंबर 1990
            </span>

            <span className="block font-serifDevanagari font-extrabold text-[15px] min-[370px]:text-[17px] min-[420px]:text-xl sm:text-2xl md:text-[26px] lg:text-[30px] text-[#0F172A] group-hover:text-[#D97706] transition-colors tracking-tight leading-tight my-0.5">
              मराठा सेवा संघ महाराष्ट्र राज्य
            </span>

            <span className="hidden min-[390px]:block text-[10px] sm:text-xs text-[#64748B] font-medium tracking-wide leading-tight truncate max-w-full">
              नोंदणी क्र. {ORG_DETAILS.registrationShort} · मुख्यालय: अकोला
            </span>
          </button>

          {/* Right Side: Notification Center + Chhatrapati Shivaji Maharaj Portrait */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <HeaderPushBellButton
              onNavigatePath={(path) => {
                const targetTab = resolveTabFromLocation(path, '');
                handleNavClick(targetTab);
              }}
            />

            <RoyalMedallionPortrait
              src={resolvePublicUrl('/images/chhatrapati-shivaji-opt.webp')}
              alt="छत्रपती शिवाजी महाराज"
              title="छत्रपती शिवाजी महाराज"
              caption="छत्रपती शिवाजी महाराज"
              objectPositionClass="object-top"
            />
          </div>
        </div>
      </div>

      {/* 2. Clean White Navigation Bar with Dark Slate Links & Warm Saffron Active Accent */}
      <div className="bg-white">
        <div className="max-w-[1320px] mx-auto px-2 sm:px-4">
          {/* Desktop Nav Items */}
          <nav
            className="hidden lg:flex flex-nowrap items-center overflow-x-auto no-scrollbar justify-start xl:justify-center gap-1 py-1.5"
            aria-label="मुख्य नेव्हिगेशन"
          >
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => onPrefetchTab?.(item.id)}
                  onFocus={() => onPrefetchTab?.(item.id)}
                  onClick={() => handleNavClick(item.id)}
                  className={`mhs-btn-press whitespace-nowrap shrink-0 text-[12.5px] xl:text-[13px] px-2 xl:px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FEF3C7] text-[#B45309] font-bold border border-[#F59E0B]/40'
                      : 'text-[#334155] hover:text-[#0F172A] hover:bg-[#FDFBF7] font-semibold border border-transparent'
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
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth px-1"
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
                    className={`mhs-btn-press shrink-0 text-sm px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#FEF3C7] text-[#B45309] font-bold border border-[#F59E0B]/45'
                        : 'text-[#334155] hover:text-[#0F172A] bg-[#FDFBF7] border border-[#E7E5E4] font-semibold'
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
