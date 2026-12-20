import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ShieldCheck,
  Users,
  School,
  Award,
  Layers,
  Smartphone,
  X,
} from 'lucide-react';
import { ORG_DETAILS, NewsItem, LatestBannerItem } from '../data/mahasanghData';
import { toEnglishDigits } from '../utils/formatters';
import { AnimatedCounter, RevealOnScroll, triggerButtonRipple } from '../utils/animations';
import { optimizeCloudinaryImageUrl } from '../utils/imageOptimize';
import { useFounderPhoto } from '../utils/founderPhoto';
import { MarathaSectionDivider } from './MarathaHeritageMotifs';
import { MobileAppSection } from './MobileAppSection';
import { resolvePublicUrl } from '../utils/publicUrl';

interface HomeTabProps {
  setCurrentTab: (tab: string) => void;
  onSelectNews: (news: NewsItem) => void;
  newsList?: NewsItem[];
  latestBanners?: LatestBannerItem[];
  registeredMembersCount?: number | null;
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

  // Secret 5-tap gesture on the bold organization logo opens Admin Login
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

  // Interactive subtle 3D tilt state for Founder Profile Card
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
    const rotateY = (x - 0.5) * 7;
    const rotateX = (0.5 - y) * 7;
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`,
      transition: 'transform 120ms ease-out',
    });
  };

  const handleCardMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)',
      transition: 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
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

  const scrollToAppSection = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerButtonRipple(e);
    const el = document.getElementById('mobile-app-download');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FFFBF5] text-[#0F172A]">
      {/* 1. Dynamic Split-Screen Hero Section */}
      <section className="mss-theme-hero py-2.5 sm:py-10 lg:py-12 px-2 sm:px-6 border-b border-[#E7DFD4]">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-8 lg:gap-10 items-center">
            {/* Left Column: Registration Badge, Bold Marathi Title, CTAs & Animated Counters */}
            <div className="lg:col-span-7 space-y-2.5 sm:space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF7ED] border border-[#FED7AA] text-[#C2410C] text-[11px] sm:text-[13px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#EA580C] shrink-0" />
                <span>नोंदणीकृत सामाजिक संघटना · क्र. {ORG_DETAILS.registrationShort}</span>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-4 md:gap-5">
                <button
                  type="button"
                  onClick={handleHeroLogoTap}
                  aria-label="मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत मानचिन्ह"
                  className="shrink-0 p-[2.5px] sm:p-[3px] rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#F59E0B] via-[#EA580C] to-[#C2410C] shadow-[0_8px_22px_-8px_rgba(194,65,12,0.5)] focus:outline-none touch-manipulation select-none cursor-pointer"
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
                    className="w-13 h-13 sm:w-20 sm:h-20 md:w-[88px] md:h-[88px] object-contain rounded-[10px] sm:rounded-[13px] bg-[#F8D200] block"
                  />
                </button>

                <h1 className="min-w-0 font-serifDevanagari text-[clamp(1.75rem,4.5vw,3.5rem)] font-extrabold leading-[1.12] tracking-tight text-[#0F172A] [text-wrap:balance]">
                  मराठा सेवा संघ
                  <span className="block text-[#EA580C] text-[clamp(0.95rem,2.2vw,1.75rem)] font-bold mt-0.5 sm:mt-1 leading-snug">
                    महाराष्ट्र राज्य · बहुजन हिताय - बहुजन सुखाय
                  </span>
                </h1>
              </div>

              <p className="text-[13.5px] sm:text-lg text-slate-700 leading-snug sm:leading-relaxed max-w-2xl">
                दि. 1 सप्टेंबर 1990 रोजी अकोला येथे स्थापित — शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीद्वारे व 34 विशेष कक्षांच्या माध्यमातून कार्यरत राज्यस्तरीय सामाजिक व्यासपीठ.
              </p>

              {/* Primary Saffron & Secondary Navy CTAs */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setCurrentTab('membership');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mss-btn-saffron font-bold px-3.5 py-2 sm:px-6 sm:py-3 rounded-xl text-xs sm:text-[15px] inline-flex items-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>सदस्यत्व नोंदणी करा</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>

                <button
                  type="button"
                  onClick={scrollToAppSection}
                  className="mss-btn-navy font-bold px-3.5 py-2 sm:px-5 sm:py-3 rounded-xl text-xs sm:text-[15px] inline-flex items-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FDBA74]" />
                  <span>मोबाईल ॲप डाउनलोड करा</span>
                </button>
              </div>

              {/* Animated Number Counters Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-3 pt-1 sm:pt-3">
                <div className="bg-white border border-[#E7DFD4] rounded-xl px-2 sm:px-3.5 py-2 sm:py-3.5 text-center shadow-[0_4px_16px_-10px_rgba(15,23,42,0.12)]">
                  <strong className="block text-xl sm:text-[26px] font-extrabold text-[#0F172A] leading-none">
                    <AnimatedCounter target={34} suffix="+" />
                  </strong>
                  <span className="text-[11px] sm:text-xs text-slate-600 font-semibold mt-1 sm:mt-1.5 block leading-tight">
                    जिल्हा शाखा
                  </span>
                </div>

                <div className="bg-white border border-[#E7DFD4] rounded-xl px-2 sm:px-3.5 py-2 sm:py-3.5 text-center shadow-[0_4px_16px_-10px_rgba(15,23,42,0.12)]">
                  <strong className="block text-xl sm:text-[26px] font-extrabold text-[#EA580C] leading-none">
                    <AnimatedCounter target={350} suffix="+" />
                  </strong>
                  <span className="text-[11px] sm:text-xs text-slate-600 font-semibold mt-1 sm:mt-1.5 block leading-tight">
                    तालुका कार्यकारिणी
                  </span>
                </div>

                <div className="bg-white border border-[#E7DFD4] rounded-xl px-2 sm:px-3.5 py-2 sm:py-3.5 text-center shadow-[0_4px_16px_-10px_rgba(15,23,42,0.12)]">
                  <strong className="block text-xl sm:text-[26px] font-extrabold text-[#0F172A] leading-none">
                    <AnimatedCounter target={34} />
                  </strong>
                  <span className="text-[11px] sm:text-xs text-slate-600 font-semibold mt-1 sm:mt-1.5 block leading-tight">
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
                  className="bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-xl px-2 sm:px-3.5 py-2 sm:py-3.5 text-center shadow-md transition-colors cursor-pointer group"
                >
                  <strong className="block text-xl sm:text-[26px] font-extrabold text-[#FDBA74] leading-none group-hover:scale-105 transition-transform">
                    {typeof registeredMembersCount === 'number' ? (
                      <AnimatedCounter target={registeredMembersCount} />
                    ) : (
                      '...'
                    )}
                  </strong>
                  <span className="text-[11px] sm:text-xs text-slate-200 font-semibold mt-1 sm:mt-1.5 block leading-tight">
                    अधिकृत सदस्य
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Hover-Tilt Founder Profile Card */}
            <div className="lg:col-span-5">
              <div
                ref={founderCardRef}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                style={tiltStyle}
                className="bg-white text-[#0F172A] rounded-2xl border border-[#E7DFD4] shadow-[0_18px_42px_-18px_rgba(15,23,42,0.22)] overflow-hidden will-change-transform"
              >
                <div className="h-1.5 w-full bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#0F172A]" />

                <div className="p-3 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-2 sm:mb-4">
                    <span className="text-[11px] sm:text-xs font-bold text-[#C2410C] tracking-wide">
                      संस्थापक नेतृत्व · मराठा सेवा संघ
                    </span>
                    <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold text-slate-500">
                      EST. 1990
                    </span>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 mb-2.5 sm:mb-5">
                    <div className="p-[2px] sm:p-[2.5px] rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#F59E0B] via-[#EA580C] to-[#C2410C] shrink-0 shadow-sm">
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
                        className="w-16 h-16 sm:w-[88px] sm:h-[88px] rounded-[10px] sm:rounded-[13px] object-cover object-top bg-[#FFFBF5] cursor-pointer hover:scale-[1.03] transition-transform block"
                      />
                    </div>

                    <div className="min-w-0">
                      <span className="text-[11px] sm:text-xs font-semibold text-[#C2410C] block">
                        {ORG_DETAILS.founderPresident.role}
                      </span>
                      <h2 className="font-serifDevanagari text-base sm:text-xl font-extrabold text-[#0F172A] leading-tight mt-0.5">
                        <a
                          href="/founder"
                          onClick={(e) => {
                            e.preventDefault();
                            setCurrentTab('founder_profile');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="hover:text-[#EA580C] transition-colors"
                        >
                          {ORG_DETAILS.founderPresident.name}
                        </a>
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                        {ORG_DETAILS.founderPresident.education}
                      </p>
                    </div>
                  </div>

                  {/* Styled Blockquote (clean hairline surface, zero thick left bar) */}
                  <blockquote className="text-[13px] sm:text-[15px] text-slate-700 leading-snug sm:leading-relaxed italic bg-[#FFFBF5] border border-[#E7DFD4] px-3 py-2 sm:px-4 sm:py-3.5 rounded-xl mb-2.5 sm:mb-5">
                    "{ORG_DETAILS.founderPresident.message}"
                  </blockquote>

                  <div className="pt-2.5 sm:pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="bg-[#0F172A] text-white font-semibold px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs sm:text-[13px] font-mono tabular-nums allow-copy select-text">
                      कार्यालय: {ORG_DETAILS.founderPresident.phone}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentTab('founder_profile');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#EA580C] hover:text-[#C2410C] font-bold text-xs sm:text-sm inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>संपूर्ण परिचय पहा</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Actions Ribbon */}
      <section className="bg-white py-2 sm:py-4 px-2 sm:px-6 border-b border-[#E7DFD4]">
        <div className="max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-[#C2410C] block tracking-wide">
              मराठा सेवा संघ महाराष्ट्र राज्य सेवा
            </span>
            <span className="text-[13px] sm:text-base font-serifDevanagari font-bold text-[#0F172A]">
              त्वरित सेवांसाठी खालील पर्यायांवर क्लिक करा:
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={(e) => {
                triggerButtonRipple(e);
                setCurrentTab('office_bearers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#FFF7ED] hover:bg-[#EA580C] text-[#C2410C] hover:text-white font-bold px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm border border-[#FED7AA] hover:border-[#EA580C] transition-colors flex items-center gap-1.5 sm:gap-2 cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>सर्व पदाधिकारी</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                triggerButtonRipple(e);
                setCurrentTab('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white hover:bg-slate-50 text-[#0F172A] font-semibold px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm border border-slate-200 hover:border-slate-300 transition-colors flex items-center gap-1.5 sm:gap-2 cursor-pointer"
            >
              <span>बातम्या पहा</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#EA580C]" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                triggerButtonRipple(e);
                setCurrentTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white hover:bg-slate-50 text-[#0F172A] font-semibold px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer"
            >
              संपर्क साधा
            </button>
          </div>
        </div>
      </section>

      {/* 3. ताज्या घडामोडी (Latest Updates Banner Carousel) */}
      <LatestUpdatesCarousel banners={latestBanners || []} setFullScreenPhoto={setFullScreenPhoto} />

      {/* 4. Core Interactive Portal Hubs */}
      <section className="py-3 sm:py-12 max-w-[1240px] mx-auto px-2 sm:px-6">
        <RevealOnScroll className="mb-2 sm:mb-6 flex flex-col md:flex-row md:items-end justify-between gap-1.5 sm:gap-3">
          <div>
            <span className="text-[11px] sm:text-sm tracking-wide font-semibold text-[#C2410C]">
              डिजिटल सेवा केंद्र
            </span>
            <h2 className="font-serifDevanagari text-lg sm:text-3xl font-extrabold text-[#0F172A] mt-0.5">
              प्रमुख सेवा व व्यासपीठ दालन
            </h2>
          </div>
          <p className="text-xs sm:text-base text-slate-600 max-w-xl leading-snug sm:leading-relaxed">
            महाराष्ट्रातील सर्व 34 जिल्हे, 350+ तालुके व 34 विशेष कक्षांतील सभासद आणि पदाधिकाऱ्यांसाठी सर्व सेवा एकाच छताखाली उपलब्ध आहेत.
          </p>
        </RevealOnScroll>
        <MarathaSectionDivider className="mb-2.5 sm:mb-7" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-5">
          <RevealOnScroll delayMs={0}>
            <div
              onClick={() => {
                setCurrentTab('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mhs-card-interactive h-full bg-white border border-[#E7DFD4] hover:border-[#EA580C]/60 shadow-[0_6px_22px_-12px_rgba(15,23,42,0.1)] hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.18)] group p-3 sm:p-6 rounded-xl sm:rounded-2xl cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="font-serifDevanagari text-base sm:text-lg font-bold text-[#0F172A] group-hover:text-[#EA580C] transition-colors">
                  डिजिटल सदस्यत्व नोंदणी
                </h3>
                <p className="text-[13px] sm:text-sm text-slate-600 mt-1 sm:mt-2 leading-snug sm:leading-relaxed">
                  ऑनलाईन सदस्यत्व अर्ज, लाईव्ह स्थिती तपासणी, अधिकृत सभासद यादी व QR डिजिटल ओळखपत्र (PDF) डाऊनलोड सुविधा.
                </p>
              </div>
              <div className="pt-2 mt-2.5 sm:pt-3 sm:mt-5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-[#C2410C] group-hover:text-[#EA580C]">
                <span>ऑनलाईन अर्ज करा</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={60}>
            <div
              onClick={() => {
                setCurrentTab('office_bearers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mhs-card-interactive h-full bg-white border border-[#E7DFD4] hover:border-[#EA580C]/60 shadow-[0_6px_22px_-12px_rgba(15,23,42,0.1)] hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.18)] group p-3 sm:p-6 rounded-xl sm:rounded-2xl cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="font-serifDevanagari text-base sm:text-lg font-bold text-[#0F172A] group-hover:text-[#EA580C] transition-colors">
                  सर्व पदाधिकारी निर्देशिका
                </h3>
                <p className="text-[13px] sm:text-sm text-slate-600 mt-1 sm:mt-2 leading-snug sm:leading-relaxed">
                  राष्ट्रीय, केंद्रीय, प्रदेशाध्यक्ष, विभागीय अध्यक्ष, जिल्हाध्यक्ष, संभाजी ब्रिगेड, वीर भगतसिंग व शिक्षक परिषद यादी एकाच पानावर.
                </p>
              </div>
              <div className="pt-2 mt-2.5 sm:pt-3 sm:mt-5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-[#C2410C] group-hover:text-[#EA580C]">
                <span>यादी पहा</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={120}>
            <div
              onClick={() => {
                setCurrentTab('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mhs-card-interactive h-full bg-white border border-[#E7DFD4] hover:border-[#EA580C]/60 shadow-[0_6px_22px_-12px_rgba(15,23,42,0.1)] hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.18)] group p-3 sm:p-6 rounded-xl sm:rounded-2xl cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                  <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="font-serifDevanagari text-base sm:text-lg font-bold text-[#0F172A] group-hover:text-[#EA580C] transition-colors">
                  34 कक्ष, पंचसूत्री व उद्दिष्टे
                </h3>
                <p className="text-[13px] sm:text-sm text-slate-600 mt-1 sm:mt-2 leading-snug sm:leading-relaxed">
                  स्थापना इतिहास, पंचसूत्री संकल्पना, घटनेतील 20 अधिकृत उद्दिष्टे आणि सर्व 34 प्रणित कक्षांची सविस्तर माहिती.
                </p>
              </div>
              <div className="pt-2 mt-2.5 sm:pt-3 sm:mt-5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-[#C2410C] group-hover:text-[#EA580C]">
                <span>सर्व 34 कक्ष पहा</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={180}>
            <div
              onClick={() => {
                setCurrentTab('sambhaji_brigade');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mhs-card-interactive h-full bg-white border border-[#E7DFD4] hover:border-[#EA580C]/60 shadow-[0_6px_22px_-12px_rgba(15,23,42,0.1)] hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.18)] group p-3 sm:p-6 rounded-xl sm:rounded-2xl cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                  <School className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="font-serifDevanagari text-base sm:text-lg font-bold text-[#0F172A] group-hover:text-[#EA580C] transition-colors">
                  संभाजी व जिजाऊ ब्रिगेड
                </h3>
                <p className="text-[13px] sm:text-sm text-slate-600 mt-1 sm:mt-2 leading-snug sm:leading-relaxed">
                  युवा व स्त्री सक्षमीकरण, प्रबोधन चळवळ, इतिहास, प्रमुख उपक्रम आणि संघटनात्मक रचनेची अधिकृत माहिती.
                </p>
              </div>
              <div className="pt-2 mt-2.5 sm:pt-3 sm:mt-5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold">
                <span className="text-[#0F172A] group-hover:text-[#EA580C] inline-flex items-center gap-1">
                  संभाजी ब्रिगेड
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentTab('women_leadership');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[#C2410C] hover:text-white bg-[#FFF7ED] hover:bg-[#EA580C] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  जिजाऊ ब्रिगेड
                </button>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. Dedicated Mobile App Showcase Section (3D Mockup + Features + Store Buttons + QR Code) */}
      <MobileAppSection />

      {/* 6. Core Mandate & Panchasutri */}
      <section className="bg-[#F8F2E8] py-3.5 sm:py-12 border-t border-[#E7DFD4]">
        <div className="max-w-[1240px] mx-auto px-2 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-8 lg:gap-10 items-center">
            <RevealOnScroll className="lg:col-span-5 space-y-2 sm:space-y-4">
              <span className="text-[11px] sm:text-sm tracking-wide font-semibold text-[#C2410C]">
                आमचे ध्येय, पंचसूत्री व कार्यप्रणाली
              </span>
              <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#0F172A] leading-tight">
                बहुजन हिताय - बहुजन सुखाय या तत्त्वावर आधारित वैचारिक लोकचळवळ.
              </h2>
              <p className="text-[13px] sm:text-base text-slate-700 leading-snug sm:leading-relaxed">
                दि. 1 सप्टेंबर 1990 रोजी अकोला येथे स्थापन झालेल्या मराठा सेवा संघाने कुणबी, मराठा, पाटील, देशमुख, राजपूत व सर्व बहुजन घटकांच्या सर्वांगीण उन्नतीसाठी व्यापक व दूरदृष्टीचे नियोजन केले आहे.
              </p>
              <div className="pt-0.5 sm:pt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setCurrentTab('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mss-btn-saffron font-bold text-xs sm:text-base px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl inline-flex items-center gap-1.5 sm:gap-2 cursor-pointer"
                >
                  <span>34 कक्ष, पंचसूत्री व 20 उद्दिष्टे वाचा</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                </button>
              </div>
            </RevealOnScroll>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
              {[
                {
                  num: '01',
                  title: 'शिक्षण सत्ता व विद्यार्थी विकास',
                  desc: 'राजर्षी शाहू महाराज शिक्षण परिषद, वसतिगृह कक्ष, वीर भगतसिंग विद्यार्थी परिषद व स्पर्धा परीक्षा केंद्रांच्या माध्यमातून उच्चशिक्षित युवा पिढी घडविणे.',
                },
                {
                  num: '02',
                  title: 'अर्थसत्ता, उद्योग व सहकार',
                  desc: 'उद्योजक कक्ष, अर्थकोष कक्ष, कृषी परिषद व सहकार कक्षाच्या माध्यमातून व्यापार, उद्योग व शेतीपूरक व्यवसायात स्वावलंबी समाज निर्माण करणे.',
                },
                {
                  num: '03',
                  title: '34 कक्ष व सामाजिक सेवा',
                  desc: 'जिजाऊ ब्रिगेड, संभाजी ब्रिगेड, न्यायदान कक्ष, वधू-वर सूचक कक्ष, व्यसनमुक्ती व आरोग्य कक्षांमार्फत सर्वसमावेशक समाजकार्य.',
                },
                {
                  num: '04',
                  title: 'साहित्य, प्रबोधन व डिजिटल संघटन',
                  desc: 'मराठा मार्ग मुखपत्र, जिजाई प्रकाशन, आंतरराष्ट्रीय जिजाऊ जन्मोत्सव तसेच ऑनलाईन सदस्यत्व व डिजिटल ओळखपत्रांमार्फत पारदर्शक कारभार.',
                },
              ].map((item, idx) => (
                <RevealOnScroll key={item.num} delayMs={idx * 60}>
                  <div className="h-full bg-white border border-[#E7DFD4] p-2.5 sm:p-5 rounded-xl sm:rounded-2xl shadow-[0_4px_16px_-10px_rgba(15,23,42,0.1)] hover:border-[#EA580C]/50 transition-colors">
                    <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA] flex items-center justify-center font-bold mb-1.5 sm:mb-3 text-xs sm:text-sm font-mono">
                      {item.num}
                    </div>
                    <h3 className="font-serifDevanagari font-bold text-base sm:text-lg text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="text-[13px] sm:text-sm text-slate-600 mt-1 leading-snug sm:leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Original Size Photo Lightbox Modal */}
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
    <section className="py-2.5 sm:py-8 max-w-[1240px] mx-auto px-2 sm:px-6">
      <div className="mb-1.5 sm:mb-3 flex items-center justify-between">
        <div>
          <span className="text-[11px] sm:text-sm tracking-wide font-semibold text-[#C2410C]">
            अधिकृत प्रसिद्धी व बॅनर्स
          </span>
          <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#0F172A] mt-0.5">
            ताज्या घडामोडी
          </h2>
        </div>
        {activeBanners.length > 1 && (
          <span className="text-xs sm:text-sm font-mono tabular-nums font-bold text-slate-600">
            {safeIndex + 1} / {activeBanners.length}
          </span>
        )}
      </div>
      <MarathaSectionDivider className="mb-2 sm:mb-4" />

      <div
        className="w-full bg-white border border-[#E7DFD4] shadow-[0_8px_24px_-14px_rgba(15,23,42,0.12)] rounded-xl sm:rounded-2xl overflow-hidden select-none"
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
        <div className="px-2.5 sm:px-6 py-2 sm:py-3.5 bg-[#FFFBF5] border-b border-[#E7DFD4] space-y-0.5 sm:space-y-1">
          <span className="text-[11px] sm:text-sm font-semibold text-[#C2410C]">
            ताज्या घडामोडी · {toEnglishDigits(current.date)}
          </span>
          {current.title && (
            <h3 className="font-serifDevanagari text-[15px] sm:text-xl font-bold text-[#0F172A] leading-snug">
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
                className="absolute left-1.5 sm:left-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-[#EA580C] text-[#0F172A] hover:text-white w-8 h-9 sm:w-10 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md transition-colors cursor-pointer border border-slate-200 z-10 font-bold text-lg sm:text-xl"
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
                className="absolute right-1.5 sm:right-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-[#EA580C] text-[#0F172A] hover:text-white w-8 h-9 sm:w-10 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md transition-colors cursor-pointer border border-slate-200 z-10 font-bold text-lg sm:text-xl"
                aria-label="पुढील फोटो"
                title="पुढील फोटो"
              >
                ›
              </button>
            </>
          )}
        </div>

        {(hasSummary || activeBanners.length > 1) && (
          <div className="px-2.5 sm:px-6 py-2 sm:py-3 bg-[#FFFBF5] border-t border-[#E7DFD4] space-y-1.5 sm:space-y-2.5">
            {hasSummary && (
              <p className="text-[13px] sm:text-base text-slate-700 leading-snug sm:leading-relaxed">
                {toEnglishDigits(current.summary)}
              </p>
            )}

            {activeBanners.length > 1 && (
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={prevBanner}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#FFF7ED] border border-slate-200 text-xs sm:text-sm font-semibold text-[#0F172A] cursor-pointer transition-colors"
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
                          : 'bg-slate-300 hover:bg-[#F97316] w-2'
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                  {activeBanners.length > 12 && (
                    <span className="text-xs font-mono text-slate-500 ml-1">
                      ({safeIndex + 1}/{activeBanners.length})
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={nextBanner}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#FFF7ED] border border-slate-200 text-xs sm:text-sm font-semibold text-[#0F172A] cursor-pointer transition-colors"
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
