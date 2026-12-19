import React, { useState, useEffect } from 'react';
import { Smartphone, X, Download } from 'lucide-react';

interface AppAnnouncementBarProps {
  onDownloadClick: () => void;
}

const DISMISS_KEY = 'mss_app_banner_dismissed_v1';

export const AppAnnouncementBar: React.FC<AppAnnouncementBarProps> = ({ onDownloadClick }) => {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      if (dismissed) {
        sessionStorage.setItem(DISMISS_KEY, '1');
      }
    } catch {
      // ignore storage restrictions
    }
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className="bg-[#0F172A] text-white border-b border-slate-800 relative z-40">
      <div className="max-w-[1320px] mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-4 text-xs sm:text-[13px]">
        <div className="flex items-center gap-2 min-w-0">
          <Smartphone className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
          <p className="truncate sm:whitespace-normal font-medium text-slate-100 leading-snug">
            अधिकृत मोबाईल ॲप आता उपलब्ध! सदस्यत्व नोंदणी आणि ताज्या घडामोडींसाठी डाउनलोड करा.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDownloadClick}
            className="inline-flex items-center gap-1.5 bg-[#EA580C] hover:bg-[#C2410C] text-white font-semibold text-xs px-3 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>डाउनलोड करा</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="सूचना बंद करा"
            className="p-1 text-slate-400 hover:text-white rounded transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
