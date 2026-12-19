import React from 'react';
import { Home, Users, Newspaper, UserPlus, Phone } from 'lucide-react';

interface MobileBottomNavProps {
  currentTab: string;
  onNavigate: (tabId: string) => void;
  onPrefetchTab?: (tabId: string) => void;
}

const MOBILE_TABS = [
  { id: 'home', label: 'मुख्य', Icon: Home },
  { id: 'office_bearers', label: 'पदाधिकारी', Icon: Users },
  { id: 'news', label: 'बातम्या', Icon: Newspaper },
  { id: 'membership', label: 'सदस्यत्व', Icon: UserPlus },
  { id: 'contact', label: 'संपर्क', Icon: Phone },
] as const;

const OFFICE_BEARER_ALIAS_TABS = new Set([
  'office_bearers',
  'leadership',
  'division_leadership',
  'district_leadership',
  'appointments',
]);

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentTab,
  onNavigate,
  onPrefetchTab,
}) => {
  return (
    <nav
      aria-label="मोबाईल तळातील नेव्हिगेशन"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_-8px_rgba(15,23,42,0.12)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
        {MOBILE_TABS.map(({ id, label, Icon }) => {
          const isActive =
            id === 'office_bearers'
              ? OFFICE_BEARER_ALIAS_TABS.has(currentTab)
              : currentTab === id;

          return (
            <button
              key={id}
              type="button"
              onTouchStart={() => onPrefetchTab?.(id)}
              onClick={() => {
                onNavigate(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-lg mx-0.5 my-1 transition-colors cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                isActive
                  ? 'text-[#EA580C] font-bold bg-[#FFF7ED]'
                  : 'text-slate-600 hover:text-[#0F172A] font-medium'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
              <span className="text-[11px] leading-tight whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
