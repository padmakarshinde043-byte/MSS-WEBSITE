import React from 'react';
import { Scale, Compass, Image as ImageIcon } from 'lucide-react';
import {
  Leader,
  DEFAULT_AUTHORITATIVE_LEADERS,
  DEFAULT_MARGDARSHAK_SEED,
  isValidLeaderRecord,
  isLegalAdvisorLeader,
  isMargdarshakLeader,
} from '../data/mahasanghData';
import { fetchDynamicLeaders } from '../services/rkFirebaseService';
import { useFounderPhoto, DEFAULT_FOUNDER_PHOTO } from '../utils/founderPhoto';
import { resolvePublicUrl } from '../utils/publicUrl';
import { MarathaMehraabCrest, MarathaSectionDivider } from './MarathaHeritageMotifs';

const DYNAMIC_LEADERSHIP_STORAGE_KEY = 'mss_dynamic_leadership_v2';

export const AdvisoryBoardTab: React.FC = () => {
  const { photoSrc: founderPhotoSrc } = useFounderPhoto();
  const [allLeaders, setAllLeaders] = React.useState<Leader[]>(() => {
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

  const loadLeaders = async (force = false) => {
    try {
      const remoteLeaders = await fetchDynamicLeaders(force);
      if (remoteLeaders && remoteLeaders.length > 0) {
        setAllLeaders(remoteLeaders);
        localStorage.setItem(DYNAMIC_LEADERSHIP_STORAGE_KEY, JSON.stringify(remoteLeaders));
      }
    } catch (e) {
      console.warn('Error loading advisory board leaders:', e);
    }
  };

  React.useEffect(() => {
    loadLeaders(false);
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
    window.addEventListener('mahasangh_leadership_updated', onUpdated);
    return () => window.removeEventListener('mahasangh_leadership_updated', onUpdated);
  }, []);

  const legalAdvisors = allLeaders.filter(
    (l) => isLegalAdvisorLeader(l) && isValidLeaderRecord(l)
  );

  const dbMargdarshak = allLeaders.filter((l) => isMargdarshakLeader(l));
  const margdarshakList = dbMargdarshak.length > 0 ? dbMargdarshak : DEFAULT_MARGDARSHAK_SEED;

  const renderPersonCard = (leader: Leader) => {
    const resolvedPhoto =
      leader.photo === DEFAULT_FOUNDER_PHOTO ||
      leader.photo === '/mss-founder-avatar.svg' ||
      leader.name.includes('पुरुषोत्तम')
        ? founderPhotoSrc
        : leader.photo
          ? resolvePublicUrl(leader.photo)
          : leader.photo;
    return (
      <div
        key={(leader.id || leader.name) + (leader.region || '')}
        className="mss-glossy-card rounded-2xl hover:border-[#DB2777] transition-all flex flex-col items-center p-2.5 sm:p-3.5 text-center group overflow-hidden"
      >
        <div className="w-full h-36 sm:h-60 lg:h-64 bg-white flex items-center justify-center mb-2 sm:mb-3 rounded-xl overflow-hidden border border-[#F5CFC7] group-hover:border-[#DB2777] transition-colors relative shrink-0">
          {resolvedPhoto ? (
            <img
              src={resolvedPhoto}
              alt={leader.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#7D4C5D] bg-[#FFF7F2]">
              <ImageIcon className="w-8 h-8 sm:w-9 sm:h-9 opacity-45 text-[#BE185D]" />
              <span className="text-xs sm:text-sm font-semibold mt-1 text-[#7D4C5D]">फोटो उपलब्ध नाही</span>
            </div>
          )}
        </div>

        <div className="flex-1 w-full space-y-0.5 flex flex-col justify-center">
          <h3 className="font-serifDevanagari text-[15px] sm:text-lg font-extrabold text-[#3A0E1E] leading-tight group-hover:text-[#BE185D] transition-colors">
            {leader.name}
          </h3>
          <p className="text-[13px] sm:text-base font-bold text-[#BE185D] tracking-wide leading-tight">
            {leader.role}
          </p>
          {leader.region && leader.region !== '.' && (
            <p className="text-xs sm:text-sm font-medium text-[#7D4C5D] leading-tight">
              {leader.region}
            </p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="mss-theme-canvas pt-2.5 pb-5 sm:pt-5 sm:pb-12 text-[#3A0E1E]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 mb-3 sm:mb-6">
        <div className="mss-sapphire-showcase rounded-2xl p-3.5 sm:p-6 relative overflow-hidden">
          <MarathaMehraabCrest />
          <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#C2410C] block mt-2">
            मार्गदर्शन व कायदेशीर सल्ला
          </span>
          <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] mt-0.5">
            राज्य सल्लागार मंडळ
          </h1>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 space-y-3.5 sm:space-y-8">
        {/* 1. कायदेविषयक सल्लागार */}
        <section className="mss-glossy-card p-3 sm:p-8 rounded-2xl">
          <div className="pb-2.5 mb-3 sm:pb-4 sm:mb-6 border-b border-[#F5CFC7] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#3A0E1E]">
                  कायदेविषयक सल्लागार
                </h2>
                <p className="text-xs sm:text-sm text-[#7D4C5D]">
                  मराठा सेवा संघ महाराष्ट्र राज्यचे कायदेशीर व संवैधानिक सल्लागार
                </p>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#BE185D] bg-[#FDF2F8] border border-[#F9A8D4] px-3 py-1 rounded-lg tabular-nums">
              एकूण: {legalAdvisors.length}
            </span>
          </div>

          {legalAdvisors.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
              {legalAdvisors.map((leader) => renderPersonCard(leader))}
            </div>
          ) : (
            <div className="py-6 sm:py-10 text-center text-[#7D4C5D] text-sm sm:text-base mss-glossy-blue rounded-xl border border-dashed border-[#F5CFC7]">
              कायदेविषयक सल्लागार माहिती अद्ययावत केली जात आहे.
            </div>
          )}
        </section>

        <MarathaSectionDivider />

        {/* 2. राज्य सल्लागार */}
        <section className="mss-glossy-card p-3 sm:p-8 rounded-2xl">
          <div className="pb-2.5 mb-3 sm:pb-4 sm:mb-6 border-b border-[#F5CFC7] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#3A0E1E]">
                  राज्य सल्लागार
                </h2>
                <p className="text-xs sm:text-sm text-[#7D4C5D]">
                  मराठा सेवा संघ महाराष्ट्र राज्यचे सन्माननीय मार्गदर्शक व राज्य सल्लागार
                </p>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-3 py-1 rounded-lg tabular-nums">
              एकूण: {margdarshakList.length}
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {margdarshakList.map((leader) => renderPersonCard(leader))}
          </div>
        </section>
      </div>
    </div>
  );
};
