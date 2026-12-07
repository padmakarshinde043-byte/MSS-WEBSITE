import React, { useState, useEffect, useMemo } from 'react';
import { Search, Image as ImageIcon, MapPin, Users } from 'lucide-react';
import {
  Leader,
  DEFAULT_AUTHORITATIVE_LEADERS,
  MAHARASHTRA_DISTRICTS,
} from '../data/mahasanghData';
import { MAHARASHTRA_34_DISTRICTS, OfficialMember } from '../data/rkMaharashtraData';
import { fetchDynamicLeaders, fetchOfficials } from '../services/rkFirebaseService';
import { matchesDistrictName, getOfficialsFromStorageSync } from '../utils/officialsCache';

interface DistrictLeadershipTabProps {
  setCurrentTab?: (tab: string) => void;
}

const DYNAMIC_LEADERSHIP_STORAGE_KEY = 'mss_dynamic_leadership_v2';

const ROW_GLOSSY_THEMES = [
  {
    card: 'bg-white border-[#DFC8A2] shadow-sm hover:border-[#9E3C16]/50',
    glossTop: 'from-[#FAF2E3]/60 via-transparent to-transparent',
    headerBg: 'bg-[#FAF2E3] border-[#DFC8A2] text-[#4A0E0E]',
    pinColor: 'text-[#9E3C16]',
    slotBg: 'bg-[#FDFBF7]/70 border-[#DFC8A2]',
    photoRing: 'ring-1 ring-[#D4BA92]',
    roleBadgeLeft: 'bg-[#4A0E0E] text-[#FFFDF9] border-[#4A0E0E]',
    roleBadgeRight: 'bg-[#FAF2E3] text-[#4A0E0E] border-[#D4BA92]',
    glowOrb: 'bg-[#C59B27]/10',
  },
  {
    card: 'bg-[#FFFDF9] border-[#DFC8A2] shadow-sm hover:border-[#9E3C16]/50',
    glossTop: 'from-[#F5ECDC]/60 via-transparent to-transparent',
    headerBg: 'bg-[#F5ECDC] border-[#DFC8A2] text-[#4A0E0E]',
    pinColor: 'text-[#8C2D19]',
    slotBg: 'bg-white border-[#DFC8A2]',
    photoRing: 'ring-1 ring-[#D4BA92]',
    roleBadgeLeft: 'bg-[#4A0E0E] text-[#FFFDF9] border-[#4A0E0E]',
    roleBadgeRight: 'bg-[#FAF2E3] text-[#4A0E0E] border-[#D4BA92]',
    glowOrb: 'bg-[#9E3C16]/8',
  },
] as const;

