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
import {
  MarathaFortBackdrop,
  MarathaSectionDivider,
  WavingBhagwaFlag,
} from './MarathaHeritageMotifs';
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
    <div className="mss-theme-canvas text-[#3A0E1E]">
      {/* 1. Dynamic Split-Screen Hero Section with Subtle Sahyadri Fort Ramparts & Natural Waving Bhagwa Dhwaj */}
      <section className="mss-theme-hero relative overflow-hidden py-3 sm:py-9 lg:py-11 px-2.5 sm:px-6 border-b border-[#F5CFC7]">
        {/* Atmospheric Ancient Sahyadri Fort Rampart Silhouette along bottom edge */}
        <MarathaFortBackdrop className="absolute bottom-0 right-0 w-[340px] sm:w-[560px] lg:w-[680px] text-[#EA580C]/[0.065]" />

        <div className="max-w-[1240px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-8 lg:gap-10 items-center">
            {/* Left Column: Registration Badge + Natural Waving Bhagwa Flag, Title, CTAs & Animated Counters */}
            <div className="lg:col-span-7 space-y-2.5 sm:space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#F5CFC7] text-[#6B1D3A] text-xs sm:text-[14px] font-bold shadow-2xs">
                  <ShieldCheck className="w-4 h-4 text-[#BE185D] shrink-0" />
                  <span>नोंदणीकृत सामाजिक संघटना · क्र. {ORG_DETAILS.registrationShort}</span>
                </div>

                {/* Naturally Fluttering Bhagwa Jaripatka on Fort Bastion */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <WavingBhagwaFlag className="w-[78px] h-[45px] sm:w-[104px] sm:h-[60px]" />
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
                <button
                  type="button"
                  onClick={handleHeroLogoTap}
                  aria-label="मराठा सेवा संघ महाराष्ट्र राज्य अधिकृत मानचिन्ह"
                  className="shrink-0 p-[2.5px] sm:p-[3px] rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#FDE68A] via-[#EA580C] to-[#BE185D] shadow-[0_8px_20px_-8px_rgba(234,88,12,0.38)] focus:outline-none touch-manipulation select-none cursor-pointer"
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
                    className="w-14 h-14 sm:w-20 sm:h-20 md:w-[88px] md:h-[88px] object-contain rounded-[10px] sm:rounded-[13px] bg-[#F8D200] block"
                  />
                </button>

                <h1 className="min-w-0 font-serifDevanagari text-[clamp(1.85rem,4.7vw,3.6rem)] font-extrabold leading-[1.12] tracking-tight text-[#3A0E1E] [text-wrap:balance]">
                  मराठा सेवा संघ
                  <span className="block text-[#6B1D3A] text-[clamp(1rem,2.3vw,1.8rem)] font-bold mt-0.5 sm:mt-1 leading-snug">
                    महाराष्ट्र राज्य · <span className="text-[#C2410C]">बहुजन हिताय - बहुजन सुखाय</span>
                  </span>
                </h1>
              </div>

              <p className="text-[14.5px] sm:text-[17.5px] text-[#522434] leading-snug sm:leading-relaxed max-w-2xl">
                दि. 1 सप्टेंबर 1990 रोजी अकोला येथे स्थापित — शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीद्वारे व 34 विशेष कक्षांच्या माध्यमातून कार्यरत राज्यस्तरीय सामाजिक व्यासपीठ.
              </p>

              {/* Primary Saffron-Gold & Orchid-Crimson CTAs */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setCurrentTab('membership');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mss-btn-saffron font-extrabold px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl text-[13.5px] sm:text-[15.5px] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>सदस्यत्व नोंदणी करा</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={scrollToAppSection}
                  className="mss-btn-royal-blue font-bold px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl text-[13.5px] sm:text-[15.5px] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Smartphone className="w-4 h-4 text-white" />
                  <span>मोबाईल ॲप डाउनलोड करा</span>
                </button>
              </div>

              {/* Animated Glossy Stat Plaques Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 pt-1 sm:pt-2.5">
                <div className="mss-glossy-blue rounded-2xl px-2.5 sm:px-3.5 py-2.5 sm:py-3.5 text-center">
                  <div className="w-8 h-[3px] rounded-full bg-[#DB2777] mx-auto mb-1.5" />
                  <strong className="block text-[22px] sm:text-[28px] font-extrabold text-[#3A0E1E] leading-none">
                    <AnimatedCounter target={34} suffix="+" />
                  </strong>
                  <span className="text-[12.5px] sm:text-[13.5px] text-[#522434] font-bold mt-1 block leading-tight">
                    जिल्हा शाखा
                  </span>
                </div>

                <div className="mss-glossy-amber rounded-2xl px-2.5 sm:px-3.5 py-2.5 sm:py-3.5 text-center">
                  <div className="w-8 h-[3px] rounded-full bg-[#EA580C] mx-auto mb-1.5" />
                  <strong className="block text-[22px] sm:text-[28px] font-extrabold text-[#C2410C] leading-none">
                    <AnimatedCounter target={350} suffix="+" />
                  </strong>
                  <span className="text-[12.5px] sm:text-[13.5px] text-[#522434] font-bold mt-1 block leading-tight">
                    तालुका कार्यकारिणी
                  </span>
                </div>

                <div className="mss-glossy-emerald rounded-2xl px-2.5 sm:px-3.5 py-2.5 sm:py-3.5 text-center">
                  <div className="w-8 h-[3px] rounded-full bg-[#15803D] mx-auto mb-1.5" />
                  <strong className="block text-[22px] sm:text-[28px] font-extrabold text-[#064E30] leading-none">
                    <AnimatedCounter target={34} />
                  </strong>
                  <span className="text-[12.5px] sm:text-[13.5px] text-[#522434] font-bold mt-1 block leading-tight">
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
                  className="mss-sapphire-showcase rounded-2xl px-2.5 sm:px-3.5 py-2.5 sm:py-3.5 text-center transition-transform hover:-translate-y-0.5 cursor-pointer group"
                >
                  <div className="w-8 h-[3px] rounded-full bg-[#EA580C] mx-auto mb-1.5" />
                  <strong className="block text-[22px] sm:text-[28px] font-extrabold text-[#C2410C] leading-none group-hover:scale-105 transition-transform">
                    {typeof registeredMembersCount === 'number' ? (
                      <AnimatedCounter target={registeredMembersCount} />
                    ) : (
                      '...'
                    )}
                  </strong>
                  <span className="text-[12.5px] sm:text-[13.5px] text-[#3A0E1E] font-bold mt-1 block leading-tight">
                    अधिकृत सदस्य
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Clean White Interactive Hover-Tilt Founder Profile Card with Ornate Rim Trim */}
            <div className="lg:col-span-5">
              <div
                ref={founderCardRef}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                style={tiltStyle}
                className="mss-glossy-card border-[#F5CFC7] text-[#3A0E1E] rounded-2xl overflow-hidden will-change-transform"
              >
                <div className="h-[4px] w-full mss-ornate-mosaic" />

                <div className="p-3.5 sm:p-5.5">
                  <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-4">
                    <span className="text-xs sm:text-[13.5px] font-bold text-[#BE185D] tracking-wide">
                      संस्थापक नेतृत्व · मराठा सेवा संघ
                    </span>
                    <span className="text-xs font-mono font-bold text-[#7D4C5D]">
                      EST. 1990
                    </span>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="p-[2.5px] rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#FDE68A] via-[#EA580C] to-[#BE185D] shrink-0 shadow-sm">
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
                        className="w-16 h-16 sm:w-[88px] sm:h-[88px] rounded-[10px] sm:rounded-[13px] object-cover object-top bg-[#FFFDF9] cursor-pointer hover:scale-[1.03] transition-transform block"
                      />
                    </div>

                    <div className="min-w-0">
                      <span className="text-xs sm:text-[13.5px] font-bold text-[#C2410C] block">
                        {ORG_DETAILS.founderPresident.role}
                      </span>
                      <h2 className="font-serifDevanagari text-[18px] sm:text-[22px] font-extrabold text-[#3A0E1E] leading-tight mt-0.5">
                        <a
                          href="/founder"
                          onClick={(e) => {
                            e.preventDefault();
                            setCurrentTab('founder_profile');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="hover:text-[#BE185D] transition-colors"
                        >
                          {ORG_DETAILS.founderPresident.name}
                        </a>
                      </h2>
                      <p className="text-[13px] sm:text-[15px] text-[#522434] mt-0.5 font-semibold">
                        {ORG_DETAILS.founderPresident.education}
                      </p>
                    </div>
                  </div>

                  {/* Styled Blockquote */}
                  <blockquote className="text-[14px] sm:text-[15.5px] text-[#522434] leading-snug sm:leading-relaxed italic mss-glossy-blue px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl mb-3 sm:mb-4">
                    "{ORG_DETAILS.founderPresident.message}"
                  </blockquote>

                  <div className="pt-2.5 sm:pt-3.5 border-t border-[#F5CFC7] flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="mss-btn-royal-blue font-semibold px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-[13.5px] font-mono tabular-nums allow-copy select-text">
                      कार्यालय: {ORG_DETAILS.founderPresident.phone}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentTab('founder_profile');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#6B1D3A] hover:text-[#C2410C] font-extrabold text-[13.5px] sm:text-[15px] inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>संपूर्ण परिचय पहा</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Actions Ribbon */}
      <section className="mss-glossy-card border-x-0 border-t-0 py-2.5 sm:py-4 px-2.5 sm:px-6 border-b border-[#F5CFC7]">
        <div className="max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <div>
            <span className="text-xs sm:text-[13px] font-bold text-[#BE185D] block tracking-wide">
              मराठा सेवा संघ महाराष्ट्र राज्य सेवा
            </span>
            <span className="text-[14.5px] sm:text-[17px] font-serifDevanagari font-extrabold text-[#3A0E1E]">
              त्वरित सेवांसाठी खालील पर्यायांवर क्लिक करा:
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={(e) => {
                triggerButtonRipple(e);
                setCurrentTab('office_bearers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mss-btn-saffron font-extrabold px-3.5 py-2 sm:px-4.5 sm:py-2.5 rounded-xl text-[13px] sm:text-[14.5px] flex items-center gap-1.5 sm:gap-2 cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>सर्व पदाधिकारी</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                triggerButtonRipple(e);
                setCurrentTab('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mss-glossy-blue hover:border-[#DB2777] text-[#3A0E1E] font-bold px-3.5 py-2 sm:px-4.5 sm:py-2.5 rounded-xl text-[13px] sm:text-[14.5px] transition-colors flex items-center gap-1.5 sm:gap-2 cursor-pointer"
            >
              <span>बातम्या पहा</span>
              <ArrowRight className="w-4 h-4 text-[#BE185D]" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                triggerButtonRipple(e);
                setCurrentTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mss-glossy-card hover:border-[#EA580C] text-[#3A0E1E] font-bold px-3.5 py-2 sm:px-4.5 sm:py-2.5 rounded-xl text-[13px] sm:text-[14.5px] transition-colors cursor-pointer"
            >
              संपर्क साधा
            </button>
          </div>
        </div>
      </section>

      {/* 3. ताज्या घडामोडी (Latest Updates Banner Carousel) */}
      <LatestUpdatesCarousel banners={latestBanners || []} setFullScreenPhoto={setFullScreenPhoto} />

      {/* 4. Core Interactive Portal Hubs (Clean White & Subtle Saffron-Rose Tint Architecture) */}
      <section className="py-4 sm:py-11 max-w-[1240px] mx-auto px-2.5 sm:px-6">
        <RevealOnScroll className="mb-2.5 sm:mb-6 flex flex-col md:flex-row md:items-end justify-between gap-1.5 sm:gap-3">
          <div>
            <span className="text-xs sm:text-[14.5px] tracking-wide font-bold text-[#BE185D]">
              डिजिटल सेवा केंद्र
            </span>
            <h2 className="font-serifDevanagari text-[22px] sm:text-3xl font-extrabold text-[#3A0E1E] mt-0.5">
              प्रमुख सेवा व व्यासपीठ दालन
            </h2>
          </div>
          <p className="text-[14px] sm:text-[16.5px] text-[#522434] max-w-xl leading-snug sm:leading-relaxed">
            महाराष्ट्रातील सर्व 34 जिल्हे, 350+ तालुके व 34 विशेष कक्षांतील सभासद आणि पदाधिकाऱ्यांसाठी सर्व सेवा एकाच छताखाली उपलब्ध आहेत.
          </p>
        </RevealOnScroll>
        <MarathaSectionDivider className="mb-3 sm:mb-6" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
          <RevealOnScroll delayMs={0}>
            <div
              onClick={() => {
                setCurrentTab('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mhs-card-interactive h-full mss-glossy-blue hover:border-[#DB2777]/65 group p-3.5 sm:p-5.5 rounded-2xl cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-[3.5px] rounded-full bg-[#DB2777] mb-3" />
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl mss-icon-blue flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[12px] sm:text-[13px] font-bold text-[#BE185D]">
                      ऑनलाईन सभासद पोर्टल
                    </span>
                    <h3 className="font-serifDevanagari text-[17.5px] sm:text-[19px] font-extrabold text-[#3A0E1E] group-hover:text-[#BE185D] transition-colors leading-snug">
                      डिजिटल सदस्यत्व नोंदणी
                    </h3>
                  </div>
                </div>
                <p className="text-[14px] sm:text-[15px] text-[#522434] mt-2.5 leading-snug sm:leading-relaxed">
                  ऑनलाईन सदस्यत्व अर्ज, लाईव्ह स्थिती तपासणी, अधिकृत सभासद यादी व QR डिजिटल ओळखपत्र (PDF) डाऊनलोड सुविधा.
                </p>
              </div>
              <div className="pt-2.5 mt-3 sm:pt-3 sm:mt-4 border-t border-[#F9A8D4]/60 flex items-center justify-between text-[13.5px] sm:text-[14.5px] font-extrabold text-[#9D174D]">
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
              className="mhs-card-interactive h-full mss-glossy-amber hover:border-[#EA580C]/65 group p-3.5 sm:p-5.5 rounded-2xl cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-[3.5px] rounded-full bg-[#EA580C] mb-3" />
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl mss-icon-amber flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[12px] sm:text-[13px] font-bold text-[#C2410C]">
                      राज्य व जिल्हा नेतृत्व
                    </span>
                    <h3 className="font-serifDevanagari text-[17.5px] sm:text-[19px] font-extrabold text-[#3A0E1E] group-hover:text-[#C2410C] transition-colors leading-snug">
                      सर्व पदाधिकारी निर्देशिका
                    </h3>
                  </div>
                </div>
                <p className="text-[14px] sm:text-[15px] text-[#522434] mt-2.5 leading-snug sm:leading-relaxed">
                  राष्ट्रीय, केंद्रीय, प्रदेशाध्यक्ष, विभागीय अध्यक्ष, जिल्हाध्यक्ष, संभाजी ब्रिगेड, वीर भगतसिंग व शिक्षक परिषद यादी एकाच पानावर.
                </p>
              </div>
              <div className="pt-2.5 mt-3 sm:pt-3 sm:mt-4 border-t border-[#FDBA74]/70 flex items-center justify-between text-[13.5px] sm:text-[14.5px] font-extrabold text-[#C2410C]">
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
              className="mhs-card-interactive h-full mss-glossy-emerald hover:border-[#15803D]/60 group p-3.5 sm:p-5.5 rounded-2xl cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-[3.5px] rounded-full bg-[#15803D] mb-3" />
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl mss-icon-emerald flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[12px] sm:text-[13px] font-bold text-[#15803D]">
                      संघटनेची वैचारिक बैठक
                    </span>
                    <h3 className="font-serifDevanagari text-[17.5px] sm:text-[19px] font-extrabold text-[#3A0E1E] group-hover:text-[#15803D] transition-colors leading-snug">
                      34 कक्ष, पंचसूत्री व उद्दिष्टे
                    </h3>
                  </div>
                </div>
                <p className="text-[14px] sm:text-[15px] text-[#522434] mt-2.5 leading-snug sm:leading-relaxed">
                  स्थापना इतिहास, पंचसूत्री संकल्पना, घटनेतील 20 अधिकृत उद्दिष्टे आणि सर्व 34 प्रणित कक्षांची सविस्तर माहिती.
                </p>
              </div>
              <div className="pt-2.5 mt-3 sm:pt-3 sm:mt-4 border-t border-[#A7F3D0] flex items-center justify-between text-[13.5px] sm:text-[14.5px] font-extrabold text-[#15803D]">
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
              className="mhs-card-interactive h-full mss-glossy-blue hover:border-[#DB2777]/65 group p-3.5 sm:p-5.5 rounded-2xl cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-[3.5px] rounded-full bg-[#9D174D] mb-3" />
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl mss-icon-blue flex items-center justify-center shrink-0">
                    <School className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[12px] sm:text-[13px] font-bold text-[#BE185D]">
                      युवा व महिला सक्षमीकरण
                    </span>
                    <h3 className="font-serifDevanagari text-[17.5px] sm:text-[19px] font-extrabold text-[#3A0E1E] group-hover:text-[#BE185D] transition-colors leading-snug">
                      संभाजी व जिजाऊ ब्रिगेड
                    </h3>
                  </div>
                </div>
                <p className="text-[14px] sm:text-[15px] text-[#522434] mt-2.5 leading-snug sm:leading-relaxed">
                  युवा व स्त्री सक्षमीकरण, प्रबोधन चळवळ, इतिहास, प्रमुख उपक्रम आणि संघटनात्मक रचनेची अधिकृत माहिती.
                </p>
              </div>
              <div className="pt-2.5 mt-3 sm:pt-3 sm:mt-4 border-t border-[#F9A8D4]/60 flex items-center justify-between gap-2 text-[13.5px] sm:text-[14.5px] font-extrabold">
                <span className="text-[#9D174D] group-hover:text-[#BE185D] inline-flex items-center gap-1">
                  संभाजी ब्रिगेड
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentTab('women_leadership');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[#3A0E1E] hover:text-white bg-[#FDBA74] hover:bg-[#9D174D] px-3 py-1 rounded-xl transition-colors cursor-pointer font-bold"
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
      <section className="mss-theme-canvas py-4 sm:py-11 border-t border-[#F5CFC7]">
        <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-10 items-center">
            <RevealOnScroll className="lg:col-span-5 space-y-2.5 sm:space-y-4">
              <span className="text-xs sm:text-[14.5px] tracking-wide font-bold text-[#BE185D]">
                आमचे ध्येय, पंचसूत्री व कार्यप्रणाली
              </span>
              <h2 className="font-serifDevanagari text-[22px] sm:text-3xl font-extrabold text-[#3A0E1E] leading-tight">
                बहुजन हिताय - बहुजन सुखाय या तत्त्वावर आधारित वैचारिक लोकचळवळ.
              </h2>
              <p className="text-[14.5px] sm:text-[16.5px] text-[#522434] leading-snug sm:leading-relaxed">
                दि. 1 सप्टेंबर 1990 रोजी अकोला येथे स्थापन झालेल्या मराठा सेवा संघाने कुणबी, मराठा, पाटील, देशमुख, राजपूत व सर्व बहुजन घटकांच्या सर्वांगीण उन्नतीसाठी व्यापक व दूरदृष्टीचे नियोजन केले आहे.
              </p>
              <div className="pt-1 sm:pt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRipple(e);
                    setCurrentTab('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mss-btn-royal-blue font-bold text-[14px] sm:text-[15.5px] px-4.5 py-2.5 sm:px-5.5 sm:py-3 rounded-xl inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>34 कक्ष, पंचसूत्री व 20 उद्दिष्टे वाचा</span>
                  <ArrowRight className="w-4 h-4 text-[#FDE68A]" />
                </button>
              </div>
            </RevealOnScroll>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
              {[
                {
                  num: '01',
                  cardClass: 'mss-glossy-blue',
                  barClass: 'bg-[#DB2777]',
                  iconClass: 'mss-icon-blue',
                  title: 'शिक्षण सत्ता व विद्यार्थी विकास',
                  desc: 'राजर्षी शाहू महाराज शिक्षण परिषद, वसतिगृह कक्ष, वीर भगतसिंग विद्यार्थी परिषद व स्पर्धा परीक्षा केंद्रांच्या माध्यमातून उच्चशिक्षित युवा पिढी घडविणे.',
                },
                {
                  num: '02',
                  cardClass: 'mss-glossy-amber',
                  barClass: 'bg-[#EA580C]',
                  iconClass: 'mss-icon-amber',
                  title: 'अर्थसत्ता, उद्योग व सहकार',
                  desc: 'उद्योजक कक्ष, अर्थकोष कक्ष, कृषी परिषद व सहकार कक्षाच्या माध्यमातून व्यापार, उद्योग व शेतीपूरक व्यवसायात स्वावलंबी समाज निर्माण करणे.',
                },
                {
                  num: '03',
                  cardClass: 'mss-glossy-emerald',
                  barClass: 'bg-[#15803D]',
                  iconClass: 'mss-icon-emerald',
                  title: '34 कक्ष व सामाजिक सेवा',
                  desc: 'जिजाऊ ब्रिगेड, संभाजी ब्रिगेड, न्यायदान कक्ष, वधू-वर सूचक कक्ष, व्यसनमुक्ती व आरोग्य कक्षांमार्फत सर्वसमावेशक समाजकार्य.',
                },
                {
                  num: '04',
                  cardClass: 'mss-glossy-blue',
                  barClass: 'bg-[#9D174D]',
                  iconClass: 'mss-icon-blue',
                  title: 'साहित्य, प्रबोधन व डिजिटल संघटन',
                  desc: 'मराठा मार्ग मुखपत्र, जिजाई प्रकाशन, आंतरराष्ट्रीय जिजाऊ जन्मोत्सव तसेच ऑनलाईन सदस्यत्व व डिजिटल ओळखपत्रांमार्फत पारदर्शक कारभार.',
                },
              ].map((item, idx) => (
                <RevealOnScroll key={item.num} delayMs={idx * 60}>
                  <div className={`h-full ${item.cardClass} p-3.5 sm:p-5 rounded-2xl transition-transform hover:-translate-y-0.5`}>
                    <div className={`w-10 h-[3.5px] rounded-full ${item.barClass} mb-2.5`} />
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${item.iconClass} flex items-center justify-center font-extrabold text-sm sm:text-base font-mono shrink-0`}>
                        {item.num}
                      </div>
                      <h3 className="font-serifDevanagari font-extrabold text-[17px] sm:text-[18.5px] text-[#3A0E1E] leading-snug pt-0.5">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[14px] sm:text-[15px] text-[#522434] mt-2 leading-snug sm:leading-relaxed">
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
    <section className="py-3 sm:py-8 max-w-[1240px] mx-auto px-2.5 sm:px-6">
      <div className="mb-2 sm:mb-3 flex items-center justify-between">
        <div>
          <span className="text-xs sm:text-[14.5px] tracking-wide font-bold text-[#BE185D]">
            अधिकृत प्रसिद्धी व बॅनर्स
          </span>
          <h2 className="font-serifDevanagari text-[20px] sm:text-2xl font-extrabold text-[#3A0E1E] mt-0.5">
            ताज्या घडामोडी
          </h2>
        </div>
        {activeBanners.length > 1 && (
          <span className="text-xs sm:text-sm font-mono tabular-nums font-bold text-[#6B1D3A] bg-white border border-[#F5CFC7] px-2.5 py-0.5 rounded-full">
            {safeIndex + 1} / {activeBanners.length}
          </span>
        )}
      </div>
      <MarathaSectionDivider className="mb-2.5 sm:mb-4" />

      <div
        className="w-full mss-glossy-card rounded-2xl overflow-hidden select-none"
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
        <div className="px-3 sm:px-6 py-2.5 sm:py-3.5 bg-gradient-to-r from-[#FFF8F4] via-[#FFFFFF] to-[#FDF2F8] border-b border-[#F5CFC7] space-y-0.5 sm:space-y-1">
          <span className="text-xs sm:text-[14px] font-bold text-[#C2410C]">
            ताज्या घडामोडी · {toEnglishDigits(current.date)}
          </span>
          {current.title && (
            <h3 className="font-serifDevanagari text-[16.5px] sm:text-[21px] font-extrabold text-[#3A0E1E] leading-snug">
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
                className="absolute left-1.5 sm:left-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-[#BE185D] text-[#3A0E1E] hover:text-white w-8 h-9 sm:w-10 sm:h-12 rounded-xl flex items-center justify-center shadow-md transition-colors cursor-pointer border border-[#F5CFC7] z-10 font-bold text-lg sm:text-xl"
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
                className="absolute right-1.5 sm:right-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-[#BE185D] text-[#3A0E1E] hover:text-white w-8 h-9 sm:w-10 sm:h-12 rounded-xl flex items-center justify-center shadow-md transition-colors cursor-pointer border border-[#F5CFC7] z-10 font-bold text-lg sm:text-xl"
                aria-label="पुढील फोटो"
                title="पुढील फोटो"
              >
                ›
              </button>
            </>
          )}
        </div>

        {(hasSummary || activeBanners.length > 1) && (
          <div className="px-3 sm:px-6 py-2.5 sm:py-3.5 bg-[#FFFBF9] border-t border-[#F5CFC7] space-y-2">
            {hasSummary && (
              <p className="text-[14.5px] sm:text-[16.5px] text-[#522434] leading-snug sm:leading-relaxed">
                {toEnglishDigits(current.summary)}
              </p>
            )}

            {activeBanners.length > 1 && (
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={prevBanner}
                  className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#FDF2F8] border border-[#F5CFC7] text-xs sm:text-sm font-bold text-[#3A0E1E] cursor-pointer transition-colors"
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
                          : 'bg-[#F5CFC7] hover:bg-[#DB2777] w-2'
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                  {activeBanners.length > 12 && (
                    <span className="text-xs font-mono text-[#7D4C5D] ml-1">
                      ({safeIndex + 1}/{activeBanners.length})
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={nextBanner}
                  className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#FDF2F8] border border-[#F5CFC7] text-xs sm:text-sm font-bold text-[#3A0E1E] cursor-pointer transition-colors"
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
