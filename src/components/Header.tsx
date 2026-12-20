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

const OFFICE_BEARER_ALIAS_TABS = new Set([
  'office_bearers',
  'leadership',
  'division_leadership',
  'district_leadership',
  'appointments',
]);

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
    <header className="sticky top-0 z-50 mss-glass-header border-b border-slate-200/80 shadow-[0_4px_20px_-10px_rgba(15,23,42,0.12)]">
      {/* Royal Saffron to Deep Navy Brand Accent Strip */}
      <div className="h-[4px] w-full bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#0F172A]" />

      {/* Main Identity Row */}
      <div className="border-b border-slate-200/60">
        <div className="max-w-[1320px] mx-auto px-2 sm:px-5 lg:px-6 py-2.5 sm:py-3.5 md:py-4 flex items-center justify-between gap-2 sm:gap-3.5 md:gap-5">
          {/* Left: Rajmata Jijau circular golden portrait + Official emblem */}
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
              <div className="p-[2px] rounded-xl bg-[#FFF7ED] border border-[#EA580C]/40 shadow-xs group-hover:scale-[1.04] transition-transform">
                <img
                  src={resolvePublicUrl('/mss-logo.svg')}
                  alt="मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत मानचिन्ह"
                  width="60"
                  height="60"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                  className="w-11 h-11 min-[390px]:w-12 min-[390px]:h-12 sm:w-14 sm:h-14 md:w-[60px] md:h-[60px] object-contain rounded-[9px] bg-[#F8D200]"
                />
              </div>
            </button>
          </div>

          {/* Center: Bold Trustworthy Organization Lockup */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex-1 min-w-0 flex flex-col items-center justify-center text-center px-1 focus:outline-none group cursor-pointer"
          >
            <span className="hidden min-[380px]:block text-[11px] sm:text-[13px] font-semibold text-[#C2410C] tracking-wide leading-tight mb-0.5">
              महाराष्ट्र राज्य · स्थापना 1 सप्टेंबर 1990
            </span>

            <span className="block font-serifDevanagari font-extrabold text-[17px] min-[370px]:text-[19px] min-[420px]:text-[22px] sm:text-[28px] md:text-[32px] lg:text-[36px] text-[#0F172A] group-hover:text-[#EA580C] transition-colors tracking-tight leading-[1.18]">
              मराठा सेवा संघ महाराष्ट्र राज्य
            </span>

            <span className="hidden sm:block text-xs sm:text-[13px] text-slate-600 font-medium tracking-wide leading-tight truncate max-w-full mt-0.5">
              नोंदणी क्र. {ORG_DETAILS.registrationShort} · मुख्यालय: अकोला
            </span>
          </button>

          {/* Right: Notification Bell + Chhatrapati Shivaji Maharaj Portrait */}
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

      {/* Navigation Bar: Clean Single-Line Typography on Desktop */}
      <div className="max-w-[1320px] mx-auto px-2 sm:px-4">
        <nav
          className="hidden lg:flex flex-nowrap items-center justify-center gap-1.5 xl:gap-2.5 py-2 overflow-x-auto no-scrollbar"
          aria-label="मुख्य नेव्हिगेशन"
        >
          {navItems.map((item) => {
            const isActive =
              item.id === 'office_bearers'
                ? OFFICE_BEARER_ALIAS_TABS.has(currentTab)
                : currentTab === item.id;
            return (
              <button
                key={item.id}
                onMouseEnter={() => onPrefetchTab?.(item.id)}
                onFocus={() => onPrefetchTab?.(item.id)}
                onClick={() => handleNavClick(item.id)}
                className={`mhs-btn-press relative whitespace-nowrap shrink-0 text-[14px] px-3 xl:px-3.5 py-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                  isActive
                    ? 'bg-[#FFF7ED] text-[#C2410C] font-bold'
                    : 'text-[#1E293B] hover:text-[#EA580C] hover:bg-slate-50/80 font-semibold'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-3 right-3 h-[2.5px] rounded-full bg-[#EA580C]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Scrolling Sub-Nav */}
        <div className="lg:hidden py-2">
          <div
            ref={scrollNavRef}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth px-1"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {navItems.map((item) => {
              const isActive =
                item.id === 'office_bearers'
                  ? OFFICE_BEARER_ALIAS_TABS.has(currentTab)
                  : currentTab === item.id;
              return (
                <button
                  key={item.id}
                  data-active={isActive ? 'true' : 'false'}
                  onTouchStart={() => onPrefetchTab?.(item.id)}
                  onClick={() => handleNavClick(item.id)}
                  className={`mhs-btn-press shrink-0 text-[13.5px] px-3.5 py-1.5 rounded-lg transition-colors whitespace-nowrap border ${
                    isActive
                      ? 'bg-[#EA580C] text-white font-bold border-[#C2410C]'
                      : 'text-[#1E293B] bg-white/80 border-slate-200 font-semibold'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
