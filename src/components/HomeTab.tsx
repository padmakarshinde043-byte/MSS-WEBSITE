import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ShieldCheck,
  Users,
  School,
  Award,
  Layers,
  Calendar,
  MapPin,
  Clock,
  Compass,
  X,
} from 'lucide-react';
import { ORG_DETAILS, NewsItem, LatestBannerItem } from '../data/mahasanghData';
import {
  SINDKHED_RAJA_TRAVEL_ROUTES,
  JANMOTSAV_12_JAN_SCHEDULE,
} from '../data/marathaPortalData';
import { toEnglishDigits } from '../utils/formatters';
import { AnimatedCounter, RevealOnScroll, triggerButtonRipple } from '../utils/animations';
import { optimizeCloudinaryImageUrl } from '../utils/imageOptimize';
import { useFounderPhoto } from '../utils/founderPhoto';
import {
  MarathaFortBackdrop,
  MarathaSectionDivider,
  WavingBhagwaFlag,
} from './MarathaHeritageMotifs';
import { resolvePublicUrl } from '../utils/publicUrl';

interface HomeTabProps {
  setCurrentTab: (tab: string) => void;
  onSelectNews: (news: NewsItem) => void;
  newsList?: NewsItem[];
  latestBanners?: LatestBannerItem[];
  registeredMembersCount?: number | null;
}

function getNextJanmotsavTarget(): { targetDate: Date; targetYear: number } {
  const now = new Date();
  const currentYear = now.getFullYear();
  let targetYear = currentYear;
  let candidate = new Date(`${currentYear}-01-12T06:00:00+05:30`);
  if (now.getTime() > new Date(`${currentYear}-01-12T23:59:59+05:30`).getTime()) {
    targetYear = currentYear + 1;
    candidate = new Date(`${targetYear}-01-12T06:00:00+05:30`);
  }
  return { targetDate: candidate, targetYear };
}

