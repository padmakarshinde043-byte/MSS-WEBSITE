import React, { useState, useEffect } from 'react';
import { Eye, Users } from 'lucide-react';
import { ORG_DETAILS } from '../data/mahasanghData';
import { getVisitorCountsOncePerSession, getTodayISTString, getMsUntilNextISTMidnight, VisitorStats } from '../firebase';

interface FooterProps {
  setCurrentTab?: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab }) => {
  const [visitorStats, setVisitorStats] = useState<VisitorStats>(() => {
    try {
      localStorage.removeItem('mhs_visitor_stats_v1');
      localStorage.removeItem('mhs_visitor_stats');
      localStorage.removeItem('mhs_real_visit_count_v5');
      const todayStr = getTodayISTString();
      const raw = localStorage.getItem('mhs_real_visit_count_v6');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.total === 'number') {
          return {
            today: parsed.date === todayStr && typeof parsed.today === 'number' ? Math.max(parsed.today, 1) : 1,
            total: parsed.total,
          };
        }
      }
    } catch {
      // fallback
    }
    return { today: 1, total: 5155 };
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
    <footer className="bg-white border-t border-[#E7E5E4] text-[#0F172A] text-xs">
      {/* Subtle Top Warm Saffron Hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#D97706]/25 via-[#D97706] to-[#F97316]/40" />

      <div className="py-5">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Authorized Copyright Line */}
          <div className="text-center md:text-left text-[#0F172A] text-xs sm:text-sm font-bold">
            © 2026 {ORG_DETAILS.name}. सर्व हक्क राखीव.
          </div>

          {/* Technical Assistance & Web Creation Credit */}
          <div className="text-center text-[#475569] text-[11px] sm:text-xs font-medium">
            तांत्रिक सहाय्य व वेब निर्मिती:{' '}
            <span className="text-[#0F172A] font-bold">
              श्री. पदमाकर चंद्रकांत शिंदे
            </span>
          </div>

          {/* Clean Light-Mode Visitor Counter */}
          <div className="flex items-center gap-2.5 bg-[#FDFBF7] px-3 py-1.5 rounded-lg border border-[#E7E5E4] text-[11px] sm:text-xs">
            <div className="flex items-center gap-1.5 text-[#475569] font-semibold">
              <Eye className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
              <span>आजच्या भेटी:</span>
              <span className="font-mono tabular-nums text-[#0F172A] font-bold">
                {visitorStats.today.toLocaleString('en-IN')}
              </span>
            </div>

            <span className="text-[#CBD5E1]">|</span>

            <div className="flex items-center gap-1.5 text-[#475569] font-semibold">
              <Users className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
              <span>एकूण भेटी:</span>
              <span className="font-mono tabular-nums text-[#B45309] font-bold">
                {visitorStats.total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* Non-Government Entity Disclaimer & Privacy Policy Link */}
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mt-3 pt-3 border-t border-[#F1EFEA] text-[11px] text-[#64748B] leading-snug flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-center md:text-left font-normal">
            <strong className="text-[#334155]">Disclaimer:</strong> हे संकेतस्थळ कोणत्याही शासकीय संस्थेचे किंवा महाराष्ट्र शासनाचे प्रतिनिधित्व करत नसून हे नोंदणीकृत सामाजिक संघटनेचे (मराठा सेवा संघ महाराष्ट्र राज्य) माहिती पोर्टल आहे.
          </p>
          {setCurrentTab && (
            <button
              type="button"
              onClick={() => {
                setCurrentTab('privacy');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#B45309] hover:text-[#D97706] underline font-semibold cursor-pointer shrink-0 transition-colors"
            >
              Privacy &amp; Disclaimer Policy
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};
