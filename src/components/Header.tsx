import React, { useRef, useEffect } from 'react';
import { ORG_DETAILS } from '../data/mahasanghData';
import { HeaderPushBellButton } from './PushNotificationPrompt';
import { resolveTabFromLocation } from '../utils/routes';
import { MAIN_NAV_PAGES } from '../utils/pageNavigation';
import { resolvePublicUrl } from '../utils/publicUrl';
import {
  KanguraBorderStrip,
  RoyalMedallionPortrait,
} from './MarathaHeritageMotifs';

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

  const navItems = MAIN_NAV_PAGES;

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    <header className="sticky top-0 z-50 mss-glass-header shadow-[0_6px_20px_-10px_rgba(190,24,93,0.18)]">
      {/* Ornate Bowl-Rim Mosaic Trim Strip */}
      <div className="h-[4px] sm:h-[4.5px] w-full mss-ornate-mosaic" />

      {/* Main Identity Row */}
      <div className="border-b border-[#F5CFC7]/80">
        <div className="max-w-[1320px] mx-auto px-2 sm:px-5 lg:px-6 py-2.5 sm:py-3.5 md:py-4 flex items-center justify-between gap-2 sm:gap-3.5 md:gap-5">
          {/* Left: Rajmata Jijau rectangular rounded portrait */}
          <div className="flex items-center shrink-0">
            <RoyalMedallionPortrait
              src={resolvePublicUrl('/images/jijau-header-crop.jpg')}
              alt="राष्ट्रमाता राजमाता जिजाऊ"
              title="राष्ट्रमाता राजमाता जिजाऊ"
              caption="राजमाता जिजाऊ"
              objectPositionClass="object-top"
            />
          </div>

          {/* Center: Bold Trustworthy Organization Lockup */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex-1 min-w-0 flex flex-col items-center justify-center text-center px-0.5 focus:outline-none group cursor-pointer"
          >
            <span className="block font-serifDevanagari font-extrabold text-[19px] min-[370px]:text-[21px] min-[420px]:text-[24px] sm:text-[31px] md:text-[37px] lg:text-[41px] text-[#3A0E1E] group-hover:text-[#C2410C] transition-colors tracking-tight leading-[1.18] drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]">
              मराठा सेवा संघ महाराष्ट्र राज्य
            </span>

            <span className="hidden sm:block text-xs sm:text-[14px] text-[#6B1D3A] font-bold tracking-wide leading-tight truncate max-w-full mt-1">
              नोंदणी क्र. {ORG_DETAILS.registrationShort} · मुख्यालय: अकोला
            </span>
          </button>

          {/* Right: Notification Bell + Chhatrapati Shivaji Maharaj rectangular rounded portrait */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <HeaderPushBellButton
              onNavigatePath={(path) => {
                const targetTab = resolveTabFromLocation(path, '');
                handleNavClick(targetTab);
              }}
            />

            <RoyalMedallionPortrait
              src={resolvePublicUrl('/images/shivaji-header-crop.jpg')}
              alt="छत्रपती शिवाजी महाराज"
              title="छत्रपती शिवाजी महाराज"
              caption="छत्रपती शिवाजी महाराज"
              objectPositionClass="object-top"
            />
          </div>
        </div>
      </div>

      {/* Navigation Bar: Glossy Pearl-White Buttons with Saffron-Rose Trim */}
      <div className="max-w-[1320px] mx-auto px-2 sm:px-4">
        <nav
          className="hidden lg:flex flex-nowrap items-center justify-center gap-1.5 xl:gap-2 py-2.5 overflow-x-auto no-scrollbar"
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
                className={`mhs-btn-press relative whitespace-nowrap shrink-0 text-[14.5px] xl:text-[15px] px-3.5 py-2 rounded-xl transition-all cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                  isActive
                    ? 'bg-gradient-to-b from-[#FEF3C7] via-[#FED7AA] to-[#FB923C] text-[#3A0E1E] font-extrabold border-[#EA580C] shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_4px_12px_-3px_rgba(234,88,12,0.38)]'
                    : 'bg-white/90 hover:bg-white text-[#4A1228] border-[#F5CFC7] hover:border-[#DB2777] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_2px_6px_-3px_rgba(190,24,93,0.14)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Scrolling Sub-Nav */}
        <div className="lg:hidden py-2">
          <div
            ref={scrollNavRef}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth px-0.5"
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
                  className={`mhs-btn-press shrink-0 text-[14px] px-3.5 py-1.5 rounded-xl transition-all whitespace-nowrap border ${
                    isActive
                      ? 'bg-gradient-to-b from-[#FEF3C7] via-[#FED7AA] to-[#FB923C] text-[#3A0E1E] font-extrabold border-[#EA580C] shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_4px_10px_-3px_rgba(234,88,12,0.35)]'
                      : 'bg-white/90 text-[#4A1228] border-[#F5CFC7] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.98)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ornate Mosaic + Fort Kangura Battlement Divider */}
      <KanguraBorderStrip />
    </header>
  );
};
