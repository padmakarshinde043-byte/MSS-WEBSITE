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
        className="bg-white rounded-xl border border-[#E7E5E4] hover:border-[#D97706] shadow-2xs hover:shadow-md transition-all flex flex-col items-center p-2 sm:p-3.5 text-center group overflow-hidden"
      >
        <div className="w-full h-36 sm:h-60 lg:h-64 bg-[#FDFBF7] flex items-center justify-center mb-1.5 sm:mb-3 rounded-lg overflow-hidden border border-[#E7E5E4] group-hover:border-[#D97706] transition-colors relative shrink-0">
          {resolvedPhoto ? (
            <img
              src={resolvedPhoto}
              alt={leader.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#64748B] bg-[#FDFBF7]">
              <ImageIcon className="w-8 h-8 sm:w-9 sm:h-9 opacity-45" />
              <span className="text-[11px] sm:text-xs font-semibold mt-1 text-[#475569]">फोटो उपलब्ध नाही</span>
            </div>
          )}
        </div>

        <div className="flex-1 w-full space-y-0.5 flex flex-col justify-center">
          <h3 className="font-serifDevanagari text-[14px] sm:text-lg font-bold text-[#0F172A] leading-tight group-hover:text-[#B45309] transition-colors">
            {leader.name}
          </h3>
          <p className="text-xs sm:text-base font-bold text-[#B45309] tracking-wide leading-tight">
            {leader.role}
          </p>
          {leader.region && leader.region !== '.' && (
            <p className="text-[11.5px] sm:text-sm font-medium text-[#475569] leading-tight">
              {leader.region}
            </p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="mss-theme-canvas pt-2 pb-4 sm:pt-4 sm:pb-10 text-[#0F172A]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 mb-2.5 sm:mb-4">
        <div className="border-b border-[#E7E5E4] pb-2 sm:pb-3">
          <span className="text-[11px] sm:text-sm uppercase tracking-widest font-bold text-[#B45309]">
            मार्गदर्शन व कायदेशीर सल्ला
          </span>
          <h1 className="font-serifDevanagari text-lg sm:text-2xl md:text-3xl font-extrabold text-[#0F172A] mt-0.5">
            राज्य सल्लागार मंडळ
          </h1>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 space-y-3 sm:space-y-8">
        {/* 1. कायदेविषयक सल्लागार */}
        <section className="bg-white p-2.5 sm:p-8 rounded-xl sm:rounded-2xl border border-[#E7E5E4] shadow-xs">
          <div className="pb-2 mb-2.5 sm:pb-4 sm:mb-6 border-b border-[#E7E5E4] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0F172A] text-[#F5D38E] flex items-center justify-center shrink-0">
                <Scale className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h2 className="font-serifDevanagari text-base sm:text-2xl font-bold text-[#0F172A]">
                  कायदेविषयक सल्लागार
                </h2>
                <p className="text-xs sm:text-sm text-[#475569]">
                  मराठा सेवा संघ महाराष्ट्र राज्यचे कायदेशीर व संवैधानिक सल्लागार
                </p>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#B45309] tabular-nums">
              एकूण: {legalAdvisors.length}
            </span>
          </div>

          {legalAdvisors.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-5">
              {legalAdvisors.map((leader) => renderPersonCard(leader))}
            </div>
          ) : (
            <div className="py-6 sm:py-10 text-center text-[#475569] text-sm sm:text-base bg-[#FDFBF7] rounded-xl border border-dashed border-[#E7E5E4]">
              कायदेविषयक सल्लागार माहिती अद्ययावत केली जात आहे.
            </div>
          )}
        </section>

        {/* 2. राज्य सल्लागार */}
        <section className="bg-white p-2.5 sm:p-8 rounded-xl sm:rounded-2xl border border-[#E7E5E4] shadow-xs">
          <div className="pb-2 mb-2.5 sm:pb-4 sm:mb-6 border-b border-[#E7E5E4] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#FDFBF7] text-[#B45309] flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h2 className="font-serifDevanagari text-base sm:text-2xl font-bold text-[#0F172A]">
                  राज्य सल्लागार
                </h2>
                <p className="text-xs sm:text-sm text-[#475569]">
                  मराठा सेवा संघ महाराष्ट्र राज्यचे सन्माननीय मार्गदर्शक व राज्य सल्लागार
                </p>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#B45309] tabular-nums">
              एकूण: {margdarshakList.length}
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-5">
            {margdarshakList.map((leader) => renderPersonCard(leader))}
          </div>
        </section>
      </div>
    </div>
  );
};
