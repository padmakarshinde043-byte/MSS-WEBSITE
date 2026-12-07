import React, { useRef, useEffect } from 'react';
import { ORG_DETAILS } from '../data/mahasanghData';
import { HeaderPushBellButton } from './PushNotificationPrompt';
import { resolveTabFromLocation } from '../utils/routes';
import { MAIN_NAV_PAGES } from '../utils/pageNavigation';
import { resolvePublicUrl } from '../utils/publicUrl';
import { RoyalMedallionPortrait, KanguraBorderStrip } from './MarathaHeritageMotifs';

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

  useEffect(() => {
    if (scrollNavRef.current) {
      const activeEl = scrollNavRef.current.querySelector<HTMLButtonElement>('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentTab]);

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top Royal Crimson-Saffron-Gold Metallic Trim */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#4A0E0E] via-[#C59B27] via-50% to-[#4A0E0E]" />

      {/* 1. Main Ivory Royal Header Strip with Flanking Heritage Medallions */}
      <div className="mss-royal-header-strip border-b border-[#DFC8A2]">
        <div className="max-w-[1320px] mx-auto px-2 sm:px-5 lg:px-6 py-2 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-3 md:gap-4">
          {/* Left Side: Rajmata Jijau Royal Medallion + Official Organization Emblem */}
          <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4 shrink-0">
            <RoyalMedallionPortrait
              src={resolvePublicUrl('/images/rajmata-jijau.jpg')}
              alt="राष्ट्रमाता राजमाता जिजाऊ"
              title="राष्ट्रमाता राजमाता जिजाऊ"
              caption="राजमाता जिजाऊ"
              objectPositionClass="object-[50%_18%]"
            />

            <button
              type="button"
              onClick={handleLogoClick}
              className="flex items-center group focus:outline-none shrink-0 touch-manipulation select-none cursor-pointer"
              aria-label="मराठा सेवा संघ महाराष्ट्र राज्य मुख्यपृष्ठ"
            >
              <div className="relative p-[2px] rounded-xl bg-gradient-to-br from-[#F2D06B] via-[#C59B27] to-[#8C2D19] shadow-sm group-hover:scale-105 transition-transform">
                <img
                  src={resolvePublicUrl('/mss-logo.svg')}
                  alt="मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत मानचिन्ह"
                  width="64"
                  height="64"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                  className="w-9 h-9 min-[390px]:w-11 min-[390px]:h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain rounded-[10px] bg-[#F8D200]"
                />
              </div>
            </button>
          </div>

          {/* Center: Dignified Organization Title Lockup */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex-1 min-w-0 flex flex-col items-center justify-center text-center px-1 focus:outline-none group cursor-pointer"
          >
            <span className="text-[10px] min-[390px]:text-xs sm:text-sm font-bold text-[#8C2D19] tracking-wide leading-tight">
              महाराष्ट्र राज्य · स्थापना २२ जुलै १९९०
            </span>

            <span className="block font-serifDevanagari font-black text-[15px] min-[370px]:text-[17px] min-[420px]:text-xl sm:text-2xl md:text-[28px] lg:text-[32px] text-[#4A0E0E] group-hover:text-[#8C2D19] transition-colors tracking-tight leading-tight my-0.5 drop-shadow-[0_1px_0_rgba(255,250,235,0.9)]">
              मराठा सेवा संघ महाराष्ट्र राज्य
            </span>

            <span className="hidden min-[390px]:block text-[9.5px] sm:text-xs text-[#6B4332] font-semibold tracking-wide leading-tight truncate max-w-full">
              नोंदणी क्र. {ORG_DETAILS.registrationShort} · मुख्यालय: अकोला
            </span>
          </button>

          {/* Right Side: Notification Center + Chhatrapati Shivaji Maharaj Royal Medallion */}
          <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4 shrink-0">
            <HeaderPushBellButton
              onNavigatePath={(path) => {
                const targetTab = resolveTabFromLocation(path, '');
                handleNavClick(targetTab);
              }}
            />

            <RoyalMedallionPortrait
              src={resolvePublicUrl('/images/chhatrapati-shivaji.jpg')}
              alt="छत्रपती शिवाजी महाराज"
              title="छत्रपती शिवाजी महाराज"
              caption="छत्रपती शिवाजी महाराज"
              objectPositionClass="object-[50%_18%]"
            />
          </div>
        </div>
      </div>

      {/* 2. Glossy Dark Mahogany-Maroon Glassmorphism Navigation Bar */}
      <div className="mss-royal-nav relative border-t border-[#C59B27]/45">
        <div className="max-w-[1320px] mx-auto px-2 sm:px-4">
          {/* Desktop Nav Items */}
          <nav
            className="hidden lg:flex flex-nowrap items-center overflow-x-auto no-scrollbar justify-start xl:justify-center gap-1 xl:gap-1.5 py-2"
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
                  className={`mhs-btn-press whitespace-nowrap shrink-0 text-[12px] xl:text-[13px] px-3 xl:px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                    isActive
                      ? 'mss-nav-pill-active font-black'
                      : 'text-[#FAF0DC] hover:text-[#F8E29B] hover:bg-white/10 font-semibold'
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
                    className={`mhs-btn-press shrink-0 text-sm sm:text-base px-3.5 py-1.5 rounded-full transition-all whitespace-nowrap active:scale-98 ${
                      isActive
                        ? 'mss-nav-pill-active font-black'
                        : 'text-[#FAF0DC] hover:text-[#F8E29B] bg-white/10 hover:bg-white/15 border border-[#C59B27]/25 font-semibold'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Antique Gold Fort-Bastion (Kangura) Geometric Bottom Accent Border */}
        <div className="w-full border-t border-[#C59B27]/50 bg-[#320707]/60">
          <KanguraBorderStrip />
        </div>
      </div>
    </header>
  );
};
