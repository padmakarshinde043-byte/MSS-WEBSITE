import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Bell,
  Calendar,
  CreditCard,
  Download,
  ExternalLink,
  Smartphone,
  Users,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { resolvePublicUrl } from '../utils/publicUrl';
import { RevealOnScroll, triggerButtonRipple } from '../utils/animations';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=org.marathasewasangh.twa';
const APP_QR_TARGET_URL = 'https://marathasewasangh.org/';

const APP_FEATURES = [
  {
    Icon: CreditCard,
    title: 'डिजिटल ओळखपत्र',
    description: 'मंजूर सदस्यांसाठी त्वरित PDF व QR डिजिटल ओळखपत्र मोबाईलमध्ये जतन करा.',
  },
  {
    Icon: Bell,
    title: 'त्वरित नोटिफिकेशन्स',
    description: 'अधिकृत परिपत्रके, घोषणा व महत्त्वाच्या सूचना थेट मोबाईलवर मिळवा.',
  },
  {
    Icon: Calendar,
    title: 'कार्यक्रम अपडेट्स',
    description: 'जिजाऊ जन्मोत्सव, राज्य अधिवेशने व प्रबोधन उपक्रमांची वेळेवर माहिती.',
  },
  {
    Icon: Users,
    title: 'पदाधिकारी निर्देशिका',
    description: 'राष्ट्रीय, केंद्रीय, विभागीय व जिल्हाध्यक्षांची अद्ययावत यादी एका टॅपवर.',
  },
] as const;

