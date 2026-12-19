import React, { useState, useMemo, useEffect, Suspense, lazy } from 'react';
import { ArrowRight, Search, Users, X } from 'lucide-react';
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 border-b border-[#E7DFD4] pb-3.5 sm:pb-5">
          <div>
            <span className="text-xs sm:text-sm font-semibold text-[#C2410C] tracking-wide">
              मराठा सेवा संघ · अधिकृत संपर्क निर्देशिका
            </span>
            <h1 className="font-serifDevanagari text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-1 leading-tight">
              सर्व पदाधिकारी
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl leading-relaxed">
              खालील विभागांपैकी कोणताही एक विभाग निवडा — संबंधित कार्यकारिणी, विभाग, व्यक्तींची नावे व मोबाईल क्रमांक येथेच त्वरित दिसतील.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 shrink-0">
            <Users className="w-4 h-4 text-[#EA580C]" />
            <span>एकूण {capsules.length} विभाग</span>
          </div>
        </div>

        {/* Interactive Capsule Selector Row */}
        <div
          role="tablist"
          aria-label="पदाधिकारी विभाग निवडा"
          className="flex flex-wrap items-center gap-2 sm:gap-2.5"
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
                className={`mhs-btn-press inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white border-[#C2410C] shadow-[0_6px_16px_-6px_rgba(234,88,12,0.55)]'
                    : 'bg-white text-[#1E293B] border-[#E7DFD4] hover:border-[#EA580C]/50 hover:bg-[#FFF7ED] hover:text-[#C2410C]'
                }`}
              >
                <span>{cap.label}</span>
                {typeof cap.count === 'number' && (
                  <span
                    className={`font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded-full leading-none ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {cap.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Single Active Display Panel (replaces content in place every click) */}
        <section
          role="tabpanel"
          key={activeCapsule}
          className="mhs-tab-enter bg-white border border-[#E7DFD4] rounded-2xl shadow-[0_8px_28px_-14px_rgba(15,23,42,0.12)] overflow-hidden"
        >
          {activeCapsule === 'district_officials' ? (
            <div className="p-2 sm:p-4">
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
              {/* Panel Header */}
              <div className="bg-[#0F172A] text-white px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-serifDevanagari text-lg sm:text-xl font-extrabold text-white">
                    जिजाऊ ब्रिगेड — राज्य कार्यकारिणी
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                    एकूण {filteredWomenLeaders.length} पदाधिकारी
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="नाव, पद किंवा जिल्हा शोधा..."
                      className="pl-9 pr-8 py-2 rounded-lg bg-[#1E293B] border border-slate-700 text-white placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C] w-56 sm:w-64"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="शोध पुसा"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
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
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>सविस्तर माहिती</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Plain-text Phone Table */}
              {filteredWomenLeaders.length === 0 ? (
                <div className="py-12 px-4 text-center text-sm text-slate-600">
                  या शोधासाठी कोणतेही पदाधिकारी आढळले नाहीत.
                </div>
              ) : (
                <>
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#FFF7ED] border-b border-[#FED7AA] text-[#9A3412] text-xs font-bold">
                          <th className="py-3 px-5 w-16">अ.क्र.</th>
                          <th className="py-3 px-5">नाव</th>
                          <th className="py-3 px-5">पद</th>
                          <th className="py-3 px-5">विभाग / जिल्हा</th>
                          <th className="py-3 px-5 text-right">मोबाईल क्रमांक</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredWomenLeaders.map((m, idx) => (
                          <tr key={`${m.id || m.name}-${idx}`} className="hover:bg-[#FFFBF5] transition-colors">
                            <td className="py-3.5 px-5 font-mono tabular-nums text-slate-500 font-semibold">
                              {idx + 1}
                            </td>
                            <td className="py-3.5 px-5 font-bold text-[#0F172A]">{m.name}</td>
                            <td className="py-3.5 px-5 text-slate-700 font-medium">{m.role || '-'}</td>
                            <td className="py-3.5 px-5 text-slate-700">{m.region || '-'}</td>
                            <td className="py-3.5 px-5 text-right">
                              <span className="font-mono tabular-nums text-[#0F172A] font-semibold allow-copy select-text">
                                {m.phone ? toEnglishDigits(m.phone) : '-'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="md:hidden divide-y divide-slate-100">
                    {filteredWomenLeaders.map((m, idx) => (
                      <div key={`${m.id || m.name}-${idx}`} className="p-4 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0F172A] leading-snug">
                            <span className="font-mono tabular-nums text-[#EA580C] mr-1.5">{idx + 1}.</span>
                            {m.name}
                          </p>
                          <p className="text-xs text-slate-600 mt-1">
                            {[m.role, m.region].filter(Boolean).join(' · ')}
                          </p>
                        </div>
                        <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#0F172A] shrink-0 allow-copy select-text">
                          {m.phone ? toEnglishDigits(m.phone) : '-'}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : activeStaticGroup ? (
            <div>
              {/* Panel Header */}
              <div className="bg-[#0F172A] text-white px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-serifDevanagari text-lg sm:text-xl font-extrabold text-white">
                    {activeStaticGroup.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                    {activeStaticGroup.subtitle} · एकूण{' '}
                    <span className="font-mono tabular-nums text-[#FDBA74] font-bold">
                      {filteredStaticMembers.length}
                    </span>{' '}
                    पदाधिकारी
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="नाव, विभाग किंवा नंबर शोधा..."
                      className="pl-9 pr-8 py-2 rounded-lg bg-[#1E293B] border border-slate-700 text-white placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C] w-56 sm:w-64"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="शोध पुसा"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>सविस्तर माहिती</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Directory Table (Desktop) & Compact Rows (Mobile) — Plain-text numbers, NO tel: links */}
              {filteredStaticMembers.length === 0 ? (
                <div className="py-12 px-4 text-center text-sm text-slate-600">
                  "{searchQuery}" साठी कोणतेही पदाधिकारी आढळले नाहीत.
                </div>
              ) : (
                <>
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#FFF7ED] border-b border-[#FED7AA] text-[#9A3412] text-xs font-bold">
                          <th className="py-3 px-5 w-16">अ.क्र.</th>
                          <th className="py-3 px-5">नाव</th>
                          {activeStaticGroup.showRole && <th className="py-3 px-5">पद</th>}
                          {activeStaticGroup.showRegion && (
                            <th className="py-3 px-5">{activeStaticGroup.regionHeader || 'विभाग / जिल्हा'}</th>
                          )}
                          <th className="py-3 px-5 text-right">मोबाईल क्रमांक</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredStaticMembers.map((m) => (
                          <tr
                            key={`${activeStaticGroup.id}-${m.srNo}-${m.name}`}
                            className="hover:bg-[#FFFBF5] transition-colors"
                          >
                            <td className="py-3 px-5 font-mono tabular-nums text-slate-500 font-semibold">
                              {m.srNo}
                            </td>
                            <td className="py-3 px-5 font-bold text-[#0F172A]">{m.name}</td>
                            {activeStaticGroup.showRole && (
                              <td className="py-3 px-5 text-slate-700 font-medium">{m.role || '-'}</td>
                            )}
                            {activeStaticGroup.showRegion && (
                              <td className="py-3 px-5 text-slate-700">{m.region || '-'}</td>
                            )}
                            <td className="py-3 px-5 text-right">
                              <span className="font-mono tabular-nums text-[#0F172A] font-semibold allow-copy select-text">
                                {m.phone}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="md:hidden divide-y divide-slate-100">
                    {filteredStaticMembers.map((m) => (
                      <div
                        key={`${activeStaticGroup.id}-${m.srNo}-${m.name}`}
                        className="p-4 flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0F172A] leading-snug">
                            <span className="font-mono tabular-nums text-[#EA580C] mr-1.5">
                              {m.srNo}.
                            </span>
                            {m.name}
                          </p>
                          {(m.role || m.region) && (
                            <p className="text-xs text-slate-600 mt-1 leading-snug">
                              {[m.role, m.region].filter(Boolean).join(' · ')}
                            </p>
                          )}
                        </div>
                        <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#0F172A] shrink-0 pt-0.5 allow-copy select-text">
                          {m.phone}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
};
