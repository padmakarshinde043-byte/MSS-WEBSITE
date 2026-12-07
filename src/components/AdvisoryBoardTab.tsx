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
        className="bg-white rounded-xl border border-[#DFC8A2] hover:border-[#9E3C16] shadow-2xs hover:shadow-md transition-all flex flex-col items-center p-3.5 text-center group overflow-hidden"
      >
        <div className="w-full h-48 sm:h-60 lg:h-64 bg-[#FAF2E3] flex items-center justify-center mb-3 rounded-lg overflow-hidden border border-[#DFC8A2] group-hover:border-[#9E3C16] transition-colors relative shrink-0">
          {resolvedPhoto ? (
            <img
              src={resolvedPhoto}
              alt={leader.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#8B6A50] bg-[#FAF2E3]">
              <ImageIcon className="w-9 h-9 opacity-45" />
              <span className="text-xs font-semibold mt-1.5 text-[#6B4332]">फोटो उपलब्ध नाही</span>
            </div>
          )}
        </div>

        <div className="flex-1 w-full space-y-1 flex flex-col justify-center">
          <h3 className="font-serifDevanagari text-base sm:text-lg font-bold text-[#4A0E0E] leading-snug group-hover:text-[#8C2D19] transition-colors">
            {leader.name}
          </h3>
          <p className="text-sm sm:text-base font-bold text-[#9E3C16] tracking-wide">
            {leader.role}
          </p>
          {leader.region && leader.region !== '.' && (
            <p className="text-sm font-medium text-[#6B4332]">
              {leader.region}
            </p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="mss-theme-canvas pt-4 pb-10 text-[#351410]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mb-4">
        <div className="border-b border-[#DFC8A2] pb-3">
          <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#9E3C16]">
            मार्गदर्शन व कायदेशीर सल्ला
          </span>
          <h1 className="font-serifDevanagari text-xl sm:text-2xl md:text-3xl font-extrabold text-[#4A0E0E] mt-0.5">
            राज्य सल्लागार मंडळ
          </h1>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
        {/* १. कायदेविषयक सल्लागार */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#DFC8A2] shadow-xs">
          <div className="pb-4 mb-6 border-b border-[#DFC8A2] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#4A0E0E] text-[#F5D38E] flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#4A0E0E]">
                  कायदेविषयक सल्लागार
                </h2>
                <p className="text-sm text-[#6B4332]">
                  मराठा सेवा संघ महाराष्ट्र राज्यचे कायदेशीर व संवैधानिक सल्लागार
                </p>
              </div>
            </div>
            <span className="text-sm font-semibold text-[#8C2D19] tabular-nums">
              एकूण: {legalAdvisors.length}
            </span>
          </div>

          {legalAdvisors.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {legalAdvisors.map((leader) => renderPersonCard(leader))}
            </div>
          ) : (
            <div className="py-10 text-center text-[#6B4332] text-sm sm:text-base bg-[#FDFBF7] rounded-xl border border-dashed border-[#D4BA92]">
              कायदेविषयक सल्लागार माहिती अद्ययावत केली जात आहे.
            </div>
          )}
        </section>

        {/* २. राज्य सल्लागार */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#DFC8A2] shadow-xs">
          <div className="pb-4 mb-6 border-b border-[#DFC8A2] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#FAF2E3] text-[#8C2D19] flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#4A0E0E]">
                  राज्य सल्लागार
                </h2>
                <p className="text-sm text-[#6B4332]">
                  मराठा सेवा संघ महाराष्ट्र राज्यचे सन्माननीय मार्गदर्शक व राज्य सल्लागार
                </p>
              </div>
            </div>
            <span className="text-sm font-semibold text-[#8C2D19] tabular-nums">
              एकूण: {margdarshakList.length}
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {margdarshakList.map((leader) => renderPersonCard(leader))}
          </div>
        </section>
      </div>
    </div>
  );
};