function normalizeDistrictPairKey(region?: string): string {
  const clean = (region || '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/जिल्हा/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return '';

  const phonetic = clean.replace(/ू/g, 'ु').replace(/ी/g, 'ि').toLowerCase();

  if (
    phonetic.includes('संभाजिनगर') ||
    phonetic.includes('औरंगाबाद') ||
    phonetic.includes('sambhajinagar') ||
    phonetic.includes('aurangabad')
  ) {
    return 'छत्रपती संभाजीनगर';
  }
  if (
    phonetic.includes('धाराशिव') ||
    phonetic.includes('उस्मानाबाद') ||
    phonetic.includes('dharashiv') ||
    phonetic.includes('osmanabad')
  ) {
    return 'धाराशिव';
  }
  if (
    phonetic.includes('अहिल्यानगर') ||
    phonetic.includes('अहमदनगर') ||
    phonetic.includes('ahilyanagar') ||
    phonetic.includes('ahmednagar')
  ) {
    return 'अहिल्यानगर';
  }
  if (phonetic.includes('सिंधुदुर्ग') || phonetic.includes('sindhudurg')) {
    return 'सिंधुदुर्ग';
  }
  if (phonetic.includes('वाशिम') || phonetic.includes('washim')) {
    return 'वाशीम';
  }
  if (phonetic.includes('बुलढाणा') || phonetic.includes('बुलडाणा') || phonetic.includes('buldhana') || phonetic.includes('buldana')) {
    return 'बुलढाणा';
  }

  const canonical = MAHARASHTRA_DISTRICTS.find((d) => {
    const dp = d.replace(/ू/g, 'ु').replace(/ी/g, 'ि').toLowerCase();
    return phonetic === dp || phonetic.includes(dp);
  });

  return canonical || clean;
}

function formatDistrictDisplayTitle(region?: string): string {
  const clean = (region || '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim();
  if (!clean) return 'जिल्हा';
  if (clean === 'अहमदनगर') return 'अहिल्यानगर (अहमदनगर)';
  return normalizeDistrictPairKey(clean) || clean;
}

function isPlaceholderLeaderName(name?: string): boolean {
  const clean = (name || '').trim();
  return !clean || clean === '-' || clean === '.' || clean === '0';
}

interface DistrictCapsuleRow {
  districtKey: string;
  districtTitle: string;
  president?: Leader;
  secretary?: Leader;
}

interface DistrictCardProps {
  row: DistrictCapsuleRow;
  theme: typeof ROW_GLOSSY_THEMES[number];
}

const DistrictCard: React.FC<DistrictCardProps> = React.memo(({ row, theme }) => {
  const pres = row.president;
  const sec = row.secretary;
  const hasPresName = pres && !isPlaceholderLeaderName(pres.name);
  const hasSecName = sec && !isPlaceholderLeaderName(sec.name);

  return (
    <article
      className={`relative rounded-3xl border backdrop-blur-xs p-4 sm:p-4.5 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl ${theme.card}`}
    >
      {/* Glossy specular top highlight */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b ${theme.glossTop} opacity-80`}
      />
      {/* Soft ambient gloss orb */}
      <div
        className={`pointer-events-none -right-8 -bottom-8 w-28 h-28 rounded-full blur-2xl absolute ${theme.glowOrb}`}
      />

      {/* Top District Header Banner */}
      <div
        className={`relative z-10 flex items-center justify-center gap-2 px-3 py-2 rounded-2xl border backdrop-blur-sm mb-3.5 shadow-inner ${theme.headerBg}`}
      >
        <MapPin className={`w-4 h-4 shrink-0 ${theme.pinColor}`} />
        <h2 className="font-serifDevanagari text-base sm:text-lg font-extrabold tracking-tight text-center leading-snug">
          {row.districtTitle}
        </h2>
      </div>

      {/* Dual Portrait Row: Left = जिल्हाध्यक्ष, Right = जिल्हा सरचिटणीस (Photo and Name only as requested) */}
      <div className="relative z-10 grid grid-cols-2 gap-3 items-stretch">
        {/* Left Slot: जिल्हाध्यक्ष */}
        <div
          className={`rounded-2xl border p-2.5 flex flex-col items-center text-center ${theme.slotBg}`}
        >
          <div
            className={`w-full aspect-[4/4.5] rounded-xl overflow-hidden bg-[#F5ECDC] mb-2.5 flex items-center justify-center shrink-0 ${theme.photoRing}`}
          >
            {pres?.photo ? (
              <img
                src={pres.photo}
                alt={hasPresName ? pres!.name : `${row.districtTitle} जिल्हाध्यक्ष`}
                className="w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-[#8B6A4E] bg-[#F5ECDC] px-1">
                <ImageIcon className="w-7 h-7 opacity-45" />
                <span className="text-[10px] font-bold mt-1 text-[#8B6A4E]">फोटो नाही</span>
              </div>
            )}
          </div>

          <div className="flex-1 w-full flex flex-col justify-between items-center gap-2 pt-0.5">
            <h3 className="w-full font-serifDevanagari text-[15px] sm:text-[17px] font-black text-[#351410] leading-snug tracking-normal break-words bg-white rounded-lg px-2 py-1.5 border border-[#DFC8A2]">
              {hasPresName ? pres!.name : '-'}
            </h3>
            <span
              className={`inline-block text-[11px] sm:text-xs font-extrabold px-2.5 py-0.5 rounded-md border ${theme.roleBadgeLeft}`}
            >
              जिल्हाध्यक्ष
            </span>
          </div>
        </div>

        {/* Right Slot: जिल्हा सरचिटणीस */}
        <div
          className={`rounded-2xl border p-2.5 flex flex-col items-center text-center ${theme.slotBg}`}
        >
          <div
            className={`w-full aspect-[4/4.5] rounded-xl overflow-hidden bg-[#F5ECDC] mb-2.5 flex items-center justify-center shrink-0 ${theme.photoRing}`}
          >
            {sec?.photo ? (
              <img
                src={sec.photo}
                alt={hasSecName ? sec!.name : `${row.districtTitle} जिल्हा सरचिटणीस`}
                className="w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-[#8B6A4E] bg-[#F5ECDC] px-1">
                <ImageIcon className="w-7 h-7 opacity-45" />
                <span className="text-[10px] font-bold mt-1 text-[#8B6A4E]">फोटो नाही</span>
              </div>
            )}
          </div>

          <div className="flex-1 w-full flex flex-col justify-between items-center gap-2 pt-0.5">
            <h3 className="w-full font-serifDevanagari text-[15px] sm:text-[17px] font-black text-[#351410] leading-snug tracking-normal break-words bg-white rounded-lg px-2 py-1.5 border border-[#DFC8A2]">
              {hasSecName ? sec!.name : '-'}
            </h3>
            <span
              className={`inline-block text-[11px] sm:text-xs font-extrabold px-2.5 py-0.5 rounded-md border ${theme.roleBadgeRight}`}
            >
              जिल्हा सरचिटणीस
            </span>
          </div>
        </div>
      </div>
    </article>
  );
});

DistrictCard.displayName = 'DistrictCard';

export const DistrictLeadershipTab: React.FC<DistrictLeadershipTabProps> = ({ setCurrentTab }) => {
  const [districtSearch, setDistrictSearch] = useState('');
  const [allLeaders, setAllLeaders] = useState<Leader[]>(() => {
    try {
      const stored = localStorage.getItem(DYNAMIC_LEADERSHIP_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {}
    return DEFAULT_AUTHORITATIVE_LEADERS;
  });

  const [officials, setOfficials] = useState<OfficialMember[]>(() => getOfficialsFromStorageSync());

  const loadLeaders = async (force = false) => {
    try {
      const remoteLeaders = await fetchDynamicLeaders(force);
      if (remoteLeaders && remoteLeaders.length > 0) {
        setAllLeaders(remoteLeaders);
        localStorage.setItem(DYNAMIC_LEADERSHIP_STORAGE_KEY, JSON.stringify(remoteLeaders));
      }
    } catch (e) {
      console.warn('Error loading district leaders:', e);
    }
  };

  const loadOfficials = async (force = false) => {
    try {
      const remoteOfficials = await fetchOfficials(force);
      if (Array.isArray(remoteOfficials)) {
        setOfficials(remoteOfficials);
      }
    } catch (e) {
      console.warn('Error loading district officials:', e);
    }
  };

  useEffect(() => {
    loadLeaders(false);
    loadOfficials(false);

    const onUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent)?.detail;
      if (Array.isArray(detail) && detail.length > 0) {
        setAllLeaders(detail);
        try {
          localStorage.setItem(DYNAMIC_LEADERSHIP_STORAGE_KEY, JSON.stringify(detail));
        } catch {}
      } else {
        loadLeaders(true);
      }
    };

    const onOfficialsUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent)?.detail;
      if (Array.isArray(detail)) {
        setOfficials(detail);
      } else {
        setOfficials(getOfficialsFromStorageSync());
        loadOfficials(true);
      }
    };

    window.addEventListener('mahasangh_leadership_updated', onUpdated);
    window.addEventListener('rk2026_officials_updated', onOfficialsUpdated as EventListener);
    window.addEventListener('storage', onOfficialsUpdated);

    return () => {
      window.removeEventListener('mahasangh_leadership_updated', onUpdated);
      window.removeEventListener('rk2026_officials_updated', onOfficialsUpdated as EventListener);
      window.removeEventListener('storage', onOfficialsUpdated);
    };
  }, []);

  const districtRows = useMemo<DistrictCapsuleRow[]>(() => {
    const cleanPostText = (raw?: string) =>
      (raw || '').replace(/\s+/g, '').replace(/[\u200B-\u200D\uFEFF]/g, '');

    const isDistrictPresidentPost = (raw?: string) => {
      const p = cleanPostText(raw);
      if (!p || p.includes('तालुका') || p.includes('महिला') || p.includes('उपाध्यक्ष') || p.includes('कार्याध्यक्ष')) {
        return false;
      }
      return p === 'जिल्हाध्यक्ष' || p === 'जिल्हाअध्यक्ष' || p.includes('जिल्हाध्यक्ष') || p.includes('जिल्हाअध्यक्ष');
    };

    const isDistrictSecretaryPost = (raw?: string) => {
      const p = cleanPostText(raw);
      if (!p || p.includes('तालुका') || p.includes('महिला')) {
        return false;
      }
      return p.includes('जिल्हासरचिटणीस') || p.includes('जिल्हासर्चिटणीस');
    };

    // 1. Officials from AppointmentsTab (जिल्हा पदाधिकारी) — full list including photos
    const officialLeaders: Leader[] = officials
      .filter((o) => isDistrictPresidentPost(o.appointedPost) || isDistrictSecretaryPost(o.appointedPost))
      .map((o, i) => {
        const fullName = `${o.salutation || ''} ${o.firstName || ''} ${o.middleName || ''} ${o.lastName || ''}`
          .replace(/\s+/g, ' ')
          .trim();
        const isSec = isDistrictSecretaryPost(o.appointedPost);
        const cat = isSec ? 'जिल्हा सरचिटणीस' : 'जिल्हा अध्यक्ष';
        return {
          id: o.id || `off-${i}`,
          name: fullName,
          role: o.appointedPost || cat,
          region: o.district || '',
          education: '',
          phone: o.mobile || '-',
          photo: o.photo || '',
          category: cat,
        };
      });

    const officialPresidents = officialLeaders.filter((l) => l.category === 'जिल्हा अध्यक्ष');
    const officialSecretaries = officialLeaders.filter((l) => l.category === 'जिल्हा सरचिटणीस');

    const leaderPresidents = allLeaders.filter((l) => {
      if (!l) return false;
      const cat = (l.category || '').trim();
      return cat === 'जिल्हा अध्यक्ष' || cat === 'district' || isDistrictPresidentPost(l.role);
    });

    const leaderSecretaries = allLeaders.filter((l) => {
      if (!l) return false;
      const cat = (l.category || '').trim();
      return cat === 'जिल्हा सरचिटणीस' || isDistrictSecretaryPost(l.role);
    });

    const matchesDist = (region: string | undefined, dist: string, distKey: string) =>
      matchesDistrictName(region, dist) ||
      matchesDistrictName(region, distKey) ||
      normalizeDistrictPairKey(region) === distKey;

    const pickBestForDistrict = (
      officialPool: Leader[],
      leaderPool: Leader[],
      dist: string,
      distKey: string
    ): Leader | undefined => {
      const officialMatches = officialPool.filter((l) => matchesDist(l.region, dist, distKey));
      const leaderMatches = leaderPool.filter((l) => matchesDist(l.region, dist, distKey));

      const bestOfficial =
        officialMatches.find((l) => !isPlaceholderLeaderName(l.name) && Boolean(l.photo)) ||
        officialMatches.find((l) => !isPlaceholderLeaderName(l.name));

      const bestLeader =
        leaderMatches.find((l) => !isPlaceholderLeaderName(l.name) && Boolean(l.photo)) ||
        leaderMatches.find((l) => !isPlaceholderLeaderName(l.name)) ||
        leaderMatches[0];

      if (bestOfficial) {
        if (!bestOfficial.photo && bestLeader?.photo) {
          return { ...bestOfficial, photo: bestLeader.photo };
        }
        return bestOfficial;
      }

      return bestLeader;
    };

    // Build strictly the exact 34 districts in the exact dropdown order of AppointmentsTab
    return MAHARASHTRA_34_DISTRICTS.map((dist) => {
      const distKey = normalizeDistrictPairKey(dist);
      const president = pickBestForDistrict(officialPresidents, leaderPresidents, dist, distKey);
      const secretary = pickBestForDistrict(officialSecretaries, leaderSecretaries, dist, distKey);

      return {
        districtKey: distKey,
        districtTitle: formatDistrictDisplayTitle(dist),
        president,
        secretary,
      };
    });
  }, [allLeaders, officials]);

  const filteredRows = useMemo(() => {
    const term = districtSearch.trim().toLowerCase();
    if (!term) return districtRows;
    return districtRows.filter((row) => {
      const distMatch =
        row.districtTitle.toLowerCase().includes(term) ||
        row.districtKey.toLowerCase().includes(term);
      const presMatch = (row.president?.name || '').toLowerCase().includes(term);
      const secMatch = (row.secretary?.name || '').toLowerCase().includes(term);
      return distMatch || presMatch || secMatch;
    });
  }, [districtRows, districtSearch]);

  return (
    <div className="bg-[#FDFBF7] pt-4 pb-10 text-[#351410] mhs-tab-enter">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mb-4">
        <div className="border-b border-[#DFC8A2] pb-3.5 flex flex-col lg:flex-row lg:items-end justify-between gap-3">
          <div>
            <h1 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#4A0E0E]">
              जिल्हा पदाधिकारी
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#8B6A4E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="जिल्हा किंवा नाव शोधा..."
                value={districtSearch}
                onChange={(e) => setDistrictSearch(e.target.value)}
                className="w-full text-sm pl-9 pr-3 py-2.5 border border-[#D4BA92] rounded-xl focus:outline-none focus:border-[#8C2D19] bg-white text-[#351410] placeholder:text-[#8B6A4E]"
              />
            </div>

            {setCurrentTab && (
              <button
                type="button"
                onClick={() => {
                  setCurrentTab('leadership');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2.5 rounded-xl bg-[#4A0E0E] hover:bg-[#8C2D19] text-[#FFFDF9] font-bold text-xs sm:text-sm border border-[#C59B27]/35 shadow-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                ← राज्य पदाधिकारी पहा
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        {/* Count Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 bg-white border border-[#DFC8A2] rounded-2xl px-4 py-3 shadow-sm">
          <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#4A0E0E]">
            <Users className="w-4 h-4 text-[#9E3C16] shrink-0" />
            <span>जिल्हाध्यक्ष व जिल्हा सरचिटणीस कार्यकारिणी</span>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-[#6B4332] bg-[#FAF2E3] border border-[#DFC8A2] px-3 py-1 rounded-md">
            एकूण जिल्हे: <strong className="font-mono text-[#4A0E0E]">{filteredRows.length}</strong>
          </span>
        </div>

        {filteredRows.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#DFC8A2] p-12 text-center text-[#6B4332] shadow-sm">
            कोणताही जिल्हा किंवा पदाधिकारी आढळला नाही.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredRows.map((row, idx) => {
              const rowIndex = Math.floor(idx / 3);
              const theme = ROW_GLOSSY_THEMES[rowIndex % ROW_GLOSSY_THEMES.length];
              return <DistrictCard key={row.districtKey + idx} row={row} theme={theme} />;
            })}
          </div>
        )}
      </div>
    </div>
  );
};
