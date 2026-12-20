import React, { useState, useMemo, useEffect, Suspense, lazy } from 'react';
import { ArrowRight, Award, Crown, MapPin, Search, Users, X } from 'lucide-react';
import { STATIC_OFFICE_BEARER_GROUPS, DirectoryMember } from '../data/officeBearersDirectory';
import { DEFAULT_AUTHORITATIVE_LEADERS, Leader } from '../data/mahasanghData';
import { fetchDynamicLeaders } from '../services/rkFirebaseService';
import { toEnglishDigits } from '../utils/formatters';

const AppointmentsTab = lazy(() =>
  import('./AppointmentsTab').then((m) => ({ default: m.AppointmentsTab }))
);

interface AllOfficeBearersTabProps {
  initialSection?: string;
  setCurrentTab: (tab: string) => void;
}

type CapsuleId = string;

interface CapsuleMeta {
  id: CapsuleId;
  label: string;
  count?: number;
}

// Ultra-light royal golden + soft pastel palettes (pure Tailwind classes, fast load)
const ROYAL_CARD_THEMES = [
  {
    card: 'bg-[#FFFEF9] border-[#F0E2BA]',
    accentBar: 'bg-gradient-to-r from-[#F6E2A5] via-[#F3C969] to-[#F7E5AE]',
    badge: 'bg-[#FEF6DC] text-[#92400E] border border-[#EED38A]',
    roleText: 'text-[#A16207]',
    footerBorder: 'border-[#F3E7C6]',
    phoneBg: 'bg-[#FFFBEF] text-[#1E293B] border-[#EFE0B6]',
  },
  {
    card: 'bg-[#FFFCF8] border-[#F4DFCB]',
    accentBar: 'bg-gradient-to-r from-[#FAD8B8] via-[#F5B783] to-[#FBE2C6]',
    badge: 'bg-[#FFF1E4] text-[#9A3412] border border-[#F5CCA6]',
    roleText: 'text-[#B45309]',
    footerBorder: 'border-[#F6E5D4]',
    phoneBg: 'bg-[#FFF7EE] text-[#1E293B] border-[#F3D8BE]',
  },
  {
    card: 'bg-[#FAFBFD] border-[#DDE5F0]',
    accentBar: 'bg-gradient-to-r from-[#CBD7E6] via-[#E8D5A3] to-[#CBD7E6]',
    badge: 'bg-[#EFF4FA] text-[#334155] border border-[#CBD7E6]',
    roleText: 'text-[#334155]',
    footerBorder: 'border-[#E3EAF2]',
    phoneBg: 'bg-[#F4F7FB] text-[#1E293B] border-[#D6DFEA]',
  },
  {
    card: 'bg-[#FFFDF7] border-[#F0E0C2]',
    accentBar: 'bg-gradient-to-r from-[#F3DFB5] via-[#F0C878] to-[#F6E4BE]',
    badge: 'bg-[#FDF3E3] text-[#854D0E] border border-[#EBD2A4]',
    roleText: 'text-[#92400E]',
    footerBorder: 'border-[#F4E6CC]',
    phoneBg: 'bg-[#FEF9F0] text-[#1E293B] border-[#EEDBB8]',
  },
  {
    card: 'bg-[#FEF9F7] border-[#EEDAD2]',
    accentBar: 'bg-gradient-to-r from-[#F2CEC2] via-[#E8BE96] to-[#F4D8CD]',
    badge: 'bg-[#FCEEE9] text-[#9A3412] border border-[#EBCBC0]',
    roleText: 'text-[#9A3412]',
    footerBorder: 'border-[#F3E2DB]',
    phoneBg: 'bg-[#FDF4F0] text-[#1E293B] border-[#ECD5CC]',
  },
] as const;

interface RoyalMemberCardProps {
  srNo: number;
  name: string;
  role?: string;
  region?: string;
  phone: string;
  themeIndex: number;
}

