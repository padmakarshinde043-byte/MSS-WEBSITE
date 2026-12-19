import React, { useState, useEffect } from 'react';
import { Eye, MapPin, ShieldCheck, Users } from 'lucide-react';
import { ORG_DETAILS } from '../data/mahasanghData';
import {
  getVisitorCountsOncePerSession,
  getTodayISTString,
  getMsUntilNextISTMidnight,
  VisitorStats,
} from '../firebase';
import { resolvePublicUrl } from '../utils/publicUrl';

interface FooterProps {
  setCurrentTab?: (tab: string) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'मुख्यपृष्ठ' },
  { id: 'about', label: 'आमच्याबद्दल' },
  { id: 'founder_profile', label: 'संस्थापक' },
  { id: 'office_bearers', label: 'सर्व पदाधिकारी' },
  { id: 'news', label: 'बातम्या' },
  { id: 'membership', label: 'सदस्यत्व नोंदणी' },
  { id: 'contact', label: 'संपर्क' },
  { id: 'privacy', label: 'Privacy Policy' },
] as const;

export const Footer: React.FC<FooterProps> = ({ setCurrentTab }) => {
  const [visitorStats, setVisitorStats] = useState<VisitorStats>(() => {
    try {
      localStorage.removeItem('mhs_visitor_stats_v1');
      localStorage.removeItem('mhs_visitor_stats');
      localStorage.removeItem('mhs_real_visit_count_v5');
      localStorage.removeItem('mhs_real_visit_count_v6');
      const todayStr = getTodayISTString();
      const raw = localStorage.getItem('mhs_real_visit_count_v7');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.total === 'number' && Number.isFinite(parsed.total)) {
          return {
            today:
              parsed.date === todayStr && typeof parsed.today === 'number'
                ? Math.max(parsed.today, 1)
                : 1,
            total: Math.max(parsed.total, 1),
          };
        }
      }
    } catch {
      // fallback
    }
    return { today: 1, total: 1 };
  });

  useEffect(() => {
    let isMounted = true;
    let activeDateStr = getTodayISTString();
    let midnightTimer: number | undefined;

    const syncStats = () => {
      activeDateStr = getTodayISTString();
      getVisitorCountsOncePerSession()
        .then((stats) => {
          if (isMounted) {
            setVisitorStats(stats);
          }
        })
        .catch((err) => {
          console.warn('Visitor counter init error:', err);
        });
    };

    const scheduleMidnightReset = () => {
      if (midnightTimer) window.clearTimeout(midnightTimer);
      midnightTimer = window.setTimeout(() => {
        if (!isMounted) return;
        const newDateStr = getTodayISTString();
        if (newDateStr !== activeDateStr) {
          activeDateStr = newDateStr;
          try {
            sessionStorage.removeItem('mhs_visit_synced_date_v7');
          } catch {}
          setVisitorStats((prev) => ({ ...prev, today: 1 }));
          if (document.visibilityState === 'visible') {
            syncStats();
          }
        }
        scheduleMidnightReset();
      }, getMsUntilNextISTMidnight());
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        const currentStr = getTodayISTString();
        if (currentStr !== activeDateStr) {
          setVisitorStats((prev) => ({ ...prev, today: 1 }));
          syncStats();
          scheduleMidnightReset();
        }
      }
    };

    const scheduleInitialSync = () => {
      const w = window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof w.requestIdleCallback === 'function') {
        const idleId = w.requestIdleCallback(() => {
          if (isMounted) syncStats();
        }, { timeout: 1800 });
        return () => w.cancelIdleCallback?.(idleId);
      }
      const timerId = window.setTimeout(() => {
        if (isMounted) syncStats();
      }, 1400);
      return () => window.clearTimeout(timerId);
    };

    const cancelInitialSync = scheduleInitialSync();
    scheduleMidnightReset();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      isMounted = false;
      cancelInitialSync();
      if (midnightTimer) window.clearTimeout(midnightTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const navigate = (tabId: string) => {
    if (setCurrentTab) {
      setCurrentTab(tabId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0F172A] text-slate-200 border-t border-slate-800 pb-20 lg:pb-0">
      {/* Royal Saffron Top Line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#C2410C]" />

      <div className="max-w-[1240px] mx-auto px-3 sm:px-6 py-7 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 pb-6 sm:pb-8 border-b border-slate-800">
          {/* Organization Identity */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={resolvePublicUrl('/mss-logo.svg')}
                alt="मराठा सेवा संघ अधिकृत मानचिन्ह"
                width="44"
                height="44"
                className="w-11 h-11 rounded-xl bg-[#F8D200] border border-[#EA580C] object-contain shrink-0"
              />
              <div>
                <p className="font-serifDevanagari text-lg font-extrabold text-white leading-tight">
                  {ORG_DETAILS.name}
                </p>
                <p className="text-xs text-[#FDBA74] font-semibold mt-0.5">
                  स्थापना 1 सप्टेंबर 1990 · अकोला
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीद्वारे व 34 कक्षांच्या माध्यमातून बहुजन हिताय - बहुजन सुखाय कार्य करणारी नोंदणीकृत सामाजिक संघटना.
            </p>
            <div className="flex items-start gap-2 text-xs text-slate-300 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
              <span>नोंदणी क्र. {ORG_DETAILS.registrationShort}</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
              <span>सिव्हिल लाईन्स परिसर, मुख्यालय अकोला, महाराष्ट्र - 444001</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white mb-3">महत्त्वाची पाने</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => navigate(link.id)}
                    className="text-slate-300 hover:text-[#FDBA74] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Live Visitor Counters */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white">पोर्टल आकडेवारी</h3>
            <div className="bg-[#1E293B] border border-slate-700/80 rounded-xl p-3 sm:p-4 space-y-2.5 sm:space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                  <Eye className="w-4 h-4 text-[#F97316] shrink-0" />
                  आजच्या भेटी
                </span>
                <span className="font-mono tabular-nums font-bold text-white">
                  {visitorStats.today.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="h-px bg-slate-700" />
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                  <Users className="w-4 h-4 text-[#F97316] shrink-0" />
                  एकूण भेटी
                </span>
                <span className="font-mono tabular-nums font-bold text-[#FDBA74]">
                  {visitorStats.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-6 space-y-2.5 text-xs text-slate-400">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2">
            <p className="text-slate-200 font-semibold text-center md:text-left">
              © 2026 {ORG_DETAILS.name}. सर्व हक्क राखीव.
            </p>
            <p className="text-center md:text-right">
              तांत्रिक सहाय्य व वेब निर्मिती:{' '}
              <span className="text-white font-semibold">श्री. पदमाकर चंद्रकांत शिंदे</span>
            </p>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed text-center md:text-left">
            <strong className="text-slate-200">Disclaimer:</strong> हे संकेतस्थळ कोणत्याही शासकीय संस्थेचे किंवा महाराष्ट्र शासनाचे प्रतिनिधित्व करत नसून हे नोंदणीकृत सामाजिक संघटनेचे (मराठा सेवा संघ महाराष्ट्र राज्य) अधिकृत माहिती पोर्टल आहे.
          </p>
        </div>
      </div>
    </footer>
  );
};
