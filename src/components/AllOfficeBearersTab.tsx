import React, { useState, useMemo, useEffect, Suspense, lazy } from 'react';
import { ArrowRight, Award, Crown, MapPin, Phone, Search, Users, X } from 'lucide-react';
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

// Lightweight royal golden + soft pastel palettes (pure Tailwind classes, zero heavy effects)
const ROYAL_CARD_THEMES = [
  {
    card: 'bg-[#FFFDF5] border-[#E6C97A]',
    accentBar: 'bg-gradient-to-r from-[#B45309] via-[#F59E0B] to-[#D97706]',
    badge: 'bg-gradient-to-br from-[#F59E0B] via-[#D97706] to-[#92400E] text-white',
    roleText: 'text-[#92400E]',
    footerBorder: 'border-[#EAD8A6]/80',
    phoneBg: 'bg-[#FEF3C7]/60 text-[#0F172A] border-[#E6C97A]/80',
  },
  {
    card: 'bg-[#FFF8F1] border-[#EFC9A2]',
    accentBar: 'bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#F59E0B]',
    badge: 'bg-gradient-to-br from-[#EA580C] to-[#9A3412] text-white',
    roleText: 'text-[#9A3412]',
    footerBorder: 'border-[#F0D3B5]/80',
    phoneBg: 'bg-[#FFEDD5]/70 text-[#0F172A] border-[#FDBA74]/70',
  },
  {
    card: 'bg-[#F8FAFC] border-[#D3DCE8]',
    accentBar: 'bg-gradient-to-r from-[#0F172A] via-[#334155] to-[#D97706]',
    badge: 'bg-gradient-to-br from-[#1E293B] to-[#0F172A] text-[#FDE68A]',
    roleText: 'text-[#1E293B]',
    footerBorder: 'border-[#DCE3EC]',
    phoneBg: 'bg-[#EFF6FF]/70 text-[#0F172A] border-[#CBD5E1]',
  },
  {
    card: 'bg-[#FEF9F2] border-[#E6C89C]',
    accentBar: 'bg-gradient-to-r from-[#92400E] via-[#D97706] to-[#FBBF24]',
    badge: 'bg-gradient-to-br from-[#B45309] to-[#78350F] text-[#FEF3C7]',
    roleText: 'text-[#78350F]',
    footerBorder: 'border-[#EBD6B6]/80',
    phoneBg: 'bg-[#FEF3C7]/50 text-[#0F172A] border-[#E6C89C]/80',
  },
  {
    card: 'bg-[#FDF6F2] border-[#E5CBC0]',
    accentBar: 'bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#D97706]',
    badge: 'bg-gradient-to-br from-[#9A3412] to-[#7C2D12] text-[#FDE68A]',
    roleText: 'text-[#7C2D12]',
    footerBorder: 'border-[#EAD4CA]/80',
    phoneBg: 'bg-[#FFF1EB] text-[#0F172A] border-[#E5CBC0]/80',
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
      className={`rounded-xl border ${theme.card} overflow-hidden flex flex-col justify-between shadow-[0_3px_12px_-6px_rgba(120,53,15,0.18)] hover:border-[#D97706] transition-colors`}
    >
      {/* Thin Royal Golden Top Accent */}
      <div className={`h-[3px] w-full ${theme.accentBar}`} />

      <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2.5">
        <div className="space-y-2">
          {/* Serial Medallion + Dignified Name */}
          <div className="flex items-start gap-2.5">
            <span
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full shrink-0 flex items-center justify-center font-mono tabular-nums text-[11px] sm:text-xs font-extrabold shadow-xs ${theme.badge}`}
            >
              {srNo}
            </span>
            <h3 className="font-serifDevanagari text-[15px] sm:text-base font-extrabold text-[#0F172A] leading-snug pt-0.5 min-w-0">
              {name}
            </h3>
          </div>

          {/* Role & Region */}
          {(role || region) && (
            <div className="pl-9 sm:pl-10 space-y-1">
              {role && (
                <p className={`flex items-start gap-1.5 text-xs sm:text-[13px] font-bold leading-snug ${theme.roleText}`}>
                  <Award className="w-3.5 h-3.5 text-[#B45309] shrink-0 mt-0.5" />
                  <span>{role}</span>
                </p>
              )}
              {region && (
                <p className="flex items-start gap-1.5 text-xs sm:text-[13px] font-medium text-slate-700 leading-snug">
                  <MapPin className="w-3.5 h-3.5 text-[#64748B] shrink-0 mt-0.5" />
                  <span>{region}</span>
                </p>
              )}
            </div>
          )}
        </div>

        {/* Plain-Text Mobile Number Footer (NO tel: link) */}
        <div className={`pt-2 border-t ${theme.footerBorder} flex items-center justify-between gap-2`}>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600">
            <Phone className="w-3 h-3 text-[#B45309] shrink-0" />
            <span>मोबाईल</span>
          </span>
          <span
            className={`font-mono tabular-nums text-xs sm:text-[13px] font-bold px-2.5 py-0.5 rounded-md border allow-copy select-text ${theme.phoneBg}`}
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
    <div className="bg-[#FFFBF5] text-[#0F172A] min-h-[75vh] py-4 sm:py-10 px-2.5 sm:px-6">
      <div className="max-w-[1240px] mx-auto space-y-4 sm:space-y-6">
        {/* Page Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 border-b border-[#E5C97B]/70 pb-3.5 sm:pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B45309] tracking-wide">
              <Crown className="w-4 h-4 text-[#D97706] shrink-0" />
              <span>मराठा सेवा संघ · शाही संपर्क निर्देशिका</span>
            </span>
            <h1 className="font-serifDevanagari text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-1 leading-tight">
              सर्व पदाधिकारी
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl leading-relaxed">
              खालील विभागांपैकी कोणताही एक विभाग निवडा — संबंधित कार्यकारिणी, विभाग, व्यक्तींची नावे व मोबाईल क्रमांक येथेच त्वरित दिसतील.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#92400E] bg-[#FFFDF5] border border-[#E6C97A] px-3 py-1.5 rounded-full shrink-0 w-fit">
            <Users className="w-4 h-4 text-[#D97706]" />
            <span>एकूण {capsules.length} विभाग</span>
          </div>
        </div>

        {/* Interactive Capsule Selector Row */}
        <div
          role="tablist"
          aria-label="पदाधिकारी विभाग निवडा"
          className="flex flex-wrap items-center gap-1.5 sm:gap-2.5"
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
                className={`mhs-btn-press inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#EA580C] via-[#D97706] to-[#B45309] text-white border-[#F59E0B] ring-1 ring-[#FDE68A]/70 shadow-[0_6px_16px_-6px_rgba(180,83,9,0.55)]'
                    : 'bg-[#FFFDF8] text-[#1E293B] border-[#E6D3A3] hover:border-[#D97706] hover:bg-[#FEF3C7]/60 hover:text-[#92400E]'
                }`}
              >
                <span>{cap.label}</span>
                {typeof cap.count === 'number' && (
                  <span
                    className={`font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded-full leading-none ${
                      isActive ? 'bg-white/25 text-white' : 'bg-[#FEF3C7] text-[#92400E]'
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
          className="mhs-tab-enter bg-[#FDF9F0] border border-[#DFC06E] rounded-2xl shadow-[0_10px_28px_-14px_rgba(120,53,15,0.22)] overflow-hidden"
        >
          {/* Thin Golden Top Frame Line */}
          <div className="h-1 w-full bg-gradient-to-r from-[#92400E] via-[#F59E0B] to-[#92400E]" />

          {activeCapsule === 'district_officials' ? (
            <div className="p-1.5 sm:p-4 bg-white">
              <Suspense
                fallback={
                  <div className="py-16 text-center text-sm font-semibold text-slate-600">
                    जिल्हा पदाधिकारी यादी उघडत आहे...
                  </div>
                }
              >
                <AppointmentsTab />
              </Suspense>
            </div>
          ) : activeCapsule === 'jijau_brigade' ? (
            <div>
              {/* Royal Navy & Gold Panel Header */}
              <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white px-3.5 sm:px-6 py-3.5 sm:py-4 border-b border-[#D97706]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#B45309] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Crown className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-serifDevanagari text-base sm:text-xl font-extrabold text-[#FEF3C7] leading-snug">
                      जिजाऊ ब्रिगेड — राज्य कार्यकारिणी
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                      एकूण{' '}
                      <span className="font-mono tabular-nums text-[#FDE68A] font-bold">
                        {filteredWomenLeaders.length}
                      </span>{' '}
                      पदाधिकारी
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="w-4 h-4 text-[#FDE68A]/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="नाव, पद किंवा जिल्हा शोधा..."
                      className="pl-9 pr-8 py-2 rounded-lg bg-[#0F172A]/80 border border-[#D97706]/45 text-white placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B] w-full sm:w-64"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="शोध पुसा"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white cursor-pointer"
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
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#EA580C] hover:brightness-105 text-white text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>सविस्तर माहिती</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Royal Golden & Soft Pastel Card Grid */}
              {filteredWomenLeaders.length === 0 ? (
                <div className="py-12 px-4 text-center text-sm text-slate-600">
                  या शोधासाठी कोणतेही पदाधिकारी आढळले नाहीत.
                </div>
              ) : (
                <div className="p-2.5 sm:p-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5 sm:gap-3.5">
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
              {/* Royal Navy & Gold Panel Header */}
              <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white px-3.5 sm:px-6 py-3.5 sm:py-4 border-b border-[#D97706]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#B45309] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Crown className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-serifDevanagari text-base sm:text-xl font-extrabold text-[#FEF3C7] leading-snug">
                      {activeStaticGroup.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                      {activeStaticGroup.subtitle} · एकूण{' '}
                      <span className="font-mono tabular-nums text-[#FDE68A] font-bold">
                        {filteredStaticMembers.length}
                      </span>{' '}
                      पदाधिकारी
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="w-4 h-4 text-[#FDE68A]/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="नाव, विभाग किंवा नंबर शोधा..."
                      className="pl-9 pr-8 py-2 rounded-lg bg-[#0F172A]/80 border border-[#D97706]/45 text-white placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B] w-full sm:w-64"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="शोध पुसा"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white cursor-pointer"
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#EA580C] hover:brightness-105 text-white text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>सविस्तर माहिती</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Royal Golden & Soft Pastel Card Grid — Plain-text numbers, NO tel: links */}
              {filteredStaticMembers.length === 0 ? (
                <div className="py-12 px-4 text-center text-sm text-slate-600">
                  "{searchQuery}" साठी कोणतेही पदाधिकारी आढळले नाहीत.
                </div>
              ) : (
                <div className="p-2.5 sm:p-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5 sm:gap-3.5">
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