const RoyalMemberCard: React.FC<RoyalMemberCardProps> = ({
  srNo,
  name,
  role,
  region,
  phone,
  themeIndex,
}) => {
  const theme = ROYAL_CARD_THEMES[themeIndex % ROYAL_CARD_THEMES.length];

  return (
    <article
      className={`rounded-lg sm:rounded-xl border ${theme.card} overflow-hidden flex flex-col justify-between shadow-[0_1px_5px_-4px_rgba(146,64,14,0.14)] hover:border-[#E5C158] transition-colors`}
    >
      {/* Delicate Soft Golden Top Accent */}
      <div className={`h-[2px] w-full ${theme.accentBar}`} />

      <div className="px-2.5 py-1.5 sm:px-3 sm:py-2 flex-1 flex flex-col justify-between gap-1">
        {/* Full-Width Extra-Bold Name */}
        <h3 className="font-serifDevanagari w-full text-[18.5px] sm:text-[21px] font-black text-[#0F172A] leading-[1.12] tracking-[-0.015em] break-words">
          {name}
        </h3>

        {/* Compact Single-Band Metadata + Digits-Only Phone (no empty footer strip) */}
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-0.5">
          <div className="min-w-0 flex-1 flex items-start gap-1.5">
            <span
              className={`w-[19px] h-[19px] sm:w-6 sm:h-6 rounded-full shrink-0 flex items-center justify-center font-mono tabular-nums text-[10px] sm:text-[11px] font-bold mt-[1px] ${theme.badge}`}
            >
              {srNo}
            </span>

            {(role || region) && (
              <div className="min-w-0 flex-1 space-y-0.5">
                {role && (
                  <p className={`flex items-start gap-1 text-[13.5px] sm:text-[15.5px] font-bold leading-tight ${theme.roleText}`}>
                    <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4A037] shrink-0 mt-[1px]" />
                    <span className="min-w-0 break-words">{role}</span>
                  </p>
                )}
                {region && (
                  <p className="flex items-start gap-1 text-[12.5px] sm:text-[14px] font-semibold text-slate-700 leading-tight">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 shrink-0 mt-[1px]" />
                    <span className="min-w-0 break-words">{region}</span>
                  </p>
                )}
              </div>
            )}
          </div>

          <span
            className={`ml-auto shrink-0 font-mono tabular-nums text-[13px] sm:text-[14.5px] font-extrabold tracking-wide px-2 py-[1px] sm:px-2.5 sm:py-0.5 rounded-md border allow-copy select-text ${theme.phoneBg}`}
          >
            {phone || '-'}
          </span>
        </div>
      </div>
    </article>
  );
};

const isWomenLeader = (leader: Leader): boolean =>
  leader.category === 'महिला आघाडी राज्य कार्यकारिणी' ||
  (leader.category || '').includes('महिला') ||
  (leader.role || '').includes('महिला') ||
  (leader.role || '').includes('जिजाऊ');

