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

// Light glossy royal pastel palettes (pure Tailwind GPU-friendly classes, fast load)
const ROYAL_CARD_THEMES = [
  {
    card: 'bg-gradient-to-br from-white via-[#FFF9FB] to-[#FDF2F8] border-[#F5CFC7]',
    accentBar: 'bg-gradient-to-r from-[#DB2777] via-[#F472B6] to-[#EA580C]',
    badge: 'mss-icon-blue text-white',
    roleText: 'text-[#BE185D]',
    phoneBg: 'bg-white/95 text-[#3A0E1E] border-[#F5CFC7]',
  },
  {
    card: 'bg-gradient-to-br from-white via-[#FFFDF7] to-[#FFF4E5] border-[#F4DFB4]',
    accentBar: 'bg-gradient-to-r from-[#EA580C] via-[#FB923C] to-[#FBBF24]',
    badge: 'mss-icon-amber text-white',
    roleText: 'text-[#C2410C]',
    phoneBg: 'bg-white/95 text-[#3A0E1E] border-[#F0D9AA]',
  },
  {
    card: 'bg-gradient-to-br from-white via-[#F7FCF9] to-[#EBF9F1] border-[#BFE8D2]',
    accentBar: 'bg-gradient-to-r from-[#10945D] via-[#10B981] to-[#34D399]',
    badge: 'mss-icon-emerald text-white',
    roleText: 'text-[#065F46]',
    phoneBg: 'bg-white/95 text-[#3A0E1E] border-[#BFE8D2]',
  },
  {
    card: 'bg-gradient-to-br from-white via-[#FCF9FF] to-[#F3EEFF] border-[#DDD6FE]',
    accentBar: 'bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#A78BFA]',
    badge: 'bg-gradient-to-br from-[#7C3AED] to-[#4C1D95] text-white shadow-xs',
    roleText: 'text-[#5B21B6]',
    phoneBg: 'bg-white/95 text-[#3A0E1E] border-[#DDD6FE]',
  },
  {
    card: 'bg-gradient-to-br from-white via-[#FFF9FA] to-[#FFF0F2] border-[#FECDD3]',
    accentBar: 'bg-gradient-to-r from-[#E11D48] via-[#F43F5E] to-[#FB7185]',
    badge: 'bg-gradient-to-br from-[#E11D48] to-[#9F1239] text-white shadow-xs',
    roleText: 'text-[#9F1239]',
    phoneBg: 'bg-white/95 text-[#3A0E1E] border-[#FECDD3]',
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
      className={`rounded-xl sm:rounded-2xl border ${theme.card} overflow-hidden flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.96),0_6px_16px_-10px_rgba(88,24,44,0.16)] hover:border-[#DB2777]/60 transition-colors`}
    >
      {/* Glossy Top Colored Accent Bar */}
      <div className={`h-[3px] w-full ${theme.accentBar}`} />

      <div className="px-3 py-2 sm:px-3.5 sm:py-2.5 flex-1 flex flex-col justify-between gap-1.5">
        {/* Full-Width Extra-Bold Name */}
        <h3 className="font-serifDevanagari w-full text-[19.5px] sm:text-[22px] font-black text-[#3A0E1E] leading-[1.15] tracking-[-0.015em] break-words">
          {name}
        </h3>

        {/* Compact Single-Band Metadata + Digits-Only Phone (no phone icon/label) */}
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-0.5">
          <div className="min-w-0 flex-1 flex items-start gap-2">
            <span
              className={`w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] rounded-lg shrink-0 flex items-center justify-center font-mono tabular-nums text-[11px] sm:text-xs font-extrabold mt-[1px] ${theme.badge}`}
            >
              {srNo}
            </span>

            {(role || region) && (
              <div className="min-w-0 flex-1 space-y-0.5">
                {role && (
                  <p className={`flex items-start gap-1 text-[14.5px] sm:text-[16px] font-bold leading-tight ${theme.roleText}`}>
                    <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#EA580C] shrink-0 mt-[2px]" />
                    <span className="min-w-0 break-words">{role}</span>
                  </p>
                )}
                {region && (
                  <p className="flex items-start gap-1 text-[13.5px] sm:text-[15px] font-semibold text-[#522434] leading-tight">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7D4C5D] shrink-0 mt-[2px]" />
                    <span className="min-w-0 break-words">{region}</span>
                  </p>
                )}
              </div>
            )}
          </div>

          <span
            className={`ml-auto shrink-0 font-mono tabular-nums text-[14px] sm:text-[15px] font-extrabold tracking-wide px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg border shadow-2xs allow-copy select-text ${theme.phoneBg}`}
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
    <div className="mss-theme-canvas text-[#3A0E1E] min-h-[65vh] py-2 sm:py-7 px-1.5 sm:px-5">
      <div className="max-w-[1240px] mx-auto space-y-2 sm:space-y-4">
        {/* Compact Page Heading */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5CFC7] pb-2 sm:pb-3.5 px-1 sm:px-0">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13.5px] font-bold text-[#BE185D] tracking-wide">
              <Crown className="w-4 h-4 text-[#EA580C] shrink-0" />
              <span>अधिकृत संपर्क निर्देशिका</span>
            </span>
            <h1 className="font-serifDevanagari text-[22px] sm:text-3xl font-extrabold text-[#3A0E1E] leading-tight">
              सर्व पदाधिकारी
            </h1>
            <p className="hidden sm:block text-[15px] text-[#522434] mt-1 max-w-2xl leading-snug">
              खालील विभागांपैकी कोणताही एक विभाग निवडा — संबंधित कार्यकारिणी, विभाग, व्यक्तींची नावे व मोबाईल क्रमांक येथेच त्वरित दिसतील.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs sm:text-[13.5px] font-extrabold text-[#BE185D] mss-glossy-blue px-3 py-1.5 rounded-full shrink-0">
            <Users className="w-4 h-4 text-[#BE185D]" />
            <span>{capsules.length} विभाग</span>
          </div>
        </div>

        {/* Interactive Capsule Selector Row */}
        <div
          role="tablist"
          aria-label="पदाधिकारी विभाग निवडा"
          className="flex flex-wrap items-center gap-1.5 sm:gap-2"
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
                className={`mhs-btn-press inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[12.5px] sm:text-[14.5px] font-bold border transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB923C] ${
                  isActive
                    ? 'bg-gradient-to-b from-[#FEF3C7] via-[#FED7AA] to-[#FB923C] text-[#3A0E1E] border-[#EA580C] shadow-[0_4px_12px_-3px_rgba(234,88,12,0.38)] font-extrabold'
                    : 'mss-glossy-card text-[#3A0E1E] hover:border-[#DB2777] hover:text-[#BE185D]'
                }`}
              >
                <span>{cap.label}</span>
                {typeof cap.count === 'number' && (
                  <span
                    className={`font-mono tabular-nums text-[11px] sm:text-xs px-1.5 py-0.5 rounded-lg leading-none ${
                      isActive ? 'bg-[#3A0E1E]/12 text-[#3A0E1E]' : 'bg-[#FDF2F8] text-[#BE185D]'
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
          className="mhs-tab-enter mss-glossy-card rounded-2xl overflow-hidden"
        >
          {activeCapsule === 'district_officials' ? (
            <div className="p-1.5 sm:p-3 bg-white">
              <Suspense
                fallback={
                  <div className="py-10 text-center text-[15px] font-semibold text-[#522434]">
                    जिल्हा पदाधिकारी यादी उघडत आहे...
                  </div>
                }
              >
                <AppointmentsTab />
              </Suspense>
            </div>
          ) : activeCapsule === 'jijau_brigade' ? (
            <div>
              {/* Luminous Glossy Saffron-Rose Panel Header */}
              <div className="mss-sapphire-showcase border-0 border-b border-[#F5CFC7] px-3 sm:px-5 py-2.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                    <Crown className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serifDevanagari text-[17px] sm:text-xl font-extrabold text-[#3A0E1E] leading-tight">
                      जिजाऊ ब्रिगेड — राज्य कार्यकारिणी
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6B1D3A] font-semibold leading-tight mt-0.5">
                      एकूण{' '}
                      <span className="font-mono tabular-nums text-[#C2410C] font-extrabold">
                        {filteredWomenLeaders.length}
                      </span>{' '}
                      पदाधिकारी
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="w-4 h-4 text-[#BE185D] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="नाव, पद किंवा जिल्हा शोधा..."
                      className="pl-8 pr-7 py-2 rounded-xl bg-white border border-[#F5CFC7] text-[#3A0E1E] placeholder:text-[#7D4C5D]/70 text-[13.5px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FB923C] w-full sm:w-64"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="शोध पुसा"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[#7D4C5D] hover:text-[#3A0E1E] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentTab('women_leadership');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="mss-btn-saffron inline-flex items-center gap-1 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap"
                  >
                    <span>माहिती</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Light Glossy Royal Pastel Card Grid */}
              {filteredWomenLeaders.length === 0 ? (
                <div className="py-8 px-3 text-center text-[15px] text-[#522434]">
                  या शोधासाठी कोणतेही पदाधिकारी आढळले नाहीत.
                </div>
              ) : (
                <div className="p-1.5 sm:p-3.5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-1.5 sm:gap-3">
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
              {/* Luminous Glossy Saffron-Rose Panel Header */}
              <div className="mss-sapphire-showcase border-0 border-b border-[#F5CFC7] px-3 sm:px-5 py-2.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                    <Crown className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serifDevanagari text-[17px] sm:text-xl font-extrabold text-[#3A0E1E] leading-tight">
                      {activeStaticGroup.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6B1D3A] font-semibold leading-tight mt-0.5">
                      {activeStaticGroup.subtitle} · एकूण{' '}
                      <span className="font-mono tabular-nums text-[#C2410C] font-extrabold">
                        {filteredStaticMembers.length}
                      </span>{' '}
                      पदाधिकारी
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="w-4 h-4 text-[#BE185D] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="नाव, विभाग किंवा नंबर शोधा..."
                      className="pl-8 pr-7 py-2 rounded-xl bg-white border border-[#F5CFC7] text-[#3A0E1E] placeholder:text-[#7D4C5D]/70 text-[13.5px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FB923C] w-full sm:w-64"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="शोध पुसा"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[#7D4C5D] hover:text-[#3A0E1E] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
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
                      className="mss-btn-saffron inline-flex items-center gap-1 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap"
                    >
                      <span>माहिती</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Light Glossy Royal Pastel Card Grid — Plain-text digits only */}
              {filteredStaticMembers.length === 0 ? (
                <div className="py-8 px-3 text-center text-[15px] text-[#522434]">
                  "{searchQuery}" साठी कोणतेही पदाधिकारी आढळले नाहीत.
                </div>
              ) : (
                <div className="p-1.5 sm:p-3.5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-1.5 sm:gap-3">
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