function JijauJanmotsavCountdownAndRoute({
  setCurrentTab,
}: {
  setCurrentTab: (tab: string) => void;
}) {
  const [{ targetDate, targetYear }] = useState(() => getNextJanmotsavTarget());
  const [timeLeft, setTimeLeft] = useState(() => {
    const diff = Math.max(0, targetDate.getTime() - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      isEventDay: diff === 0,
    };
  });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, targetDate.getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        isEventDay: diff === 0,
      });
    };
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  const pad2 = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="pb-4 sm:pb-8 max-w-[1240px] mx-auto px-2.5 sm:px-6">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-xs">
        <div className="h-[3.5px] w-full mss-ornate-mosaic" />
        <div className="p-3.5 sm:p-6 space-y-4">
          {/* Header + Live Countdown Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pb-4 border-b border-[#E2E8F0]">
            <div className="lg:col-span-6 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-bold text-[#1E40AF]">
                <Calendar className="w-4 h-4 text-[#EA580C] shrink-0" />
                <span>आंतरराष्ट्रीय जिजाऊ जन्मोत्सव {targetYear} · मातृतीर्थ सिंदखेडराजा</span>
              </div>
              <h3 className="font-serifDevanagari text-[18px] sm:text-2xl font-extrabold text-[#1E293B] leading-snug">
                12 जानेवारी {targetYear} महासोहळा काउंटडाऊन व प्रवास मार्गदर्शक
              </h3>
              <p className="text-[13.5px] sm:text-[15px] text-[#475569] leading-relaxed">
                राष्ट्रमाता जिजाऊंच्या पावन जन्मभूमीत प्रबोधन व्याख्यानमाला, जिजाई प्रकाशन ग्रंथप्रदर्शन व लाखो जिजाऊभक्तांचा जनसागर.
              </p>
            </div>

            {/* Live Countdown Boxes */}
            <div className="lg:col-span-6">
              {timeLeft.isEventDay ? (
                <div className="mss-glossy-amber rounded-xl p-4 text-center">
                  <p className="font-serifDevanagari text-lg font-extrabold text-[#C2410C]">
                    आज 12 जानेवारी — आंतरराष्ट्रीय जिजाऊ जन्मोत्सव महासोहळा सुरू आहे!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {[
                    { value: pad2(timeLeft.days), label: 'दिवस', boxClass: 'mss-glossy-amber', numClass: 'text-[#C2410C]' },
                    { value: pad2(timeLeft.hours), label: 'तास', boxClass: 'mss-glossy-blue', numClass: 'text-[#1E40AF]' },
                    { value: pad2(timeLeft.minutes), label: 'मिनिटे', boxClass: 'mss-glossy-amber', numClass: 'text-[#C2410C]' },
                    { value: pad2(timeLeft.seconds), label: 'सेकंद', boxClass: 'mss-glossy-emerald', numClass: 'text-[#1E293B]' },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className={`${unit.boxClass} rounded-xl py-2.5 sm:py-3 px-2 text-center`}
                    >
                      <span
                        className={`block font-mono tabular-nums text-[22px] sm:text-[30px] font-extrabold leading-none ${unit.numClass}`}
                      >
                        {unit.value}
                      </span>
                      <span className="block text-[11.5px] sm:text-xs font-bold text-[#475569] mt-1">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Travel Routes & Day Schedule Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 space-y-2.5">
              <div className="flex items-center gap-2 text-sm sm:text-[15.5px] font-extrabold text-[#1E293B]">
                <Compass className="w-4 h-4 text-[#EA580C] shrink-0" />
                <span>सिंदखेडराजा येथे येण्याचा मार्ग (रस्ते, समृद्धी महामार्ग व रेल्वे)</span>
              </div>
              <div className="space-y-2">
                {SINDKHED_RAJA_TRAVEL_ROUTES.map((item) => (
                  <div
                    key={item.mode}
                    className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 space-y-0.5"
                  >
                    <p className="text-[13px] sm:text-[14px] font-extrabold text-[#1E3A8A] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
                      <span>{item.mode}</span>
                    </p>
                    <p className="text-[13px] sm:text-[14px] text-[#334155] leading-snug pl-5">
                      {item.route}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between bg-[#FFF7ED]/70 border border-[#FED7AA] rounded-xl p-3.5 sm:p-4 space-y-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm sm:text-[15.5px] font-extrabold text-[#C2410C]">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>12 जानेवारी मुख्य कार्यक्रम वेळापत्रक</span>
                </div>
                <ul className="space-y-2">
                  {JANMOTSAV_12_JAN_SCHEDULE.map((slot) => (
                    <li key={slot.time} className="text-[12.5px] sm:text-[13.5px] text-[#334155] leading-snug">
                      <strong className="text-[#1E293B] font-mono tabular-nums block">
                        {slot.time}
                      </strong>
                      <span>{slot.event}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCurrentTab('initiatives');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full mss-btn-royal-blue font-bold text-[13px] sm:text-[14px] px-4 py-2 rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>जिजाऊ सृष्टी व प्रकल्प संपूर्ण माहिती पहा</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const HomeTab: React.FC<HomeTabProps> = ({
  setCurrentTab,
  latestBanners,
  registeredMembersCount,
}) => {
  const [fullScreenPhoto, setFullScreenPhoto] = useState<string | null>(null);
  const { photoSrc: founderPhotoSrc } = useFounderPhoto();
  const logoTapCountRef = useRef<number>(0);
  const logoTapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (logoTapTimerRef.current !== null) {
        window.clearTimeout(logoTapTimerRef.current);
      }
    };
  }, []);

  const handleHeroLogoTap = () => {
    if (logoTapTimerRef.current !== null) {
      window.clearTimeout(logoTapTimerRef.current);
    }
    const nextCount = logoTapCountRef.current + 1;
    logoTapCountRef.current = nextCount;
    if (nextCount >= 5) {
      logoTapCountRef.current = 0;
      logoTapTimerRef.current = null;
      setCurrentTab('admin');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    logoTapTimerRef.current = window.setTimeout(() => {
      logoTapCountRef.current = 0;
      logoTapTimerRef.current = null;
    }, 2500);
  };

  const founderCardRef = useRef<HTMLDivElement | null>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = founderCardRef.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 6;
    const rotateX = (0.5 - y) * 6;
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`,
      transition: 'transform 120ms ease-out',
    });
  };

  const handleCardMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)',
      transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullScreenPhoto(null);
      }
    };
    if (fullScreenPhoto) {
      window.addEventListener('keydown', handleKeyDown);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [fullScreenPhoto]);

  return (
    <div className="mss-theme-canvas text-[#1E293B]">
      {/* 1. Split-Screen Hero Section with Slogan "जय जिजाऊ, जय शिवराय" & Founder Card */}
      <section className="mss-theme-hero relative overflow-hidden py-4 sm:py-9 lg:py-11 px-2.5 sm:px-6 border-b border-[#E2E8F0]">
        <MarathaFortBackdrop className="absolute bottom-0 right-0 w-[340px] sm:w-[560px] lg:w-[680px] text-[#EA580C]/[0.055]" />

        <div className="max-w-[1240px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-10 items-center">
            {/* Left Column: Slogan, Title, Quick Actions & Stats */}
            <div className="lg:col-span-7 space-y-3 sm:space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs sm:text-[14px] font-bold text-[#1E40AF] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#EA580C] shrink-0" />
                  <span>जय जिजाऊ, जय शिवराय · नोंदणी क्र. {ORG_DETAILS.registrationShort}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <WavingBhagwaFlag className="w-[76px] h-[44px] sm:w-[100px] sm:h-[58px]" />
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
                <button
                  type="button"
                  onClick={handleHeroLogoTap}
                  aria-label="मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत मानचिन्ह"
                  className="shrink-0 p-[2px] sm:p-[2.5px] rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#FDBA74] via-[#EA580C] to-[#1E40AF] shadow-xs focus:outline-none touch-manipulation select-none cursor-pointer"
                >
                  <img
                    src={resolvePublicUrl('/mss-logo.svg')}
                    alt="मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत मानचिन्ह"
                    width="88"
                    height="88"
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                    className="w-14 h-14 sm:w-20 sm:h-20 md:w-[86px] md:h-[86px] object-contain rounded-[10px] sm:rounded-[13px] bg-[#F8D200] block"
                  />
                </button>

                <h1 className="min-w-0 font-serifDevanagari text-[clamp(1.8rem,4.5vw,3.4rem)] font-extrabold leading-[1.12] tracking-tight text-[#1E293B] [text-wrap:balance]">
                  मराठा सेवा संघ
                  <span className="block text-[#1E3A8A] text-[clamp(0.98rem,2.2vw,1.65rem)] font-bold mt-0.5 sm:mt-1 leading-snug">
                    महाराष्ट्र राज्य · <span className="text-[#C2410C]">बहुजन हिताय - बहुजन सुखाय</span>
                  </span>
                </h1>
              </div>

              <p className="text-[14.5px] sm:text-[17px] text-[#334155] leading-snug sm:leading-relaxed max-w-2xl">
                दि. 1 सप्टेंबर 1990 रोजी अकोला येथे स्थापित — शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीद्वारे व 33 विशेष कक्षांच्या माध्यमातून कार्यरत राज्यस्तरीय सामाजिक व्यासपीठ.
              </p>

              {/* Primary CTAs (Clean Saffron & Slate-Blue) */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setCurrentTab('membership');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mss-btn-saffron font-bold px-4 py-2.5 sm:px-5 sm:py-2.5 rounded-xl text-[13.5px] sm:text-[15px] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>सभासद नोंदणी करा</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setCurrentTab('wings_33');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mss-btn-royal-blue font-bold px-4 py-2.5 sm:px-5 sm:py-2.5 rounded-xl text-[13.5px] sm:text-[15px] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Layers className="w-4 h-4 text-white" />
                  <span>33 कक्ष व ब्रिगेड पहा</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setCurrentTab('ideology_shivdharma');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white hover:bg-[#FFF7ED] text-[#1E293B] border border-[#CBD5E1] hover:border-[#EA580C] font-bold px-4 py-2.5 sm:px-5 sm:py-2.5 rounded-xl text-[13.5px] sm:text-[15px] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors"
                >
                  <span>विचारधारा व शिवधर्म</span>
                </button>
              </div>

              {/* Clean Stat Plaques Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 pt-1 sm:pt-2">
                <div className="mss-glossy-blue rounded-xl px-2.5 sm:px-3 py-2.5 sm:py-3 text-center">
                  <div className="w-7 h-[2.5px] rounded-full bg-[#1E40AF] mx-auto mb-1.5" />
                  <strong className="block text-[21px] sm:text-[26px] font-extrabold text-[#1E3A8A] leading-none font-mono tabular-nums">
                    <AnimatedCounter target={34} suffix="+" />
                  </strong>
                  <span className="text-[12px] sm:text-[13px] text-[#334155] font-bold mt-1 block leading-tight">
                    जिल्हा शाखा
                  </span>
                </div>

                <div className="mss-glossy-amber rounded-xl px-2.5 sm:px-3 py-2.5 sm:py-3 text-center">
                  <div className="w-7 h-[2.5px] rounded-full bg-[#EA580C] mx-auto mb-1.5" />
                  <strong className="block text-[21px] sm:text-[26px] font-extrabold text-[#C2410C] leading-none font-mono tabular-nums">
                    <AnimatedCounter target={350} suffix="+" />
                  </strong>
                  <span className="text-[12px] sm:text-[13px] text-[#334155] font-bold mt-1 block leading-tight">
                    तालुका कार्यकारिणी
                  </span>
                </div>

                <div className="mss-glossy-emerald rounded-xl px-2.5 sm:px-3 py-2.5 sm:py-3 text-center">
                  <div className="w-7 h-[2.5px] rounded-full bg-[#475569] mx-auto mb-1.5" />
                  <strong className="block text-[21px] sm:text-[26px] font-extrabold text-[#1E293B] leading-none font-mono tabular-nums">
                    <AnimatedCounter target={33} />
                  </strong>
                  <span className="text-[12px] sm:text-[13px] text-[#334155] font-bold mt-1 block leading-tight">
                    विशेष कक्ष
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCurrentTab('membership');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  title="नोंदणीकृत अधिकृत सदस्य यादी पहा"
                  className="mss-sapphire-showcase rounded-xl px-2.5 sm:px-3 py-2.5 sm:py-3 text-center transition-transform hover:-translate-y-0.5 cursor-pointer group"
                >
                  <div className="w-7 h-[2.5px] rounded-full bg-[#EA580C] mx-auto mb-1.5" />
                  <strong className="block text-[21px] sm:text-[26px] font-extrabold text-[#C2410C] leading-none font-mono tabular-nums group-hover:scale-105 transition-transform">
                    {typeof registeredMembersCount === 'number' ? (
                      <AnimatedCounter target={registeredMembersCount} />
                    ) : (
                      '...'
                    )}
                  </strong>
                  <span className="text-[12px] sm:text-[13px] text-[#1E293B] font-bold mt-1 block leading-tight">
                    अधिकृत सदस्य
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Clean White Interactive Founder Profile Card */}
            <div className="lg:col-span-5">
              <div
                ref={founderCardRef}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                style={tiltStyle}
                className="bg-white border border-[#E2E8F0] text-[#1E293B] rounded-2xl overflow-hidden shadow-xs will-change-transform"
              >
                <div className="h-[3.5px] w-full mss-ornate-mosaic" />

                <div className="p-3.5 sm:p-5.5">
                  <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3.5 text-xs sm:text-[13px] text-[#64748B] font-semibold">
                    <span className="text-[#1E40AF] font-bold">संस्थापक अध्यक्ष संदेश</span>
                    <span className="font-mono tabular-nums">EST. 1990</span>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="p-[2px] rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#FDBA74] via-[#EA580C] to-[#1E40AF] shrink-0">
                      <img
                        src={founderPhotoSrc}
                        alt={`${ORG_DETAILS.founderPresident.name} — ${ORG_DETAILS.founderPresident.role}, ${ORG_DETAILS.name}`}
                        title={`${ORG_DETAILS.founderPresident.name} — ${ORG_DETAILS.founderPresident.role}, ${ORG_DETAILS.name}`}
                        width="88"
                        height="88"
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                        onClick={() => setFullScreenPhoto(founderPhotoSrc)}
                        className="w-16 h-16 sm:w-[84px] sm:h-[84px] rounded-[10px] sm:rounded-[13px] object-cover object-top bg-[#F8FAFC] cursor-pointer hover:scale-[1.03] transition-transform block"
                      />
                    </div>

                    <div className="min-w-0">
                      <span className="text-xs sm:text-[13px] font-bold text-[#C2410C] block">
                        {ORG_DETAILS.founderPresident.role}
                      </span>
                      <h2 className="font-serifDevanagari text-[18px] sm:text-[21px] font-extrabold text-[#1E293B] leading-tight mt-0.5">
                        <a
                          href="/founder"
                          onClick={(e) => {
                            e.preventDefault();
                            setCurrentTab('founder_profile');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="hover:text-[#1E40AF] transition-colors"
                        >
                          {ORG_DETAILS.founderPresident.name}
                        </a>
                      </h2>
                      <p className="text-[13px] sm:text-[14.5px] text-[#475569] mt-0.5 font-semibold">
                        {ORG_DETAILS.founderPresident.education}
                      </p>
                    </div>
                  </div>

                  <blockquote className="text-[14px] sm:text-[15px] text-[#334155] leading-snug sm:leading-relaxed italic bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl mb-3 sm:mb-4">
                    "{ORG_DETAILS.founderPresident.message}"
                  </blockquote>

                  <div className="pt-2.5 sm:pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="bg-[#EFF6FF] text-[#1E3A8A] border border-[#BFDBFE] font-semibold px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-mono tabular-nums allow-copy select-text">
                      कार्यालय: {ORG_DETAILS.founderPresident.phone}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentTab('founder_profile');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#C2410C] hover:text-[#1E40AF] font-extrabold text-[13.5px] sm:text-[14.5px] inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>संपूर्ण जीवनचरित्र पहा</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Links to Major Wings & Services Ribbon */}
      <section className="bg-white py-2.5 sm:py-3.5 px-2.5 sm:px-6 border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-xs sm:text-[13px] font-bold text-[#1E40AF] block tracking-wide">
              प्रमुख कक्षांचे थेट दुवे (Quick Links)
            </span>
            <span className="text-[14.5px] sm:text-[16.5px] font-serifDevanagari font-extrabold text-[#1E293B]">
              संभाजी ब्रिगेड, जिजाऊ ब्रिगेड व इतर प्रमुख कक्ष:
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                triggerButtonRipple(e);
                setCurrentTab('sambhaji_brigade');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mss-btn-saffron font-bold px-3.5 py-2 rounded-lg text-[13px] sm:text-[14px] cursor-pointer"
            >
              संभाजी ब्रिगेड
            </button>

            <button
              type="button"
              onClick={(e) => {
                triggerButtonRipple(e);
                setCurrentTab('women_leadership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mss-btn-royal-blue font-bold px-3.5 py-2 rounded-lg text-[13px] sm:text-[14px] cursor-pointer"
            >
              जिजाऊ ब्रिगेड
            </button>

            <button
              type="button"
              onClick={(e) => {
                triggerButtonRipple(e);
                setCurrentTab('office_bearers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#F8FAFC] hover:bg-[#FFF7ED] border border-[#CBD5E1] text-[#1E293B] font-bold px-3.5 py-2 rounded-lg text-[13px] sm:text-[14px] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Award className="w-4 h-4 text-[#EA580C]" />
              <span>पदाधिकारी</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                triggerButtonRipple(e);
                setCurrentTab('gallery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#1E293B] font-bold px-3.5 py-2 rounded-lg text-[13px] sm:text-[14px] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>ताज्या घडामोडी व गॅलरी</span>
              <ArrowRight className="w-4 h-4 text-[#1E40AF]" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. ताज्या घडामोडी (Latest Updates & 12 Jan Banner Carousel) */}
      <LatestUpdatesCarousel banners={latestBanners || []} setFullScreenPhoto={setFullScreenPhoto} />

      {/* 4. 12 जानेवारी जिजाऊ जन्मोत्सव काउंटडाऊन टायमर व सिंदखेडराजा प्रवास मार्गदर्शक */}
      <JijauJanmotsavCountdownAndRoute setCurrentTab={setCurrentTab} />

      {/* 5. Core Portal Hubs (Crisp White Cards with Subtle Saffron/Blue Accents) */}
      <section className="py-4 sm:py-10 max-w-[1240px] mx-auto px-2.5 sm:px-6 border-t border-[#E2E8F0]">
        <RevealOnScroll className="mb-3 sm:mb-6 flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <span className="text-xs sm:text-[14px] tracking-wide font-bold text-[#1E40AF]">
              डिजिटल सेवा व साहित्य दालन
            </span>
            <h2 className="font-serifDevanagari text-[22px] sm:text-3xl font-extrabold text-[#1E293B] mt-0.5">
              प्रमुख विभाग व समाजकार्य
            </h2>
          </div>
          <p className="text-[14px] sm:text-[16px] text-[#475569] max-w-xl leading-snug sm:leading-relaxed">
            महाराष्ट्रातील सर्व 34 जिल्हे, 350+ तालुके व 33 विशेष कक्षांतील सभासद, विचारवंत आणि कार्यकर्त्यांसाठी अधिकृत डिजिटल दालन.
          </p>
        </RevealOnScroll>
        <MarathaSectionDivider className="mb-4 sm:mb-6" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          <RevealOnScroll delayMs={0}>
            <div
              onClick={() => {
                setCurrentTab('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mhs-card-interactive h-full bg-white border border-[#E2E8F0] hover:border-[#EA580C] group p-4 sm:p-5 rounded-xl cursor-pointer flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[12px] font-bold text-[#C2410C]">
                      ऑनलाईन सभासद पोर्टल
                    </span>
                    <h3 className="font-serifDevanagari text-[17px] sm:text-[18.5px] font-extrabold text-[#1E293B] group-hover:text-[#C2410C] transition-colors leading-snug">
                      सभासद नोंदणी व ओळखपत्र
                    </h3>
                  </div>
                </div>
                <p className="text-[14px] text-[#475569] mt-2.5 leading-relaxed">
                  आवडत्या कक्षासह ऑनलाईन सदस्यत्व अर्ज, अर्जाची स्थिती, अधिकृत सभासद यादी व QR ओळखपत्र (PDF).
                </p>
              </div>
              <div className="pt-3 mt-3 border-t border-[#E2E8F0] flex items-center justify-between text-[13.5px] font-bold text-[#C2410C]">
                <span>ऑनलाईन अर्ज करा</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={60}>
            <div
              onClick={() => {
                setCurrentTab('wings_33');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mhs-card-interactive h-full bg-white border border-[#E2E8F0] hover:border-[#1E40AF] group p-4 sm:p-5 rounded-xl cursor-pointer flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[12px] font-bold text-[#1E40AF]">
                      संभाजी व जिजाऊ ब्रिगेडसह
                    </span>
                    <h3 className="font-serifDevanagari text-[17px] sm:text-[18.5px] font-extrabold text-[#1E293B] group-hover:text-[#1E40AF] transition-colors leading-snug">
                      सर्व 33 कक्ष दालन
                    </h3>
                  </div>
                </div>
                <p className="text-[14px] text-[#475569] mt-2.5 leading-relaxed">
                  शिक्षण, कृषी, साहित्य, उद्योजक, न्यायदान, आरोग्य, विद्यार्थी व महिला कक्षांचे संपूर्ण कार्य व प्रदेशाध्यक्ष.
                </p>
              </div>
              <div className="pt-3 mt-3 border-t border-[#E2E8F0] flex items-center justify-between text-[13.5px] font-bold text-[#1E40AF]">
                <span>33 कक्ष पहा</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={120}>
            <div
              onClick={() => {
                setCurrentTab('ideology_shivdharma');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mhs-card-interactive h-full bg-white border border-[#E2E8F0] hover:border-[#EA580C] group p-4 sm:p-5 rounded-xl cursor-pointer flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                    <School className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[12px] font-bold text-[#C2410C]">
                      12 जानेवारी 2005 प्रकटन
                    </span>
                    <h3 className="font-serifDevanagari text-[17px] sm:text-[18.5px] font-extrabold text-[#1E293B] group-hover:text-[#C2410C] transition-colors leading-snug">
                      विचारधारा व शिवधर्म
                    </h3>
                  </div>
                </div>
                <p className="text-[14px] text-[#475569] mt-2.5 leading-relaxed">
                  मानवतावादी शिवधर्म सिद्धांत, शिवध्वजाचा अर्थ, फुले-शाहू-आंबेडकर-शिवराय प्रेरणा व मूळ ग्रंथसंपदा.
                </p>
              </div>
              <div className="pt-3 mt-3 border-t border-[#E2E8F0] flex items-center justify-between text-[13.5px] font-bold text-[#C2410C]">
                <span>विचारधारा वाचा</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={180}>
            <div
              onClick={() => {
                setCurrentTab('publications');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mhs-card-interactive h-full bg-white border border-[#E2E8F0] hover:border-[#1E40AF] group p-4 sm:p-5 rounded-xl cursor-pointer flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[12px] font-bold text-[#1E40AF]">
                      जिजाई प्रकाशन व मुखपत्रे
                    </span>
                    <h3 className="font-serifDevanagari text-[17px] sm:text-[18.5px] font-extrabold text-[#1E293B] group-hover:text-[#1E40AF] transition-colors leading-snug">
                      प्रकाशन व साहित्य
                    </h3>
                  </div>
                </div>
                <p className="text-[14px] text-[#475569] mt-2.5 leading-relaxed">
                  मराठा मार्ग, जिजाऊ संदेश, शिव-दिनदर्शिका आणि जिजाई प्रकाशन पुणे यांच्या ऐतिहासिक ग्रंथांचा संग्रह.
                </p>
              </div>
              <div className="pt-3 mt-3 border-t border-[#E2E8F0] flex items-center justify-between text-[13.5px] font-bold text-[#1E40AF]">
                <span>साहित्य पहा</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. Core Mandate & Panchasutri */}
      <section className="bg-white py-5 sm:py-10 border-t border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-center">
            <RevealOnScroll className="lg:col-span-5 space-y-3 sm:space-y-4">
              <span className="text-xs sm:text-[14px] tracking-wide font-bold text-[#1E40AF]">
                आमचे ध्येय, पंचसूत्री व कार्यप्रणाली
              </span>
              <h2 className="font-serifDevanagari text-[22px] sm:text-3xl font-extrabold text-[#1E293B] leading-tight">
                बहुजन हिताय - बहुजन सुखाय या तत्त्वावर आधारित वैचारिक लोकचळवळ.
              </h2>
              <p className="text-[14.5px] sm:text-[16px] text-[#475569] leading-snug sm:leading-relaxed">
                दि. 1 सप्टेंबर 1990 रोजी अकोला येथे स्थापन झालेल्या मराठा सेवा संघाने कुणबी, मराठा, पाटील, देशमुख, राजपूत व सर्व बहुजन घटकांच्या सर्वांगीण उन्नतीसाठी व्यापक व दूरदृष्टीचे नियोजन केले आहे.
              </p>
              <div className="pt-1 sm:pt-2 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setCurrentTab('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mss-btn-royal-blue font-bold text-[14px] sm:text-[15px] px-4 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>पंचसूत्री व 20 उद्दिष्टे वाचा</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setCurrentTab('blog');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#C2410C] border border-[#FED7AA] font-bold text-[14px] sm:text-[15px] px-4 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>ब्लॉग व लेख वाचा</span>
                </button>
              </div>
            </RevealOnScroll>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                {
                  num: '01',
                  cardClass: 'mss-glossy-blue',
                  iconClass: 'mss-icon-blue',
                  title: 'शिक्षण सत्ता व विद्यार्थी विकास',
                  desc: 'राजर्षी शाहू महाराज शिक्षण परिषद, वसतिगृह कक्ष, वीर भगतसिंग विद्यार्थी परिषद व स्पर्धा परीक्षा केंद्रांच्या माध्यमातून उच्चशिक्षित युवा पिढी घडविणे.',
                },
                {
                  num: '02',
                  cardClass: 'mss-glossy-amber',
                  iconClass: 'mss-icon-amber',
                  title: 'अर्थसत्ता, उद्योग व सहकार',
                  desc: 'उद्योजक कक्ष, अर्थकोष कक्ष, कृषी परिषद व सहकार कक्षाच्या माध्यमातून व्यापार, उद्योग व शेतीपूरक व्यवसायात स्वावलंबी समाज निर्माण करणे.',
                },
                {
                  num: '03',
                  cardClass: 'mss-glossy-emerald',
                  iconClass: 'mss-icon-emerald',
                  title: '33 कक्ष व सामाजिक सेवा',
                  desc: 'जिजाऊ ब्रिगेड, संभाजी ब्रिगेड, न्यायदान कक्ष, वधू-वर सूचक कक्ष, व्यसनमुक्ती व आरोग्य कक्षांमार्फत सर्वसमावेशक समाजकार्य.',
                },
                {
                  num: '04',
                  cardClass: 'mss-glossy-blue',
                  iconClass: 'mss-icon-blue',
                  title: 'जिजाऊ सृष्टी व बळीराजा केंद्र',
                  desc: 'सिंदखेडराजा येथील जिजाऊ सृष्टी प्रकल्प, नागपूर येथील बळीराजा कृषी संशोधन केंद्र आणि ऑनलाईन सदस्यत्व व डिजिटल ओळखपत्र प्रणाली.',
                },
              ].map((item, idx) => (
                <RevealOnScroll key={item.num} delayMs={idx * 60}>
                  <div className={`h-full ${item.cardClass} p-4 sm:p-5 rounded-xl transition-transform hover:-translate-y-0.5`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg ${item.iconClass} flex items-center justify-center font-extrabold text-sm font-mono tabular-nums shrink-0`}>
                        {item.num}
                      </div>
                      <h3 className="font-serifDevanagari font-extrabold text-[17px] sm:text-[18px] text-[#1E293B] leading-snug pt-0.5">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[14px] text-[#475569] mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Photo Lightbox Modal */}
      {fullScreenPhoto && typeof document !== 'undefined' &&
        createPortal(
          <div
            className="mhs-modal-enter fixed inset-0 z-[130] bg-slate-950/90 flex items-center justify-center p-2 sm:p-4 select-none"
            onClick={() => setFullScreenPhoto(null)}
          >
            <button
              type="button"
              onClick={() => setFullScreenPhoto(null)}
              className="bg-[#EA580C] hover:bg-[#C2410C] text-white fixed top-3 right-3 sm:top-5 sm:right-5 z-[140] flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-xs sm:text-sm cursor-pointer shadow-lg transition-colors"
              title="CLOSE"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>CLOSE</span>
            </button>

            <div
              className="w-full h-full flex items-center justify-center overflow-auto p-1 sm:p-4"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setFullScreenPhoto(null);
                }
              }}
            >
              <img
                src={fullScreenPhoto}
                alt="Full Size View"
                referrerPolicy="no-referrer"
                className="max-w-[96vw] max-h-[92vh] w-auto h-auto object-contain rounded-lg shadow-2xl mx-auto"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

function LatestUpdatesCarousel({
  banners,
  setFullScreenPhoto,
}: {
  banners: LatestBannerItem[];
  setFullScreenPhoto: (url: string) => void;
}) {
  const activeBanners = useMemo(() => {
    const parseTime = (item: LatestBannerItem): number => {
      if (item.createdAt) {
        const t = new Date(item.createdAt).getTime();
        if (!isNaN(t) && t > 0) return t;
      }
      if (item.date) {
        const eng = toEnglishDigits(String(item.date).trim());
        const dmy = eng.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
        if (dmy) {
          return new Date(parseInt(dmy[3], 10), parseInt(dmy[2], 10) - 1, parseInt(dmy[1], 10)).getTime();
        }
        const t = new Date(eng).getTime();
        if (!isNaN(t) && t > 0) return t;
      }
      return 0;
    };
    return [...banners].sort((a, b) => parseTime(b) - parseTime(a));
  }, [banners]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const newestBannerId = activeBanners[0]?.id;

  useEffect(() => {
    setCurrentIndex(0);
  }, [newestBannerId]);

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  const nextBanner = () => {
    setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
  };

  const prevBanner = () => {
    setCurrentIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  if (activeBanners.length === 0) return null;

  const safeIndex = currentIndex < activeBanners.length ? currentIndex : 0;
  const current = activeBanners[safeIndex];
  const imgUrl = current.imageUrl;
  const hasSummary = Boolean(
    current.summary && current.summary.trim() && current.summary.trim() !== current.title?.trim()
  );

  return (
    <section className="py-3 sm:py-6 max-w-[1240px] mx-auto px-2.5 sm:px-6">
      <div className="mb-2 sm:mb-3 flex items-center justify-between">
        <div>
          <span className="text-xs sm:text-[14px] tracking-wide font-bold text-[#1E40AF]">
            आगामी कार्यक्रम व अधिकृत बॅनर्स
          </span>
          <h2 className="font-serifDevanagari text-[20px] sm:text-2xl font-extrabold text-[#1E293B] mt-0.5">
            ताज्या घडामोडी
          </h2>
        </div>
        {activeBanners.length > 1 && (
          <span className="text-xs sm:text-sm font-mono tabular-nums font-bold text-[#475569]">
            {safeIndex + 1} / {activeBanners.length}
          </span>
        )}
      </div>
      <MarathaSectionDivider className="mb-2.5 sm:mb-4" />

      <div
        className="w-full bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden select-none shadow-xs"
        onTouchStart={(e) => {
          setTouchEnd(null);
          setTouchStart(e.targetTouches[0].clientX);
        }}
        onTouchMove={(e) => setTouchEnd(e.targetTouches[0].clientX)}
        onTouchEnd={() => {
          if (!touchStart || !touchEnd) return;
          const distance = touchStart - touchEnd;
          if (distance > minSwipeDistance) nextBanner();
          else if (distance < -minSwipeDistance) prevBanner();
        }}
      >
        <div className="px-3 sm:px-6 py-2.5 sm:py-3.5 bg-[#FFF7ED] border-b border-[#FED7AA] space-y-0.5 sm:space-y-1">
          <span className="text-xs sm:text-[13.5px] font-bold text-[#C2410C]">
            ताज्या घडामोडी · {toEnglishDigits(current.date)}
          </span>
          {current.title && (
            <h3 className="font-serifDevanagari text-[16.5px] sm:text-[20px] font-extrabold text-[#1E293B] leading-snug">
              {toEnglishDigits(current.title)}
            </h3>
          )}
        </div>

        <div className="relative w-full min-h-0 sm:min-h-[260px] bg-white flex items-center justify-center">
          {current.mediaType === 'video' || current.videoUrl ? (
            <div className="w-full flex items-center justify-center p-1 sm:p-2 bg-slate-950">
              <video
                src={current.videoUrl || current.imageUrl}
                controls
                playsInline
                preload="none"
                poster={
                  current.imageUrl && current.imageUrl !== current.videoUrl
                    ? optimizeCloudinaryImageUrl(current.imageUrl, 960)
                    : undefined
                }
                className="w-full h-auto max-h-[75vh] object-contain mx-auto block rounded"
              >
                आपला ब्राऊझर या व्हिडिओला सपोर्ट करत नाही.
              </video>
            </div>
          ) : (
            <div
              onClick={() => imgUrl && setFullScreenPhoto(optimizeCloudinaryImageUrl(imgUrl, 1600))}
              className="w-full flex items-center justify-center cursor-pointer p-1 sm:p-2"
            >
              <img
                src={optimizeCloudinaryImageUrl(imgUrl, 960)}
                alt={current.title || 'ताज्या घडामोडी'}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[75vh] object-contain mx-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}

          {activeBanners.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevBanner();
                }}
                className="absolute left-1.5 sm:left-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-[#1E40AF] text-[#1E293B] hover:text-white w-8 h-9 sm:w-10 sm:h-11 rounded-lg flex items-center justify-center shadow-sm transition-colors cursor-pointer border border-[#CBD5E1] z-10 font-bold text-lg sm:text-xl"
                aria-label="मागील फोटो"
                title="मागील फोटो"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextBanner();
                }}
                className="absolute right-1.5 sm:right-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-[#1E40AF] text-[#1E293B] hover:text-white w-8 h-9 sm:w-10 sm:h-11 rounded-lg flex items-center justify-center shadow-sm transition-colors cursor-pointer border border-[#CBD5E1] z-10 font-bold text-lg sm:text-xl"
                aria-label="पुढील फोटो"
                title="पुढील फोटो"
              >
                ›
              </button>
            </>
          )}
        </div>

        {(hasSummary || activeBanners.length > 1) && (
          <div className="px-3 sm:px-6 py-2.5 sm:py-3.5 bg-[#F8FAFC] border-t border-[#E2E8F0] space-y-2">
            {hasSummary && (
              <p className="text-[14.5px] sm:text-[16px] text-[#334155] leading-snug sm:leading-relaxed">
                {toEnglishDigits(current.summary)}
              </p>
            )}

            {activeBanners.length > 1 && (
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={prevBanner}
                  className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-[#EFF6FF] border border-[#CBD5E1] text-xs sm:text-sm font-bold text-[#1E293B] cursor-pointer transition-colors"
                >
                  ‹ मागील
                </button>

                <div className="flex items-center gap-1.5 flex-wrap justify-center max-w-[60%]">
                  {activeBanners.slice(0, 12).map((_, idx: number) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? 'bg-[#EA580C] w-5'
                          : 'bg-[#CBD5E1] hover:bg-[#1E40AF] w-2'
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                  {activeBanners.length > 12 && (
                    <span className="text-xs font-mono text-[#64748B] ml-1">
                      ({safeIndex + 1}/{activeBanners.length})
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={nextBanner}
                  className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-[#EFF6FF] border border-[#CBD5E1] text-xs sm:text-sm font-bold text-[#1E293B] cursor-pointer transition-colors"
                >
                  पुढील ›
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