export const MobileAppSection: React.FC = () => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [showIOSModal, setShowIOSModal] = useState(false);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(APP_QR_TARGET_URL, {
      width: 180,
      margin: 1,
      color: {
        dark: '#0F172A',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        // silent fallback if canvas unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  const handleGooglePlayClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerButtonRipple(e);
    if (isInstallable) {
      install();
      return;
    }
    window.open(PLAY_STORE_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="mobile-app-download"
      className="py-5 sm:py-14 px-2.5 sm:px-6 mss-sapphire-showcase border-y border-[#2563EB]/30 relative overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy, 4 Key Features, Store Buttons & QR Code */}
          <RevealOnScroll className="lg:col-span-7 space-y-3 sm:space-y-6">
            <div>
              <span className="text-xs sm:text-[14.5px] font-bold text-[#FDE68A] tracking-wide">
                अधिकृत Android व Web मोबाईल ॲप
              </span>
              <h2 className="font-serifDevanagari text-[22px] sm:text-3xl md:text-4xl font-extrabold text-white mt-0.5 sm:mt-1.5 leading-tight [text-wrap:balance]">
                मराठा सेवा संघ आता आपल्या मोबाईलवर
              </h2>
              <p className="text-[14.5px] sm:text-[17px] text-slate-200 mt-1.5 sm:mt-3 leading-snug sm:leading-relaxed max-w-2xl">
                ऑनलाईन सदस्यत्व नोंदणी, डिजिटल ओळखपत्र, सर्व पदाधिकारी निर्देशिका आणि ताज्या घडामोडींच्या सूचना एकाच जलद व सुरक्षित ॲपमध्ये मिळवा.
              </p>
            </div>

            {/* 4 Key Glossy Translucent App Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
              {APP_FEATURES.map(({ Icon, title, description }) => (
                <div
                  key={title}
                  className="bg-white/10 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] rounded-2xl p-3 sm:p-4 hover:border-[#FBBF24]/60 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-[15px] sm:text-[16.5px] text-white leading-snug">
                        {title}
                      </h3>
                      <p className="text-[13.5px] sm:text-[14.5px] text-slate-200 mt-0.5 sm:mt-1 leading-snug sm:leading-relaxed">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Store Buttons + Live Scannable QR Code */}
            <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={handleGooglePlayClick}
                  className="mss-btn-saffron inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl text-[13.5px] sm:text-[15px] font-extrabold cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>
                    {isInstallable
                      ? 'ॲप इन्स्टॉल करा (Android)'
                      : isInstalled
                        ? 'Google Play वर पहा'
                        : 'Google Play Store'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setShowIOSModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl text-[13.5px] sm:text-[15px] font-bold bg-[#163D7A] hover:bg-[#1E4F9D] text-white border border-[#60A5FA]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Smartphone className="w-4 h-4 text-[#FDE68A] shrink-0" />
                  <span>App Store / iPhone</span>
                </button>
              </div>

              {/* Scannable Glossy White QR Card */}
              <div className="flex items-center gap-3 mss-glossy-card text-[#091D42] rounded-2xl p-2.5 pr-4 w-fit shadow-lg">
                <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-white border border-[#CFE0FA] flex items-center justify-center shrink-0">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="मराठा सेवा संघ मोबाईल ॲप QR कोड"
                      width="64"
                      height="64"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-[#091D42]" />
                  )}
                </div>
                <div className="text-left">
                  <p className="text-[13.5px] font-extrabold text-[#091D42] leading-tight">
                    QR स्कॅन करा
                  </p>
                  <p className="text-xs text-[#253858] mt-0.5 leading-snug">
                    मोबाईल कॅमेऱ्याने थेट ॲप उघडा
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Column: Interactive 3D Mobile App Mockup */}
          <RevealOnScroll delayMs={120} className="lg:col-span-5 flex justify-center">
            <div className="mss-phone-stage py-1 sm:py-4">
              <div className="mss-phone-3d relative w-[268px] sm:w-[290px] rounded-[36px] bg-[#06132B] p-3 border-[4px] border-[#2563EB]/45 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.65)]">
                {/* Speaker notch */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-2.5 w-20 h-4 rounded-full bg-[#030B1A] flex items-center justify-center"
                >
                  <span className="w-8 h-1 rounded-full bg-[#1E3A6E]" />
                </div>

                {/* Inner Screen Preview */}
                <div className="rounded-[24px] overflow-hidden bg-[#FBF5EA] text-[#091D42] border border-[#CFE0FA]">
                  {/* Mock App Header */}
                  <div className="bg-gradient-to-r from-[#091D42] to-[#143F80] text-white px-3.5 py-2.5 border-b border-[#FBBF24]/50 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={resolvePublicUrl('/mss-logo.svg')}
                        alt="मराठा सेवा संघ"
                        width="28"
                        height="28"
                        className="w-7 h-7 rounded-lg bg-[#F8D200] border border-[#FBBF24] object-contain shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-extrabold text-white truncate leading-tight">
                          मराठा सेवा संघ
                        </p>
                        <p className="text-[9px] font-semibold text-[#FDE68A] leading-tight">
                          महाराष्ट्र राज्य
                        </p>
                      </div>
                    </div>
                    <Bell className="w-4 h-4 text-[#FBBF24] shrink-0" />
                  </div>

                  {/* Mock Digital ID Card Preview */}
                  <div className="p-3 space-y-2.5">
                    <div className="rounded-xl mss-sapphire-showcase text-white p-3 shadow-md">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/15">
                        <span className="text-[9px] font-bold text-[#FDE68A] tracking-wide">
                          डिजिटल सदस्यत्व ओळखपत्र
                        </span>
                        <span className="text-[9px] font-mono text-slate-200">
                          EST. 1990
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 mt-2.5">
                        <div className="w-10 h-10 rounded-xl mss-icon-amber flex items-center justify-center font-extrabold text-xs shrink-0">
                          MSS
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-white truncate">
                            नोंदणीकृत अधिकृत सदस्य
                          </p>
                          <p className="text-[9px] text-slate-200 truncate">
                            QR पडताळणीयुक्त ओळखपत्र
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Mock Notification Card */}
                    <div className="rounded-xl mss-glossy-card p-2.5">
                      <p className="text-[9px] font-bold text-[#1D54A6]">ताजी सूचना</p>
                      <p className="text-[10.5px] font-bold text-[#091D42] mt-0.5 leading-snug">
                        राज्यस्तरीय कार्यक्रम व बैठकीची अधिकृत घोषणा
                      </p>
                    </div>

                    {/* Mock Quick Action Grid */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl mss-glossy-amber p-2 text-center">
                        <Users className="w-4 h-4 text-[#B45309] mx-auto" />
                        <p className="text-[9.5px] font-bold text-[#091D42] mt-1">
                          सर्व पदाधिकारी
                        </p>
                      </div>
                      <div className="rounded-xl mss-glossy-blue p-2 text-center">
                        <Calendar className="w-4 h-4 text-[#1D54A6] mx-auto" />
                        <p className="text-[9.5px] font-bold text-[#091D42] mt-1">
                          बातम्या व अपडेट्स
                        </p>
                      </div>
                    </div>

                    {/* Mock Bottom Tab Strip */}
                    <div className="pt-2 border-t border-[#DBE4F0] grid grid-cols-4 gap-1 text-center text-[8.5px] font-semibold text-[#4B5E7C]">
                      <span className="text-[#133B76] font-extrabold">मुख्य</span>
                      <span>पदाधिकारी</span>
                      <span>सदस्यत्व</span>
                      <span>संपर्क</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>

      {/* iPhone / App Store Web-App Guide Modal */}
      {showIOSModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="iPhone वर ॲप कसे जोडावे"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#081A3B]/70 p-4"
          onClick={() => setShowIOSModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl mss-glossy-card text-[#091D42] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="font-serifDevanagari text-lg font-extrabold text-[#081A3B]">
                iPhone / iPad वर ॲप जोडा
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                aria-label="बंद करा"
                className="p-1.5 rounded-lg text-[#4B5E7C] hover:text-[#081A3B] hover:bg-[#EAF2FF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="space-y-2 text-[14.5px] text-[#253858] list-decimal list-inside leading-relaxed">
              <li>Safari ब्राऊझरच्या तळाशी असलेले <strong>Share</strong> बटण दाबा.</li>
              <li>खाली स्क्रोल करून <strong>Add to Home Screen</strong> निवडा.</li>
              <li>उजव्या कोपऱ्यातील <strong>Add</strong> दाबा — ॲप थेट होम स्क्रीनवर येईल.</li>
            </ol>
            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                className="flex-1 mss-btn-royal-blue font-bold py-2.5 rounded-xl text-sm cursor-pointer"
              >
                ठीक आहे
              </button>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#CFE0FA] bg-[#F4F8FF] text-xs font-bold text-[#133B76] hover:bg-[#EAF2FF]"
              >
                <span>Play Store</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
