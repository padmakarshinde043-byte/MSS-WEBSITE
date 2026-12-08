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
    emptyText: string;
  }
> = {
  state: {
    eyebrow: 'राज्य नेतृत्व व कार्यकारिणी',
    pageTitle: 'राज्य नेतृत्व',
    subtitle: 'मराठा सेवा संघ महाराष्ट्र राज्य - राज्य कार्यकारिणी',
    sectionTitle: 'राज्य कार्यकारिणी',
    emptyText: 'राज्य कार्यकारिणीचे पदाधिकारी लवकरच जोडले जातील.',
  },
  women: {
    eyebrow: 'जिजाऊ ब्रिगेड / महिला आघाडी राज्य नेतृत्व',
    pageTitle: 'महिला आघाडी',
    subtitle: 'मराठा सेवा संघ महाराष्ट्र राज्य - जिजाऊ ब्रिगेड / महिला आघाडी राज्य कार्यकारिणी',
    sectionTitle: 'जिजाऊ ब्रिगेड / महिला आघाडी राज्य कार्यकारिणी',
    emptyText: 'महिला आघाडी राज्य कार्यकारिणीचे पदाधिकारी लवकरच जोडले जातील.',
  },
  division: {
    eyebrow: 'विभागीय नेतृत्व व समन्वय',
    pageTitle: 'विभाग नेतृत्व',
    subtitle: 'मराठा सेवा संघ महाराष्ट्र राज्य - विभागीय कार्यकारिणी व समन्वयक',
    sectionTitle: 'विभागीय कार्यकारिणी',
    emptyText: 'विभागीय कार्यकारिणीचे पदाधिकारी लवकरच जोडले जातील.',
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
        className="bg-white rounded-xl border border-[#E7E5E4] shadow-2xs hover:shadow-md hover:border-[#D97706] transition-all flex flex-col items-center p-3.5 text-center group overflow-hidden"
      >
        <div className="w-full aspect-[4/4.2] bg-[#FDFBF7] flex items-center justify-center mb-3 rounded-lg overflow-hidden border border-[#E7E5E4] group-hover:border-[#D97706] transition-all relative shrink-0">
          {resolvedPhoto ? (
            <img
              src={resolvedPhoto}
              alt={leader.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#64748B] bg-[#FDFBF7]">
              <ImageIcon className="w-8 h-8 opacity-50" />
              <span className="text-[10px] font-bold mt-1 text-[#475569]">फोटो नाही</span>
            </div>
          )}
        </div>

        <div className="flex-1 w-full space-y-1 flex flex-col justify-center">
          <h5 className="font-serifDevanagari text-base sm:text-lg font-bold text-[#0F172A] leading-snug group-hover:text-[#B45309] transition-colors">
            {leader.name}
          </h5>
          <p className="text-sm sm:text-base font-bold text-[#B45309] tracking-wide">
            {leader.role}
          </p>
          <p className="text-sm sm:text-base font-semibold text-[#475569]">
            {leader.region}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="mss-theme-canvas pt-4 pb-10 text-[#0F172A] mhs-tab-enter">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mb-4">
        <div className="border-b border-[#E7E5E4] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#B45309]">
              {meta.eyebrow}
            </span>
            <h1 className="font-serifDevanagari text-xl sm:text-2xl md:text-3xl font-extrabold text-[#0F172A] mt-0.5">
              {meta.pageTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              setCurrentTab('district_leadership');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
          >
            जिल्हा पदाधिकारी पहा →
          </button>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <section className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E7E5E4] shadow-xs">
          <div className="mb-6 flex items-center justify-between pb-3 border-b border-[#E7E5E4]">
            <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0F172A]">
              {meta.sectionTitle}
            </h3>
            <span className="text-xs sm:text-sm text-[#475569] font-bold">
              एकूण: <strong className="font-mono tabular-nums text-[#B45309]">{sectionLeaders.length}</strong>
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {sectionLeaders.length > 0 ? (
              sectionLeaders.map((leader) => renderLeaderCard(leader))
            ) : (
              <div className="col-span-full py-8 text-center text-sm sm:text-base text-[#475569]">
                {meta.emptyText}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