export const AllOfficeBearersTab: React.FC<AllOfficeBearersTabProps> = ({
  initialSection = 'national',
  setCurrentTab,
}) => {
  const [activeCapsule, setActiveCapsule] = useState<CapsuleId>(() => initialSection || 'national');
  const [searchQuery, setSearchQuery] = useState('');
  const [womenLeaders, setWomenLeaders] = useState<Leader[]>(() =>
    DEFAULT_AUTHORITATIVE_LEADERS.filter(isWomenLeader)
  );

  useEffect(() => {
    if (initialSection) {
      setActiveCapsule(initialSection);
      setSearchQuery('');
    }
  }, [initialSection]);

  // Lazily sync Jijau Brigade committee only when the user opens that capsule
  useEffect(() => {
    if (activeCapsule !== 'jijau_brigade') return;
    let active = true;
    fetchDynamicLeaders(false)
      .then((list) => {
        if (!active || !Array.isArray(list)) return;
        const filtered = list.filter(isWomenLeader);
        if (filtered.length > 0) {
          setWomenLeaders(filtered);
        }
      })
      .catch(() => {
        // keep default list silently
      });
    return () => {
      active = false;
    };
  }, [activeCapsule]);

  const capsules: CapsuleMeta[] = useMemo(
    () => [
      ...STATIC_OFFICE_BEARER_GROUPS.map((g) => ({
        id: g.id,
        label: g.shortLabel,
        count: g.members.length,
      })),
      { id: 'jijau_brigade', label: 'जिजाऊ ब्रिगेड', count: womenLeaders.length },
      { id: 'district_officials', label: 'जिल्हा पदाधिकारी' },
    ],
    [womenLeaders.length]
  );

  const activeStaticGroup = useMemo(
    () => STATIC_OFFICE_BEARER_GROUPS.find((g) => g.id === activeCapsule) || null,
    [activeCapsule]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredStaticMembers: DirectoryMember[] = useMemo(() => {
    if (!activeStaticGroup) return [];
    if (!normalizedQuery) return activeStaticGroup.members;
    return activeStaticGroup.members.filter((m) =>
      [m.name, m.role || '', m.region || '', m.phone]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [activeStaticGroup, normalizedQuery]);

  const filteredWomenLeaders: Leader[] = useMemo(() => {
    if (activeCapsule !== 'jijau_brigade') return [];
    if (!normalizedQuery) return womenLeaders;
    return womenLeaders.filter((m) =>
      [m.name, m.role || '', m.region || '', toEnglishDigits(m.phone || '')]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [activeCapsule, womenLeaders, normalizedQuery]);

  const handleCapsuleClick = (id: CapsuleId) => {
    setActiveCapsule(id);
    setSearchQuery('');
  };

  return (
    <div className="bg-[#FFFBF5] text-[#0F172A] min-h-[65vh] py-1.5 sm:py-7 px-1 sm:px-5">
      <div className="max-w-[1240px] mx-auto space-y-1.5 sm:space-y-4">
        {/* Compact Page Heading */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE0B9] pb-1.5 sm:pb-3.5 px-1 sm:px-0">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#B45309] tracking-wide">
              <Crown className="w-3.5 h-3.5 text-[#D4A037] shrink-0" />
              <span>शाही संपर्क निर्देशिका</span>
            </span>
            <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#1E293B] leading-tight">
              सर्व पदाधिकारी
            </h1>
            <p className="hidden sm:block text-sm text-slate-600 mt-1 max-w-2xl leading-snug">
              खालील विभागांपैकी कोणताही एक विभाग निवडा — संबंधित कार्यकारिणी, विभाग, व्यक्तींची नावे व मोबाईल क्रमांक येथेच त्वरित दिसतील.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#92400E] bg-[#FFFEF8] border border-[#EED9A4] px-2.5 py-1 rounded-full shrink-0">
            <Users className="w-3.5 h-3.5 text-[#D4A037]" />
            <span>{capsules.length} विभाग</span>
          </div>
        </div>

        {/* Interactive Capsule Selector Row */}
        <div
          role="tablist"
          aria-label="पदाधिकारी विभाग निवडा"
          className="flex flex-wrap items-center gap-1 sm:gap-2"
        >
          {capsules.map((cap) => {
            const isActive = activeCapsule === cap.id;
            return (
              <button
                key={cap.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCapsuleClick(cap.id)}
                className={`mhs-btn-press inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11.5px] sm:text-sm font-bold border transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FEF3C7] via-[#FDE68A] to-[#FCD977] text-[#78350F] border-[#E5B84B] shadow-[0_2px_8px_-4px_rgba(180,83,9,0.28)]'
                    : 'bg-white text-[#334155] border-[#EFE2BF] hover:border-[#E5C158] hover:bg-[#FFF9E8] hover:text-[#92400E]'
                }`}
              >
                <span>{cap.label}</span>
                {typeof cap.count === 'number' && (
                  <span
                    className={`font-mono tabular-nums text-[10px] sm:text-[11px] px-1.5 py-0.5 rounded-full leading-none ${
                      isActive ? 'bg-white/75 text-[#92400E]' : 'bg-[#FEF6DC] text-[#92400E]'
                    }`}
                  >
                    {cap.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Single Active Royal Display Panel (replaces content in place every click) */}
        <section
          role="tabpanel"
          key={activeCapsule}
          className="mhs-tab-enter bg-[#FFFDF9] border border-[#EFE0B9] rounded-xl sm:rounded-2xl shadow-[0_6px_18px_-12px_rgba(146,64,14,0.14)] overflow-hidden"
        >
          {/* Thin Soft Golden Top Frame Line */}
          <div className="h-[2.5px] w-full bg-gradient-to-r from-[#F6E2A5] via-[#EAB308]/75 to-[#F6E2A5]" />

          {activeCapsule === 'district_officials' ? (
            <div className="p-1 sm:p-3 bg-white">
              <Suspense
                fallback={
                  <div className="py-10 text-center text-sm font-semibold text-slate-600">
                    जिल्हा पदाधिकारी यादी उघडत आहे...
                  </div>
                }
              >
                <AppointmentsTab />
              </Suspense>
            </div>
          ) : activeCapsule === 'jijau_brigade' ? (
            <div>
              {/* Soft Ivory & Gold Panel Header */}
              <div className="bg-gradient-to-r from-[#FFFDF7] via-[#FEF8E8] to-[#FFFBF2] text-[#1E293B] px-2 sm:px-5 py-1.5 sm:py-3.5 border-b border-[#EFE0B9] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#FEF3C7] border border-[#EED38A] text-[#B45309] flex items-center justify-center shrink-0">
                    <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serifDevanagari text-[15px] sm:text-xl font-extrabold text-[#78350F] leading-tight">
                      जिजाऊ ब्रिगेड — राज्य कार्यकारिणी
                    </h2>
                    <p className="text-[11px] sm:text-sm text-slate-600 leading-tight">
                      एकूण{' '}
                      <span className="font-mono tabular-nums text-[#92400E] font-bold">
                        {filteredWomenLeaders.length}
                      </span>{' '}
                      पदाधिकारी
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B45309]/70 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="नाव, पद किंवा जिल्हा शोधा..."
                      className="pl-8 pr-7 py-1.5 sm:py-2 rounded-lg bg-white border border-[#EBD6A0] text-[#1E293B] placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E5C158] w-full sm:w-64"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="शोध पुसा"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentTab('women_leadership');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#E5C158] text-[#78350F] text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>माहिती</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Ultra-Light Royal Golden & Soft Pastel Card Grid */}
              {filteredWomenLeaders.length === 0 ? (
                <div className="py-8 px-3 text-center text-sm text-slate-600">
                  या शोधासाठी कोणतेही पदाधिकारी आढळले नाहीत.
                </div>
              ) : (
                <div className="p-1 sm:p-3.5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-1 sm:gap-2.5">
                  {filteredWomenLeaders.map((m, idx) => (
                    <RoyalMemberCard
                      key={`${m.id || m.name}-${idx}`}
                      srNo={idx + 1}
                      name={m.name}
                      role={m.role}
                      region={m.region}
                      phone={m.phone ? toEnglishDigits(m.phone) : '-'}
                      themeIndex={idx}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : activeStaticGroup ? (
            <div>
              {/* Soft Ivory & Gold Panel Header */}
              <div className="bg-gradient-to-r from-[#FFFDF7] via-[#FEF8E8] to-[#FFFBF2] text-[#1E293B] px-2 sm:px-5 py-1.5 sm:py-3.5 border-b border-[#EFE0B9] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#FEF3C7] border border-[#EED38A] text-[#B45309] flex items-center justify-center shrink-0">
                    <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serifDevanagari text-[15px] sm:text-xl font-extrabold text-[#78350F] leading-tight">
                      {activeStaticGroup.title}
                    </h2>
                    <p className="text-[11px] sm:text-sm text-slate-600 leading-tight">
                      {activeStaticGroup.subtitle} · एकूण{' '}
                      <span className="font-mono tabular-nums text-[#92400E] font-bold">
                        {filteredStaticMembers.length}
                      </span>{' '}
                      पदाधिकारी
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B45309]/70 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="नाव, विभाग किंवा नंबर शोधा..."
                      className="pl-8 pr-7 py-1.5 sm:py-2 rounded-lg bg-white border border-[#EBD6A0] text-[#1E293B] placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E5C158] w-full sm:w-64"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="शोध पुसा"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {activeStaticGroup.id === 'sambhaji_brigade' && (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentTab('sambhaji_brigade');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#E5C158] text-[#78350F] text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>माहिती</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Ultra-Light Royal Golden & Soft Pastel Card Grid — Plain-text digits only */}
              {filteredStaticMembers.length === 0 ? (
                <div className="py-8 px-3 text-center text-sm text-slate-600">
                  "{searchQuery}" साठी कोणतेही पदाधिकारी आढळले नाहीत.
                </div>
              ) : (
                <div className="p-1 sm:p-3.5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-1 sm:gap-2.5">
                  {filteredStaticMembers.map((m, idx) => (
                    <RoyalMemberCard
                      key={`${activeStaticGroup.id}-${m.srNo}-${m.name}`}
                      srNo={m.srNo}
                      name={m.name}
                      role={activeStaticGroup.showRole ? m.role : undefined}
                      region={activeStaticGroup.showRegion ? m.region : undefined}
                      phone={m.phone}
                      themeIndex={idx}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
};
