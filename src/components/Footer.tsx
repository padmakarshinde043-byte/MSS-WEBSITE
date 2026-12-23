import React, { useState, useEffect } from 'react';
import { Eye, Smartphone, Users } from 'lucide-react';
import { ORG_DETAILS } from '../data/mahasanghData';
import {
  getVisitorCountsOncePerSession,
  getTodayISTString,
  getMsUntilNextISTMidnight,
  VisitorStats,
} from '../firebase';

interface FooterProps {
  setCurrentTab?: (tab: string) => void;
}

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

  return (
    <footer className="mss-royal-footer border-t-2 border-[#D99B26]/85 text-white">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-6 py-4 sm:py-5 text-center space-y-2">
        <p className="text-[13px] sm:text-sm font-bold text-white leading-snug">
          © 2026 {ORG_DETAILS.name}. सर्व हक्क राखीव.
        </p>

        <p className="text-xs sm:text-[13px] text-slate-200 leading-snug">
          तांत्रिक सहाय्य व वेब निर्मिती:{' '}
          <span className="text-[#F59E0B] font-bold">श्री. पदमाकर चंद्रकांत शिंदे</span>
        </p>

        <div className="pt-0.5 pb-0.5 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 bg-[#162854] border border-[#2C4375] px-3.5 py-1.5 rounded-full">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px]">
              <Eye className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
              <span className="font-bold text-[#F59E0B]">आजच्या भेटी:</span>
              <span className="bg-[#293D6B] text-white font-mono tabular-nums font-extrabold px-2 py-0.5 rounded-md">
                {visitorStats.today.toLocaleString('en-IN')}
              </span>
            </span>

            <span className="text-[#475569] text-xs" aria-hidden="true">|</span>

            <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px]">
              <Users className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
              <span className="font-bold text-[#34D399]">एकूण भेटी:</span>
              <span className="bg-white text-[#0E1F47] font-mono tabular-nums font-extrabold px-2.5 py-0.5 rounded-md">
                {visitorStats.total.toLocaleString('en-IN')}
              </span>
            </span>
          </div>
        </div>

        <p className="text-[11.5px] sm:text-xs text-slate-300 leading-relaxed max-w-2xl mx-auto">
          <strong className="text-[#F59E0B]">Disclaimer:</strong> हे संकेतस्थळ कोणत्याही शासकीय संस्थेचे किंवा महाराष्ट्र शासनाचे प्रतिनिधित्व करत नसून हे नोंदणीकृत सामाजिक संघटनेचे (मराठा सेवा संघ महाराष्ट्र राज्य) अधिकृत माहिती पोर्टल आहे.
        </p>

        <div className="pt-0.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-[13px]">
          <button
            type="button"
            onClick={() => {
              setCurrentTab?.('privacy');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-bold text-white underline underline-offset-4 decoration-white/80 hover:text-[#F59E0B] hover:decoration-[#F59E0B] transition-colors cursor-pointer"
          >
            Privacy &amp; Disclaimer Policy
          </button>
          <span className="text-slate-500 text-xs" aria-hidden="true">·</span>
          <a
            href="#android-app-link"
            onClick={(e) => {
              e.preventDefault();
              setCurrentTab?.('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 text-[11.5px] text-slate-300 hover:text-[#F59E0B] underline underline-offset-2 transition-colors"
            title="मराठा सेवा संघ अँड्रॉइड ॲप लिंक (लवकरच अपडेट होईल)"
          >
            <Smartphone className="w-3 h-3 shrink-0" />
            <span>अँड्रॉइड ॲप (लिंक लवकरच)</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
