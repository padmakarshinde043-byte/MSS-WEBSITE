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

export const Footer: React.FC<FooterProps> = () => {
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

  return (
    <footer className="mss-royal-footer border-t border-[#FDBA74]">
      {/* Light Glossy Saffron-Amber Trim Line */}
      <div className="h-[3.5px] w-full bg-gradient-to-r from-[#FB923C] via-[#FBBF24] to-[#FB923C]" />

      <div className="max-w-[1240px] mx-auto px-3 sm:px-6 py-5 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 pb-4 sm:pb-7 border-b border-[#BFDBFE] items-start">
          {/* Organization Identity */}
          <div className="md:col-span-8 space-y-2.5">
            <div className="flex items-center gap-3">
              <img
                src={resolvePublicUrl('/mss-logo.svg')}
                alt="मराठा सेवा संघ अधिकृत मानचिन्ह"
                width="44"
                height="44"
                className="w-11 h-11 rounded-xl bg-[#F8D200] border border-[#F97316] object-contain shrink-0 shadow-sm"
              />
              <div>
                <p className="font-serifDevanagari text-[17px] sm:text-xl font-extrabold text-[#0E3066] leading-tight">
                  {ORG_DETAILS.name}
                </p>
                <p className="text-[13px] sm:text-sm text-[#C2410C] font-bold mt-0.5">
                  स्थापना 1 सप्टेंबर 1990 · अकोला
                </p>
              </div>
            </div>
            <p className="text-[13.5px] sm:text-[15px] text-[#254A84] leading-relaxed max-w-2xl">
              शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीद्वारे व 34 कक्षांच्या माध्यमातून बहुजन हिताय - बहुजन सुखाय कार्य करणारी नोंदणीकृत सामाजिक संघटना.
            </p>
            <div className="flex items-start gap-2 text-[13px] sm:text-sm text-[#1E3F74] font-medium pt-0.5">
              <ShieldCheck className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
              <span>नोंदणी क्र. {ORG_DETAILS.registrationShort}</span>
            </div>
            <div className="flex items-start gap-2 text-[13px] sm:text-sm text-[#1E3F74] font-medium">
              <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
              <span>सिव्हिल लाईन्स परिसर, मुख्यालय अकोला, महाराष्ट्र - 444001</span>
            </div>
          </div>

          {/* Live Visitor Counters */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-sm sm:text-[15px] font-extrabold text-[#C2410C]">पोर्टल आकडेवारी</h3>
            <div className="bg-white/90 border border-[#FDBA74] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_6px_18px_-10px_rgba(59,130,246,0.2)] rounded-2xl p-3 sm:p-4 space-y-2.5 sm:space-y-3">
              <div className="flex items-center justify-between gap-2 text-sm sm:text-[15px]">
                <span className="flex items-center gap-2 text-[#1E3F74] font-semibold">
                  <Eye className="w-4 h-4 text-[#2563EB] shrink-0" />
                  आजच्या भेटी
                </span>
                <span className="font-mono tabular-nums font-extrabold text-[#0E3066]">
                  {visitorStats.today.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="h-px bg-[#DBEAFE]" />
              <div className="flex items-center justify-between gap-2 text-sm sm:text-[15px]">
                <span className="flex items-center gap-2 text-[#1E3F74] font-semibold">
                  <Users className="w-4 h-4 text-[#EA580C] shrink-0" />
                  एकूण भेटी
                </span>
                <span className="font-mono tabular-nums font-extrabold text-[#C2410C]">
                  {visitorStats.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-4 sm:pt-5 space-y-2 text-[13px] sm:text-sm text-[#254A84]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2">
            <p className="text-[#0E3066] font-bold text-center md:text-left">
              © 2026 {ORG_DETAILS.name}. सर्व हक्क राखीव.
            </p>
            <p className="text-center md:text-right">
              तांत्रिक सहाय्य व वेब निर्मिती:{' '}
              <span className="text-[#C2410C] font-bold">श्री. पदमाकर चंद्रकांत शिंदे</span>
            </p>
          </div>
          <p className="text-xs sm:text-[13px] text-[#3B598A] leading-relaxed text-center md:text-left">
            <strong className="text-[#0E3066]">Disclaimer:</strong> हे संकेतस्थळ कोणत्याही शासकीय संस्थेचे किंवा महाराष्ट्र शासनाचे प्रतिनिधित्व करत नसून हे नोंदणीकृत सामाजिक संघटनेचे (मराठा सेवा संघ महाराष्ट्र राज्य) अधिकृत माहिती पोर्टल आहे.
          </p>
        </div>
      </div>
    </footer>
  );
};
