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
  'advisory',
]);

const WINGS_ALIAS_TABS = new Set([
  'wings_33',
  'sambhaji_brigade',
  'women_leadership',
]);

const GALLERY_ALIAS_TABS = new Set(['gallery', 'news']);

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab, onPrefetchTab }) => {
  const scrollNavRef = useRef<HTMLDivElement | null>(null);

  const navItems = MAIN_NAV_PAGES;

  const isNavItemActive = (itemId: string) => {
    if (itemId === 'office_bearers') return OFFICE_BEARER_ALIAS_TABS.has(currentTab);
    if (itemId === 'wings_33') return WINGS_ALIAS_TABS.has(currentTab);
    if (itemId === 'gallery') return GALLERY_ALIAS_TABS.has(currentTab);
    return currentTab === itemId;
  };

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
    <header className="sticky top-0 z-50 mss-glass-header border-b border-[#E2E8F0]">
      {/* Heritage Saffron-Blue Top Accent Line */}
      <div className="h-[3.5px] sm:h-[4px] w-full mss-ornate-mosaic" />

      {/* Main Identity Row */}
      <div className="border-b border-[#FED7AA]/70">
        <div className="max-w-[1320px] mx-auto px-2 sm:px-5 lg:px-6 py-2 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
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

          {/* Center: Clean Authoritative Organization Lockup */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex-1 min-w-0 flex flex-col items-center justify-center text-center px-1 focus:outline-none group cursor-pointer"
          >
            <span className="block font-serifDevanagari font-extrabold text-[19px] min-[370px]:text-[21px] min-[420px]:text-[24px] sm:text-[30px] md:text-[35px] lg:text-[39px] text-[#1E293B] group-hover:text-[#C2410C] transition-colors tracking-tight leading-[1.16]">
              मराठा सेवा संघ महाराष्ट्र राज्य
            </span>

            <span className="hidden sm:block text-xs sm:text-[13.5px] text-[#475569] font-semibold tracking-wide leading-tight truncate max-w-full mt-1">
              नोंदणी क्र. {ORG_DETAILS.registrationShort} · मुख्यालय: अकोला · जय जिजाऊ, जय शिवराय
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

      {/* Navigation Bar: All 12 Pages Directly Visible (Zero "More" Dropdown) */}
      <div className="max-w-[1360px] mx-auto px-2 sm:px-4 bg-white/90">
        <nav
          className="hidden lg:flex flex-wrap items-center justify-center gap-1.5 py-2"
          aria-label="मुख्य नेव्हिगेशन — सर्व 12 पाने"
        >
          {navItems.map((item) => {
            const isActive = isNavItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => onPrefetchTab?.(item.id)}
                onFocus={() => onPrefetchTab?.(item.id)}
                onClick={() => handleNavClick(item.id)}
                className={`mhs-btn-press whitespace-nowrap shrink-0 text-[13.5px] xl:text-[14px] px-3 py-1.5 rounded-lg transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                  isActive
                    ? 'bg-[#EA580C] text-white font-bold border-[#C2410C] shadow-xs'
                    : 'bg-[#F8FAFC] hover:bg-[#FFF7ED] text-[#1E293B] hover:text-[#C2410C] border-[#E2E8F0] hover:border-[#FDBA74] font-semibold'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Scrolling Sub-Nav (All 12 Pages Accessible Directly) */}
        <div className="lg:hidden py-1.5">
          <div
            ref={scrollNavRef}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth px-0.5"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {navItems.map((item) => {
              const isActive = isNavItemActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-active={isActive ? 'true' : 'false'}
                  onTouchStart={() => onPrefetchTab?.(item.id)}
                  onClick={() => handleNavClick(item.id)}
                  className={`mhs-btn-press shrink-0 text-[13px] px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap border ${
                    isActive
                      ? 'bg-[#EA580C] text-white font-bold border-[#C2410C]'
                      : 'bg-white text-[#1E293B] border-[#CBD5E1] font-semibold'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Heritage Mosaic + Fort Kangura Battlement Divider */}
      <KanguraBorderStrip />
    </header>
  );
};
