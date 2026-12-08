import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall, useOnlineStatus } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="mss-btn-royal-crimson font-bold px-4 py-2.5 rounded-xl text-sm sm:text-base inline-flex items-center gap-2 cursor-pointer"
      >
        <Download className="w-4 h-4 text-[#F2D06B] relative z-10 shrink-0" />
        <span className="relative z-10 whitespace-nowrap">अ‍ॅप इन्स्टॉल करा</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="bg-white hover:bg-white text-[#0F172A] font-bold px-4 py-2.5 rounded-xl text-sm border border-[#D97706]/55 hover:border-[#D97706] transition-all inline-flex items-center gap-2 cursor-pointer shadow-xs"
        >
          <Smartphone className="w-4 h-4 text-[#B45309] shrink-0" />
          <span className="whitespace-nowrap">iPhone वर अ‍ॅप जोडा</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="iPhone वर अ‍ॅप कसे जोडावे"
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#2A0606]/70 backdrop-blur-[2px] p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl bg-white border border-[#D97706]/60 p-6 shadow-2xl text-[#0F172A]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-serifDevanagari text-lg font-extrabold text-[#0F172A]">
                  iPhone / iPad वर अ‍ॅप जोडा
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="बंद करा"
                  className="p-1.5 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#FDFBF7] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-2 text-sm text-[#334155] list-decimal list-inside leading-relaxed">
                <li>Safari ब्राऊझरच्या तळाशी असलेले <strong>Share</strong> बटण दाबा.</li>
                <li>खाली स्क्रोल करून <strong>Add to Home Screen</strong> निवडा.</li>
                <li>उजव्या कोपऱ्यातील <strong>Add</strong> दाबा — अ‍ॅप होम स्क्रीनवर येईल.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full mss-btn-royal-gold font-bold py-2.5 rounded-xl text-sm cursor-pointer"
              >
                <span className="relative z-10">ठीक आहे</span>
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-[90] flex items-center gap-2 rounded-xl bg-[#0F172A] border border-[#D97706]/70 px-3.5 py-2 text-xs font-bold text-[#FDFBF7] shadow-xl"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#F2D06B] shrink-0" />
      <span>ऑफलाइन मोड — जतन केलेली माहिती दिसत आहे</span>
    </div>
  );
};
