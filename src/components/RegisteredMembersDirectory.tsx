import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, Users, Filter, MapPin, RefreshCw, ArrowUpDown, Check } from 'lucide-react';
import { MembershipApplication, MAHARASHTRA_DISTRICTS } from '../data/mahasanghData';
import { DISTRICT_TALUKAS_MAP } from '../data/rkMaharashtraData';
import { toEnglishDigits } from '../utils/formatters';
import {
  fetchApprovedMembersCached,
  getCachedApprovedMembersSync,
  getCachedRegisteredMembersCountSync,
  getRegisteredMembersCountOncePerSession,
  hasLiveApprovedDirectoryLoaded,
} from '../firebase';
import {
  RegisteredMemberItem,
  DirectorySortOrder,
  buildRegisteredMemberItems,
  isApprovedMemberRecord,
} from '../utils/directoryHelper';

export type { RegisteredMemberItem };

interface RegisteredMembersDirectoryProps {
  applications: MembershipApplication[];
  registeredMembersCount?: number | null;
  onRefreshFromFirebase?: () => Promise<void> | void;
}

const INITIAL_VISIBLE_ROWS = 120;
const LOAD_MORE_STEP = 150;

export const RegisteredMembersDirectory: React.FC<RegisteredMembersDirectoryProps> = ({
  applications: propApplications,
  registeredMembersCount,
  onRefreshFromFirebase
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedTaluka, setSelectedTaluka] = useState('');
  const [sortOrder, setSortOrder] = useState<DirectorySortOrder>('desc');
  const [visibleLimit, setVisibleLimit] = useState<number>(INITIAL_VISIBLE_ROWS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshSucceeded, setRefreshSucceeded] = useState(false);
  const refreshBadgeTimerRef = useRef<number | null>(null);

  const [localLiveApps, setLocalLiveApps] = useState<MembershipApplication[] | null>(() => {
    const propApprovedCount = Array.isArray(propApplications)
      ? propApplications.filter(isApprovedMemberRecord).length
      : 0;
    const cached = getCachedApprovedMembersSync();
    if (cached && cached.length >= propApprovedCount) {
      return cached;
    }
    return Array.isArray(propApplications) && propApplications.length > 0 ? propApplications : null;
  });

  // Only sync parent propApplications when parent genuinely holds newer approved records
  useEffect(() => {
    if (!Array.isArray(propApplications) || propApplications.length === 0) return;
    const incomingApprovedCount = propApplications.filter(isApprovedMemberRecord).length;
    if (incomingApprovedCount === 0) return;

    setLocalLiveApps((prev) => {
      if (!prev || prev.length === 0) return propApplications;
      const currentApprovedCount = prev.filter(isApprovedMemberRecord).length;
      return incomingApprovedCount >= currentApprovedCount ? propApplications : prev;
    });
  }, [propApplications]);

  const [hasLiveDirectory, setHasLiveDirectory] = useState<boolean>(() => hasLiveApprovedDirectoryLoaded());
  const [latestKnownCount, setLatestKnownCount] = useState<number | null>(() => {
    if (typeof registeredMembersCount === 'number' && registeredMembersCount > 0) {
      return registeredMembersCount;
    }
    return getCachedRegisteredMembersCountSync();
  });

  useEffect(() => {
    if (typeof registeredMembersCount === 'number' && registeredMembersCount > 0) {
      setLatestKnownCount(registeredMembersCount);
    }
  }, [registeredMembersCount]);

  // Initial mount + global approved-list sync (deduplicated network request)
  useEffect(() => {
    let isMounted = true;

    // Lightweight instant count endpoint (~100ms) ensures latest count appears immediately
    getRegisteredMembersCountOncePerSession()
      .then((count) => {
        if (isMounted && typeof count === 'number' && count > 0) {
          setLatestKnownCount(count);
        }
      })
      .catch(() => {});

    const loadApprovedApps = async () => {
      try {
        const fresh = await fetchApprovedMembersCached(false);
        if (isMounted && Array.isArray(fresh)) {
          setLocalLiveApps(fresh);
          setHasLiveDirectory(true);
          setLatestKnownCount(fresh.length);
        }
      } catch (err) {
        console.warn('Approved members fetch error:', err);
      }
    };

    const handleGlobalSync = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (isMounted && Array.isArray(customEvent.detail)) {
        setLocalLiveApps(customEvent.detail);
        setHasLiveDirectory(true);
        setLatestKnownCount(customEvent.detail.length);
      }
    };

    window.addEventListener('mahasangh_approved_updated', handleGlobalSync);
    loadApprovedApps();

    return () => {
      isMounted = false;
      window.removeEventListener('mahasangh_approved_updated', handleGlobalSync);
      if (refreshBadgeTimerRef.current) {
        window.clearTimeout(refreshBadgeTimerRef.current);
      }
    };
  }, []);

  // Reset rendered window cleanly when filter/sort changes
  useEffect(() => {
    setVisibleLimit(INITIAL_VISIBLE_ROWS);
  }, [searchTerm, selectedDistrict, selectedTaluka, sortOrder]);

  // Fast single-flight manual refresh bypassing browser & localStorage cache
  const handleManualRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    setRefreshSucceeded(false);
    try {
      const freshPromise = fetchApprovedMembersCached(true);
      const [fresh] = await Promise.all([
        freshPromise,
        onRefreshFromFirebase ? Promise.resolve(onRefreshFromFirebase()).catch(() => {}) : Promise.resolve(),
      ]);
      if (Array.isArray(fresh)) {
        setLocalLiveApps(fresh);
        setHasLiveDirectory(true);
        setLatestKnownCount(fresh.length);
        setRefreshSucceeded(true);
        if (refreshBadgeTimerRef.current) {
          window.clearTimeout(refreshBadgeTimerRef.current);
        }
        refreshBadgeTimerRef.current = window.setTimeout(() => {
          setRefreshSucceeded(false);
        }, 4000);
      }
    } catch (err) {
      console.warn('Approved directory refresh error:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  const activeApplications = localLiveApps || propApplications || [];

  // Filter and sort real approved members in memory
  const allRegisteredMembers: RegisteredMemberItem[] = useMemo(
    () => buildRegisteredMemberItems(activeApplications, sortOrder),
    [activeApplications, sortOrder]
  );

  // Available talukas dynamically populated based on selectedDistrict
  const availableTalukas = useMemo(() => {
    if (!selectedDistrict) return [];
    const trimmed = selectedDistrict.trim();
    let officialList: string[] = [];

    if (DISTRICT_TALUKAS_MAP[trimmed]) {
      officialList = DISTRICT_TALUKAS_MAP[trimmed];
    } else {
      const alt1 = trimmed.replace('शी', 'शि');
      const alt2 = trimmed.replace('शि', 'शी');
      if (DISTRICT_TALUKAS_MAP[alt1]) {
        officialList = DISTRICT_TALUKAS_MAP[alt1];
      } else if (DISTRICT_TALUKAS_MAP[alt2]) {
        officialList = DISTRICT_TALUKAS_MAP[alt2];
      } else {
        for (const [dKey, list] of Object.entries(DISTRICT_TALUKAS_MAP)) {
          if (dKey.includes(trimmed) || trimmed.includes(dKey)) {
            officialList = list;
            break;
          }
        }
      }
    }

    const merged: string[] = [];
    const seen = new Set<string>();
    for (const t of officialList) {
      const clean = t.trim();
      if (clean && !seen.has(clean.toLowerCase())) {
        seen.add(clean.toLowerCase());
        merged.push(clean);
      }
    }
    for (const m of allRegisteredMembers) {
      if (m.district === selectedDistrict && m.taluka && m.taluka !== '-') {
        const clean = m.taluka.trim();
        if (clean && !seen.has(clean.toLowerCase())) {
          seen.add(clean.toLowerCase());
          merged.push(clean);
        }
      }
    }
    return merged;
  }, [selectedDistrict, allRegisteredMembers]);

  // Client-side filtering over complete dataset in memory
  const filteredMembers = useMemo(() => {
    let result = allRegisteredMembers;

    if (selectedDistrict) {
      result = result.filter((m) => m.district === selectedDistrict);
    }

    if (selectedDistrict && selectedTaluka) {
      const targetTaluka = selectedTaluka.trim().toLowerCase();
      result = result.filter((m) => (m.taluka || '').trim().toLowerCase() === targetTaluka);
    }

    if (searchTerm.trim()) {
      const q = toEnglishDigits(searchTerm.trim().toLowerCase());
      const qDigits = q.replace(/\D/g, '');

      result = result.filter((m) => {
        const nameMatch = m.fullName.toLowerCase().includes(q);
        const talukaMatch = m.taluka.toLowerCase().includes(q);
        const centerMatch = m.centerName && m.centerName.toLowerCase().includes(q);
        const districtMatch = m.district.toLowerCase().includes(q);
        const memberNoMatch = m.memberNumber.toLowerCase().includes(q);
        const srNoMatch = qDigits && String(m.srNo) === qDigits;
        return nameMatch || talukaMatch || centerMatch || districtMatch || memberNoMatch || srNoMatch;
      });
    }

    return result;
  }, [allRegisteredMembers, selectedDistrict, selectedTaluka, searchTerm]);

  const visibleMembers = useMemo(
    () => filteredMembers.slice(0, visibleLimit),
    [filteredMembers, visibleLimit]
  );

  const handleTableScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (visibleLimit >= filteredMembers.length) return;
    const el = e.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 240) {
      setVisibleLimit((prev) => Math.min(filteredMembers.length, prev + LOAD_MORE_STEP));
    }
  };

  const hasActiveFilter = Boolean(selectedDistrict || selectedTaluka || searchTerm.trim());
  const displayedTotalCount = hasLiveDirectory
    ? allRegisteredMembers.length
    : Math.max(allRegisteredMembers.length, latestKnownCount ?? 0);
  const displayedFilteredCount = hasActiveFilter ? filteredMembers.length : displayedTotalCount;

  return (
    <div className="mss-glossy-card rounded-2xl border border-[#E2E8F0] overflow-hidden mb-3.5 sm:mb-8">
      {/* Institutional Header Bar */}
      <div className="mss-sapphire-showcase px-3.5 py-3 sm:px-5 sm:py-4 flex flex-col md:flex-row md:items-center justify-between gap-2 sm:gap-3 border-b-2 border-[#EA580C]">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <span className="w-8 h-8 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
            <Users className="w-4 h-4 text-white" />
          </span>
          <div>
            <h2 className="font-serifDevanagari text-lg sm:text-2xl font-bold text-[#1E293B] leading-snug">
              नोंदणीकृत अधिकृत सदस्य यादी
            </h2>
          </div>
        </div>

        {/* Total Count Metadata & Instant Manual Refresh */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 self-start md:self-auto text-xs sm:text-sm">
          <div className="text-[#334155] font-medium tabular-nums flex items-center gap-2">
            <span>
              एकूण मंजूर सदस्य:{' '}
              <strong className="text-[#C2410C] font-mono text-base font-extrabold">
                {displayedTotalCount}
              </strong>
            </span>
            {refreshSucceeded && (
              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold text-xs">
                <Check className="w-3.5 h-3.5" />
                ताजी झाली
              </span>
            )}
          </div>
          <span className="text-[#E2E8F0]" aria-hidden="true">|</span>
          <button
            type="button"
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            title="ताजी मंजूर आकडेवारी लोड करा"
            className="bg-white/85 hover:bg-white transition-colors text-[#1E293B] px-3 py-1.5 rounded-lg border border-[#EA580C]/60 text-xs sm:text-sm font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-60 shadow-2xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'ताजी होत आहे...' : 'यादी ताजी करा'}</span>
          </button>
        </div>
      </div>

      {/* Filter, Sort and Search Bar (In-Memory) */}
      <div className="p-2.5 sm:p-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2 sm:gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#1E40AF] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="सदस्य नाव, सदस्य क्र. किंवा तालुक्याने शोधा..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-sm sm:text-[15px] pl-9 pr-8 py-2 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#1E40AF] text-[#1E293B] placeholder:text-[#64748B] transition-colors"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1E293B] text-sm font-bold cursor-pointer"
              aria-label="शोध रिकामा करा"
            >
              ✕
            </button>
          )}
        </div>

        {/* District, Dependent Taluka & Sort Selector */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="relative w-full sm:w-44">
            <Filter className="w-3.5 h-3.5 text-[#1E40AF] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="जिल्हा निवडा"
              value={selectedDistrict}
              onChange={(e) => {
                setSelectedDistrict(e.target.value);
                setSelectedTaluka('');
              }}
              className="w-full text-sm sm:text-[15px] pl-8 pr-3 py-2 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#1E40AF] text-[#1E293B] appearance-none cursor-pointer"
            >
              <option value="">सर्व जिल्हे ({displayedTotalCount})</option>
              {MAHARASHTRA_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="relative w-full sm:w-48">
            <MapPin className="w-3.5 h-3.5 text-[#1E40AF] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="तालुका निवडा"
              value={selectedTaluka}
              disabled={!selectedDistrict}
              onChange={(e) => setSelectedTaluka(e.target.value)}
              className={`w-full text-sm sm:text-[15px] pl-8 pr-3 py-2 border rounded-lg focus:outline-none focus:border-[#1E40AF] appearance-none transition-colors ${
                selectedDistrict
                  ? 'bg-white border-[#E2E8F0] text-[#1E293B] cursor-pointer'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] cursor-not-allowed'
              }`}
            >
              <option value="">
                {selectedDistrict ? 'सर्व तालुके (संपूर्ण जिल्हा)' : 'तालुका (आधी जिल्हा निवडा)'}
              </option>
              {availableTalukas.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="relative w-full sm:w-44">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#1E40AF] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="यादीचा क्रम निवडा"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as DirectorySortOrder)}
              className="w-full text-sm sm:text-[15px] pl-8 pr-3 py-2 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#1E40AF] appearance-none cursor-pointer font-semibold text-[#1E293B]"
            >
              <option value="asc">क्र. 1 पासून यादी</option>
              <option value="desc">नवीन सदस्य प्रथम</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bold Count Summary Strip Right Below Filter Bar */}
      <div className="px-2.5 py-2 sm:px-4 sm:py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2 mss-sapphire-showcase px-3 py-1.5 rounded-lg">
            <span className="text-xs sm:text-sm font-bold text-[#1E293B]">
              {hasActiveFilter
                ? `${[selectedDistrict, selectedTaluka].filter(Boolean).join(' • ') || 'शोध निकाल'} (दाखवले):`
                : 'दाखवले:'}
            </span>
            <span className="font-mono tabular-nums text-base sm:text-lg font-extrabold text-[#C2410C]">
              {displayedFilteredCount}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 bg-white border border-[#E2E8F0] text-[#1E293B] px-3 py-1.5 rounded-lg shadow-2xs">
            <span className="text-xs sm:text-sm font-bold text-[#64748B]">
              एकूण मंजूर सदस्य:
            </span>
            <span className="font-mono tabular-nums text-base sm:text-lg font-extrabold text-[#1E293B]">
              {displayedTotalCount}
            </span>
          </div>
        </div>

        {(selectedDistrict || selectedTaluka || searchTerm.trim()) && (
          <button
            type="button"
            onClick={() => {
              setSelectedDistrict('');
              setSelectedTaluka('');
              setSearchTerm('');
            }}
            className="text-xs sm:text-sm font-bold text-[#1E40AF] hover:text-[#1E293B] bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            ✕ फिल्टर काढा
          </button>
        )}
      </div>

      {/* Visible Vertical & Horizontal Scrollbars, Progressive DOM Render for 60 FPS Mobile Speed */}
      {filteredMembers.length > 0 ? (
        <div
          tabIndex={0}
          onScroll={handleTableScroll}
          aria-label="नोंदणीकृत सदस्य यादी उभी व आडवी स्क्रोल करा"
          className="max-h-[440px] overflow-x-scroll overflow-y-scroll relative bg-white focus:outline-none focus:ring-1 focus:ring-[#1E40AF]/30 touch-auto"
          style={{
            scrollbarGutter: 'stable',
            touchAction: 'pan-x pan-y',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          <table className="w-full text-left border-collapse min-w-[680px]">
            {/* Sticky Header */}
            <thead className="sticky top-0 z-10 bg-[#F8FAFC] text-[#1E293B] border-b border-[#E2E8F0]">
              <tr className="text-sm font-extrabold">
                <th scope="col" className="py-2.5 px-3 text-center w-20 bg-[#F8FAFC] border-r border-[#E2E8F0]">
                  अनु. क्र.
                </th>
                <th scope="col" className="py-2.5 px-4 w-48 bg-[#F8FAFC] border-r border-[#E2E8F0]">
                  सदस्य क्रमांक
                </th>
                <th scope="col" className="py-2.5 px-4 bg-[#F8FAFC] border-r border-[#E2E8F0]">
                  सदस्य नाव व पद
                </th>
                <th scope="col" className="py-2.5 px-3 w-40 bg-[#F8FAFC] border-r border-[#E2E8F0]">
                  तालुका / केंद्र
                </th>
                <th scope="col" className="py-2.5 px-4 w-36 bg-[#F8FAFC]">
                  जिल्हा
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[14.5px] sm:text-base text-[#1E293B]">
              {visibleMembers.map((member, idx) => (
                <tr
                  key={member.id || member.memberNumber}
                  className={`transition-colors hover:bg-[#F8FAFC]/80 ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'
                  }`}
                >
                  {/* Column 1: अनु. क्रमांक */}
                  <td className="py-2.5 px-3 text-center font-mono tabular-nums font-bold text-[#64748B] border-r border-[#E2E8F0]">
                    {member.srNo}
                  </td>

                  {/* Column 2: सदस्य क्रमांक */}
                  <td className="py-2.5 px-4 font-mono tabular-nums font-extrabold text-[#1E40AF] border-r border-[#E2E8F0]">
                    {member.memberNumber}
                  </td>

                  {/* Column 3: सदस्य नाव व पद */}
                  <td className="py-2.5 px-4 font-medium text-[#1E293B] border-r border-[#E2E8F0]">
                    <div className="font-serifDevanagari font-extrabold text-[15px] sm:text-base text-[#1E293B] leading-tight">
                      {member.fullName}
                    </div>
                    {member.designation && (
                      <span className="text-xs sm:text-sm text-[#64748B] font-semibold block mt-0.5">
                        {member.designation}
                      </span>
                    )}
                  </td>

                  {/* Column 4: तालुका व केंद्र */}
                  <td className="py-2.5 px-3 text-[#334155] border-r border-[#E2E8F0]">
                    <span className="font-bold text-[#1E293B]">
                      {member.taluka || '-'}
                    </span>
                    {member.centerName && (
                      <span className="text-xs sm:text-sm text-[#64748B] block mt-0.5">
                        केंद्र: {member.centerName}
                      </span>
                    )}
                  </td>

                  {/* Column 5: जिल्हा */}
                  <td className="py-2.5 px-4 font-bold text-[#1E293B]">
                    {member.district || '-'}
                  </td>
                </tr>
              ))}
              {visibleLimit < filteredMembers.length && (
                <tr>
                  <td colSpan={5} className="py-3 px-4 text-center bg-[#F8FAFC]">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleLimit((prev) => Math.min(filteredMembers.length, prev + LOAD_MORE_STEP))
                      }
                      className="text-xs sm:text-sm font-bold text-[#1E40AF] hover:underline cursor-pointer"
                    >
                      आणखी सदस्य पहा ({filteredMembers.length - visibleLimit} उर्वरित) ↓
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="py-12 px-4 text-center text-[#64748B] text-[14.5px] bg-white">
          <Users className="w-7 h-7 text-[#1E40AF]/50 mx-auto mb-2" />
          <p className="font-extrabold text-[#1E293B] text-base">
            {searchTerm || selectedDistrict || selectedTaluka
              ? 'शोध निकषांनुसार कोणताही सदस्य आढळला नाही'
              : 'नोंदणीकृत सदस्य यादी तपासली जात आहे...'}
          </p>
          <p className="text-[#64748B] mt-1 max-w-sm mx-auto">
            {searchTerm || selectedDistrict || selectedTaluka
              ? 'कृपया शोध शब्द, जिल्हा किंवा तालुका फिल्टर बदलून पुन्हा प्रयत्न करा.'
              : 'कृपया अर्जाची स्थिती तपासा किंवा काही वेळाने पुन्हा पहा.'}
          </p>
        </div>
      )}

      {/* Frame Footer with Clean Guidance */}
      <div className="bg-[#F8FAFC] px-3 py-2.5 sm:px-4 sm:py-3 border-t border-[#E2E8F0] text-xs sm:text-sm text-[#64748B]">
        <div className="font-semibold text-[#334155]">
          टीप: उभी व आडवी स्क्रोल बार वापरून (किंवा मोबाईलवर स्क्रीन डावी-उजवी सरकवून) संपूर्ण तपशील पाहता येईल.
        </div>
      </div>
    </div>
  );
};
