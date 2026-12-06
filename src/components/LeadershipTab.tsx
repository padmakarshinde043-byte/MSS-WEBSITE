import React, { useState, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import {
  Leader,
  DEFAULT_AUTHORITATIVE_LEADERS
} from '../data/mahasanghData';
import { fetchDynamicLeaders } from '../services/rkFirebaseService';
import { useFounderPhoto, DEFAULT_FOUNDER_PHOTO } from '../utils/founderPhoto';
import { resolvePublicUrl } from '../utils/publicUrl';

export type LeadershipSectionMode = 'state' | 'women' | 'division';

interface LeadershipTabProps {
  mode?: LeadershipSectionMode;
  setCurrentTab: (tab: string) => void;
}

const DYNAMIC_LEADERSHIP_STORAGE_KEY = 'mss_dynamic_leadership_v2';

const SECTION_META: Record<
  LeadershipSectionMode,
  {
    eyebrow: string;
    pageTitle: string;
    subtitle: string;
    sectionTitle: string;
    borderClass: string;
    badgeClass: string;
    emptyText: string;
  }
> = {
  state: {
    eyebrow: 'राज्य नेतृत्व व कार्यकारिणी',
    pageTitle: 'राज्य नेतृत्व',
    subtitle: 'मराठा सेवा संघ महाराष्ट्र राज्य - राज्य कार्यकारिणी',
    sectionTitle: 'राज्य कार्यकारिणी',
    borderClass: 'border-amber-600',
    badgeClass: 'bg-slate-100',
    emptyText: 'राज्य कार्यकारिणीचे पदाधिकारी लवकरच जोडले जातील. (आपण ॲडमिन पॅनलमधून नवीन पदाधिकारी जोडू शकता)',
  },
  women: {
    eyebrow: 'जिजाऊ ब्रिगेड / महिला आघाडी राज्य नेतृत्व',
    pageTitle: 'महिला आघाडी',
    subtitle: 'मराठा सेवा संघ महाराष्ट्र राज्य - जिजाऊ ब्रिगेड / महिला आघाडी राज्य कार्यकारिणी',
    sectionTitle: 'जिजाऊ ब्रिगेड / महिला आघाडी राज्य कार्यकारिणी',
    borderClass: 'border-rose-500',
    badgeClass: 'bg-rose-50',
    emptyText: 'महिला आघाडी राज्य कार्यकारिणीचे पदाधिकारी लवकरच जोडले जातील. (आपण ॲडमिन पॅनलमधून नवीन पदाधिकारी जोडू शकता)',
  },
  division: {
    eyebrow: 'विभागीय नेतृत्व व समन्वय',
    pageTitle: 'विभाग नेतृत्व',
    subtitle: 'मराठा सेवा संघ महाराष्ट्र राज्य - विभागीय कार्यकारिणी व समन्वयक',
    sectionTitle: 'विभागीय कार्यकारिणी',
    borderClass: 'border-blue-600',
    badgeClass: 'bg-blue-50',
    emptyText: 'विभागीय कार्यकारिणीचे पदाधिकारी लवकरच जोडले जातील. (आपण ॲडमिन पॅनलमधून नवीन पदाधिकारी जोडू शकता)',
  },
};

export const LeadershipTab: React.FC<LeadershipTabProps> = ({ mode = 'state', setCurrentTab }) => {
  const { photoSrc: founderPhotoSrc } = useFounderPhoto();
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

  const loadLeaders = async (force = false) => {
    try {
      const remoteLeaders = await fetchDynamicLeaders(force);
      if (remoteLeaders && remoteLeaders.length > 0) {
        setAllLeaders(remoteLeaders);
        localStorage.setItem(DYNAMIC_LEADERSHIP_STORAGE_KEY, JSON.stringify(remoteLeaders));
      }
    } catch (e) {
      console.warn('Error loading leaders from Firebase:', e);
    }
  };

  useEffect(() => {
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

  const sectionLeaders =
    mode === 'women'
      ? allLeaders.filter((l) => l.category === 'महिला आघाडी राज्य कार्यकारिणी')
      : mode === 'division'
        ? allLeaders.filter(
            (l) =>
              l.category === 'विभागीय समन्वयक' ||
              l.category === 'विभागीय कार्यकारिणी' ||
              l.category === 'division'
          )
        : allLeaders.filter(
            (l) => l.category === 'राज्य कार्यकारिणी' || l.category === 'state' || !l.category
          );

  const meta = SECTION_META[mode];

  const renderLeaderCard = (leader: Leader) => {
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
      className="bg-white rounded-xl border border-teal-200/80 shadow-sm hover:shadow-md hover:border-[#1B7A74] transition-all flex flex-col items-center p-3.5 text-center group overflow-hidden"
    >
      <div className="w-full aspect-[4/4.2] mss-theme-panel flex items-center justify-center mb-3 rounded-lg overflow-hidden border border-teal-200/70 group-hover:border-[#0B2545] transition-all relative shrink-0">
        {resolvedPhoto ? (
          <img
            src={resolvedPhoto}
            alt={leader.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-teal-600/50 mss-theme-panel">
            <ImageIcon className="w-8 h-8 opacity-50" />
            <span className="text-[10px] font-bold mt-1 text-[#36536E]">फोटो नाही</span>
          </div>
        )}
      </div>

      <div className="flex-1 w-full space-y-1 flex flex-col justify-center">
        <h5 className="font-serifDevanagari text-base sm:text-lg font-bold text-[#0B2545] leading-snug group-hover:text-[#156B65] transition-colors">
          {leader.name}
        </h5>
        <p className="text-sm sm:text-base font-bold text-[#156B65] tracking-wide">
          {leader.role}
        </p>
        <p className="text-sm sm:text-base font-semibold text-[#36536E]">
          {leader.region}
        </p>
      </div>
    </div>
    );
  };

  return (
    <div className="mss-theme-canvas pt-2 pb-8 text-[#0B2545] mhs-tab-enter">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mb-3">
        <div className="border-b border-teal-200/90 pb-2.5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#0B2545]">
              {meta.pageTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              setCurrentTab('district_leadership');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[#0B2545] hover:bg-[#143966] text-white font-black text-xs sm:text-sm border border-[#0B2545] shadow-xs transition-colors cursor-pointer"
          >
            जिल्हा पदाधिकारी पहा →
          </button>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <section className="bg-white/95 p-5 sm:p-6 rounded-2xl border border-teal-200/90 shadow-sm">
          <div className="mb-6 flex items-center justify-between pb-3 border-b border-teal-100">
            <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
              {meta.sectionTitle}
            </h3>
            <span className="text-xs sm:text-sm text-[#36536E] font-bold">
              एकूण: <strong className="font-mono tabular-nums text-[#156B65]">{sectionLeaders.length}</strong>
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {sectionLeaders.length > 0 ? (
              sectionLeaders.map((leader) => renderLeaderCard(leader))
            ) : (
              <div className="col-span-full py-8 text-center text-sm sm:text-base text-[#36536E]">
                {meta.emptyText}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
