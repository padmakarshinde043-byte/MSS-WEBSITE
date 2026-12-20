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
      className="py-3.5 sm:py-14 px-2 sm:px-6 bg-[#0F172A] text-white relative overflow-hidden"
    >
      {/* Subtle architectural saffron ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#EA580C]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#F97316]/10 blur-3xl"
      />

      <div className="max-w-[1240px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy, 4 Key Features, Store Buttons & QR Code */}
          <RevealOnScroll className="lg:col-span-7 space-y-2.5 sm:space-y-6">
            <div>
              <span className="text-[11px] sm:text-sm font-semibold text-[#FDBA74] tracking-wide">
                अधिकृत Android व Web मोबाईल ॲप
              </span>
              <h2 className="font-serifDevanagari text-xl sm:text-3xl md:text-4xl font-extrabold text-white mt-0.5 sm:mt-1.5 leading-tight [text-wrap:balance]">
                मराठा सेवा संघ आता आपल्या मोबाईलवर
              </h2>
              <p className="text-[13px] sm:text-base text-slate-300 mt-1.5 sm:mt-3 leading-snug sm:leading-relaxed max-w-2xl">
                ऑनलाईन सदस्यत्व नोंदणी, डिजिटल ओळखपत्र, सर्व पदाधिकारी निर्देशिका आणि ताज्या घडामोडींच्या सूचना एकाच जलद व सुरक्षित ॲपमध्ये मिळवा.
              </p>
            </div>

            {/* 4 Key App Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3.5">
              {APP_FEATURES.map(({ Icon, title, description }) => (
                <div
                  key={title}
                  className="bg-[#1E293B] border border-slate-700/80 rounded-xl p-2.5 sm:p-4 hover:border-[#EA580C]/60 transition-colors"
                >
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#EA580C]/15 text-[#FB923C] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-[13.5px] sm:text-[15px] text-white leading-snug">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-300 mt-0.5 sm:mt-1 leading-snug sm:leading-relaxed">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Store Buttons + Live Scannable QR Code */}
            <div className="pt-0.5 sm:pt-2 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={handleGooglePlayClick}
                  className="mss-btn-saffron inline-flex items-center gap-2 px-3.5 py-2 sm:px-5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold text-white cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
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
                  className="inline-flex items-center gap-2 px-3.5 py-2 sm:px-5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#1E293B] hover:bg-slate-700 text-white border border-slate-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FDBA74] shrink-0" />
                  <span>App Store / iPhone</span>
                </button>
              </div>

              {/* Scannable QR Card */}
              <div className="flex items-center gap-2.5 sm:gap-3 bg-white text-[#0F172A] rounded-xl p-2 pr-3 sm:p-2.5 sm:pr-4 w-fit shadow-lg">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="मराठा सेवा संघ मोबाईल ॲप QR कोड"
                      width="64"
                      height="64"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-[#0F172A]" />
                  )}
                </div>
                <div className="text-left">
                  <p className="text-xs font-extrabold text-[#0F172A] leading-tight">
                    QR स्कॅन करा
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                    मोबाईल कॅमेऱ्याने थेट ॲप उघडा
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Column: Interactive 3D Mobile App Mockup */}
          <RevealOnScroll delayMs={120} className="lg:col-span-5 flex justify-center">
            <div className="mss-phone-stage py-1 sm:py-4">
              <div className="mss-phone-3d relative w-[268px] sm:w-[290px] rounded-[36px] bg-slate-900 p-3 border-[4px] border-slate-700 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.65)]">
                {/* Speaker notch */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-2.5 w-20 h-4 rounded-full bg-slate-950 flex items-center justify-center"
                >
                  <span className="w-8 h-1 rounded-full bg-slate-800" />
                </div>

                {/* Inner Screen Preview */}
                <div className="rounded-[24px] overflow-hidden bg-[#FFFBF5] text-[#0F172A] border border-slate-200">
                  {/* Mock App Header */}
                  <div className="bg-white px-3.5 py-2.5 border-b border-slate-200 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={resolvePublicUrl('/mss-logo.svg')}
                        alt="मराठा सेवा संघ"
                        width="28"
                        height="28"
                        className="w-7 h-7 rounded-lg bg-[#F8D200] border border-[#EA580C]/50 object-contain shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-extrabold text-[#0F172A] truncate leading-tight">
                          मराठा सेवा संघ
                        </p>
                        <p className="text-[9px] font-semibold text-[#C2410C] leading-tight">
                          महाराष्ट्र राज्य
                        </p>
                      </div>
                    </div>
                    <Bell className="w-4 h-4 text-[#EA580C] shrink-0" />
                  </div>

                  {/* Mock Digital ID Card Preview */}
                  <div className="p-3 space-y-2.5">
                    <div className="rounded-xl bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white p-3 shadow-md">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/15">
                        <span className="text-[9px] font-bold text-[#FDBA74] tracking-wide">
                          डिजिटल सदस्यत्व ओळखपत्र
                        </span>
                        <span className="text-[9px] font-mono text-slate-300">
                          EST. 1990
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 mt-2.5">
                        <div className="w-10 h-10 rounded-lg bg-[#EA580C] text-white flex items-center justify-center font-extrabold text-xs shrink-0">
                          MSS
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-white truncate">
                            नोंदणीकृत अधिकृत सदस्य
                          </p>
                          <p className="text-[9px] text-slate-300 truncate">
                            QR पडताळणीयुक्त ओळखपत्र
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Mock Notification Card */}
                    <div className="rounded-xl bg-white border border-[#E7DFD4] p-2.5">
                      <p className="text-[9px] font-bold text-[#C2410C]">ताजी सूचना</p>
                      <p className="text-[10.5px] font-bold text-[#0F172A] mt-0.5 leading-snug">
                        राज्यस्तरीय कार्यक्रम व बैठकीची अधिकृत घोषणा
                      </p>
                    </div>

                    {/* Mock Quick Action Grid */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-[#FFF7ED] border border-[#FED7AA] p-2 text-center">
                        <Users className="w-4 h-4 text-[#EA580C] mx-auto" />
                        <p className="text-[9.5px] font-bold text-[#0F172A] mt-1">
                          सर्व पदाधिकारी
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-100 border border-slate-200 p-2 text-center">
                        <Calendar className="w-4 h-4 text-[#0F172A] mx-auto" />
                        <p className="text-[9.5px] font-bold text-[#0F172A] mt-1">
                          बातम्या व अपडेट्स
                        </p>
                      </div>
                    </div>

                    {/* Mock Bottom Tab Strip */}
                    <div className="pt-2 border-t border-slate-200 grid grid-cols-4 gap-1 text-center text-[8.5px] font-semibold text-slate-500">
                      <span className="text-[#EA580C] font-bold">मुख्य</span>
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
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4"
          onClick={() => setShowIOSModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white text-[#0F172A] border border-slate-200 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="font-serifDevanagari text-lg font-extrabold text-[#0F172A]">
                iPhone / iPad वर ॲप जोडा
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                aria-label="बंद करा"
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="space-y-2 text-sm text-slate-700 list-decimal list-inside leading-relaxed">
              <li>Safari ब्राऊझरच्या तळाशी असलेले <strong>Share</strong> बटण दाबा.</li>
              <li>खाली स्क्रोल करून <strong>Add to Home Screen</strong> निवडा.</li>
              <li>उजव्या कोपऱ्यातील <strong>Add</strong> दाबा — ॲप थेट होम स्क्रीनवर येईल.</li>
            </ol>
            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                className="flex-1 mss-btn-saffron font-bold py-2.5 rounded-xl text-sm cursor-pointer"
              >
                ठीक आहे
              </button>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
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
