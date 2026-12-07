import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight, ShieldCheck, Users, School, Award,
  Layers, Phone, X, Camera
} from 'lucide-react';
import { ORG_DETAILS, NewsItem, LatestBannerItem } from '../data/mahasanghData';
import { toEnglishDigits } from '../utils/formatters';
import { AnimatedCounter } from '../utils/animations';
import { optimizeCloudinaryImageUrl } from '../utils/imageOptimize';
import { useFounderPhoto } from '../utils/founderPhoto';
import { resolvePublicUrl } from '../utils/publicUrl';
import {
  MarathaMehraabCrest,
  RajmudraCornerAccents,
  MarathaSectionDivider,
} from './MarathaHeritageMotifs';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeTabProps {
  setCurrentTab: (tab: string) => void;
  onSelectNews: (news: NewsItem) => void;
  newsList?: NewsItem[];
  latestBanners?: LatestBannerItem[];
  registeredMembersCount?: number | null;
}

export const HomeTab: React.FC<HomeTabProps> = ({ setCurrentTab, latestBanners, registeredMembersCount }) => {
  const [fullScreenPhoto, setFullScreenPhoto] = useState<string | null>(null);
  const { photoSrc: founderPhotoSrc, updateFromFile: updateFounderPhoto } = useFounderPhoto();
  const founderPhotoInputRef = useRef<HTMLInputElement | null>(null);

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
    <div className="mss-theme-canvas text-[#351410]">
      {/* Hero Section: Rich Royal Crimson-Maroon to Terracotta/Bronze with Sahyadri Raigad Fort Watermark */}
      <section className="relative mss-theme-hero text-[#FDFBF7] py-6 sm:py-9 lg:py-11 px-3 sm:px-6 overflow-hidden border-b-2 border-[#C59B27]/75">
        {/* Historic Sahyadri Raigad Fort Ramparts & Mahadarwaja Silhouette Watermark (14% Opacity) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        >
          <img
            src={resolvePublicUrl('/images/raigad-fort-backdrop.jpg')}
            alt=""
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-right-bottom opacity-[0.15] mix-blend-luminosity scale-[1.02]"
          />
          {/* Measured Royal Contrast Gradient Scrim so Devanagari text stays razor-sharp */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(64, 12, 12, 0.88) 0%, rgba(86, 20, 14, 0.68) 46%, rgba(120, 36, 18, 0.42) 78%, rgba(64, 12, 12, 0.72) 100%)',
            }}
          />
          {/* Faint Octagonal Rajmudra Geometric Watermark Motif */}
          <svg
            viewBox="0 0 240 240"
            className="hidden md:block absolute -left-14 top-1/2 -translate-y-1/2 w-[300px] h-[300px] text-[#F2D06B] opacity-[0.06]"
          >
            <polygon
              points="72,10 168,10 230,72 230,168 168,230 72,230 10,168 10,72"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <polygon
              points="80,24 160,24 216,80 216,160 160,216 80,216 24,160 24,80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="120" cy="120" r="68" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>

        {/* Ornate Antique Gold Double-Line Frame (Inspired by Octagonal Rajmudra Geometry) */}
        <div className="relative max-w-[1260px] mx-auto mss-rajmudra-frame rounded-2xl px-4 py-6 sm:px-7 sm:py-8 lg:px-9 lg:py-9 bg-[#3C0909]/25 backdrop-blur-[1px]">
          <RajmudraCornerAccents />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column: Authoritative Mission Statement & Elevated 3D Stat Counters */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 text-[#F8DF95] text-xs sm:text-sm font-bold tracking-wide">
                <ShieldCheck className="w-4 h-4 text-[#F2D06B] shrink-0" />
                <span>नोंदणीकृत सामाजिक संघटना · नोंदणी क्र. {ORG_DETAILS.registrationShort}</span>
              </div>

              {/* Heading with Soft Radial Golden Spotlight Glow */}
              <div className="relative inline-block">
                <div
                  aria-hidden="true"
                  className="absolute -inset-x-8 -inset-y-5 rounded-full pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse 68% 62% at 38% 50%, rgba(242, 208, 107, 0.30) 0%, rgba(197, 155, 39, 0.12) 48%, transparent 74%)',
                  }}
                />
                <h1 className="relative font-serifDevanagari text-3xl sm:text-4xl md:text-5xl font-black leading-[1.18] tracking-tight text-[#FFFDF7] mss-hero-title-shadow">
                  मराठा सेवा संघ
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#F8EBDA] leading-relaxed max-w-2xl font-normal drop-shadow-[0_1px_4px_rgba(32,5,5,0.45)]">
                दि. 22 जुलै 1990 रोजी अकोला येथे स्थापित — शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीद्वारे व 34 विशेष कक्षांच्या माध्यमातून बहुजन हिताय - बहुजन सुखाय कार्यरत असलेले राज्यस्तरीय व्यासपीठ.
              </p>

              {/* Elevated 3D Metallic Stat Counter Strip + Glossy Gold-to-Saffron Members CTA */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1 items-stretch">
                <div className="sm:col-span-7 grid grid-cols-3 gap-2 sm:gap-2.5">
                  <div className="mss-stat-plaque rounded-xl px-2.5 py-3 text-center flex flex-col justify-center">
                    <strong className="block text-xl sm:text-2xl md:text-[26px] font-black font-mono tabular-nums text-[#4A0E0E] leading-none">
                      <AnimatedCounter target={34} />
                    </strong>
                    <span className="text-[11px] sm:text-xs text-[#6B4332] font-bold tracking-wide mt-1.5 leading-tight">
                      जिल्हा शाखा
                    </span>
                  </div>

                  <div className="mss-stat-plaque rounded-xl px-2.5 py-3 text-center flex flex-col justify-center">
                    <strong className="block text-xl sm:text-2xl md:text-[26px] font-black font-mono tabular-nums text-[#8C2D19] leading-none">
                      <AnimatedCounter target={350} suffix="+" />
                    </strong>
                    <span className="text-[11px] sm:text-xs text-[#6B4332] font-bold tracking-wide mt-1.5 leading-tight">
                      तालुका कार्यकारिणी
                    </span>
                  </div>

                  <div className="mss-stat-plaque rounded-xl px-2.5 py-3 text-center flex flex-col justify-center">
                    <strong className="block text-xl sm:text-2xl md:text-[26px] font-black font-mono tabular-nums text-[#A84214] leading-none">
                      <AnimatedCounter target={34} />
                    </strong>
                    <span className="text-[11px] sm:text-xs text-[#6B4332] font-bold tracking-wide mt-1.5 leading-tight">
                      विशेष कक्ष
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCurrentTab('membership');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  title="नोंदणीकृत अधिकृत सदस्य यादी पहा"
                  className="mss-btn-royal-gold sm:col-span-5 group px-4 py-3 rounded-xl cursor-pointer flex flex-col items-center justify-center shrink-0"
                >
                  <span className="relative z-10 flex items-center justify-center gap-1.5 text-[#FFF5D4] text-xs sm:text-[13px] font-bold leading-tight whitespace-nowrap drop-shadow-[0_1px_2px_rgba(45,8,8,0.45)]">
                    <Users className="w-4 h-4 text-[#FFE8A3] shrink-0" />
                    <span>नोंदणीकृत अधिकृत सदस्य यादी</span>
                  </span>
                  <strong className="relative z-10 block text-2xl sm:text-[28px] font-black font-mono tabular-nums text-white leading-none mt-1.5 group-hover:scale-105 transition-transform drop-shadow-[0_2px_4px_rgba(45,8,8,0.5)]">
                    {typeof registeredMembersCount === 'number' ? (
                      <AnimatedCounter target={registeredMembersCount} />
                    ) : (
                      '...'
                    )}
                  </strong>
                </button>
              </div>
            </div>

            {/* Right Column: Embossed Ivory-Gold Founder Profile Card with Maratha Mehraab Top Arch */}
            <div className="lg:col-span-5">
              <div className="mss-founder-card text-[#351410] rounded-2xl pt-2.5 px-5 pb-5 sm:px-6 sm:pb-6 relative overflow-hidden">
                {/* Traditional Maratha Mehraab (Cusped Arch) Top Accent */}
                <div className="mb-2 -mx-1">
                  <MarathaMehraabCrest />
                </div>

                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-[#8C2D19] tracking-wide">
                    संस्थापक नेतृत्व · मराठा सेवा संघ
                  </span>
                  <input
                    ref={founderPhotoInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) updateFounderPhoto(file);
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => founderPhotoInputRef.current?.click()}
                    title="संस्थापक अध्यक्षांचा फोटो बदला"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#4A0E0E] hover:text-[#8C2D19] bg-[#F5ECDC] hover:bg-[#EFE0C6] border border-[#DFC8A2] px-2 py-1 rounded-md transition-colors cursor-pointer"
                  >
                    <Camera className="w-3 h-3" />
                    <span>फोटो बदला</span>
                  </button>
                </div>

                <div className="flex items-center gap-3.5 mb-3.5">
                  {/* Metallic Antique Gold Portrait Frame */}
                  <div className="mss-medallion-ring p-[3px] rounded-2xl shrink-0">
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
                      className="w-20 h-20 sm:w-[88px] sm:h-[88px] rounded-[13px] object-cover object-top bg-[#F5ECDC] cursor-pointer hover:scale-[1.03] transition-transform block"
                    />
                  </div>

                  <div className="min-w-0">
                    <span className="text-xs sm:text-sm font-bold text-[#8C2D19] tracking-wide block">
                      {ORG_DETAILS.founderPresident.role}
                    </span>
                    <h2 className="font-serifDevanagari text-lg sm:text-xl font-black text-[#4A0E0E] leading-tight mt-0.5">
                      <a
                        href="/founder"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentTab('founder_profile');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="hover:text-[#8C2D19] transition-colors"
                      >
                        {ORG_DETAILS.founderPresident.name}
                      </a>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6B4332] mt-0.5 font-medium">
                      {ORG_DETAILS.founderPresident.education}
                    </p>
                  </div>
                </div>

                <blockquote className="text-sm sm:text-[15px] text-[#4A0E0E] leading-relaxed italic bg-[#FAF3E6] border-y border-[#DFC8A2] px-3.5 py-3 rounded-lg mb-4">
                  "{ORG_DETAILS.founderPresident.message}"
                </blockquote>

                <div className="pt-3 border-t border-[#DFC8A2] flex flex-wrap items-center justify-between gap-2 text-sm">
                  <a
                    href={`tel:${ORG_DETAILS.founderPresident.phone}`}
                    className="mss-btn-royal-crimson font-bold px-3.5 py-2 rounded-lg flex items-center gap-1.5 text-xs sm:text-sm"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#F2D06B] relative z-10" />
                    <span className="relative z-10">कार्यालय संपर्क: {ORG_DETAILS.founderPresident.phone}</span>
                  </a>
                  <a
                    href="/founder"
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentTab('founder_profile');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-[#8C2D19] hover:text-[#4A0E0E] font-bold text-xs sm:text-sm inline-flex items-center gap-1 transition-colors"
                  >
                    <span>अधिकृत परिचय पहा</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action CTAs Bar: Warm Royal Parchment Ribbon */}
      <section className="mss-theme-ribbon py-4 sm:py-5 px-4 sm:px-6 border-b border-[#DFC8A2]">
        <div className="max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="text-[#4A0E0E]">
            <span className="text-xs font-bold text-[#8C2D19] block tracking-wide">मराठा सेवा संघ महाराष्ट्र राज्य सेवा</span>
            <span className="text-sm sm:text-base font-serifDevanagari font-extrabold">त्वरित सेवांसाठी खालील पर्यायांवर क्लिक करा:</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                setCurrentTab('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mss-btn-royal-gold font-bold px-5 py-2.5 rounded-xl text-sm sm:text-base flex items-center gap-2 cursor-pointer"
            >
              <span className="relative z-10">सदस्यत्व अर्ज करा</span>
              <ArrowRight className="w-4 h-4 text-[#FFF1C2] relative z-10" />
            </button>

            <button
              onClick={() => {
                setCurrentTab('appointments');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#FFFDF9] hover:bg-white text-[#4A0E0E] font-bold px-5 py-2.5 rounded-xl text-sm sm:text-base border border-[#C59B27]/55 hover:border-[#8C2D19] transition-all flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <Award className="w-4 h-4 text-[#8C2D19]" />
              <span>पदाधिकारी</span>
            </button>

            <button
              onClick={() => {
                setCurrentTab('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#FFFDF9] hover:bg-white text-[#4A0E0E] font-bold px-5 py-2.5 rounded-xl text-sm sm:text-base border border-[#C59B27]/55 hover:border-[#8C2D19] transition-all flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <span>बातम्या पहा</span>
              <ArrowRight className="w-4 h-4 text-[#8C2D19]" />
            </button>

            <PWAInstallButton />
          </div>
        </div>
      </section>

      {/* Section 1.5: ताज्या घडामोडी (Latest Updates Banner Carousel) */}
      <LatestUpdatesCarousel banners={latestBanners || []} setFullScreenPhoto={setFullScreenPhoto} />

      {/* Section 2: Four Core Interactive Portal Hubs */}
      <section className="py-8 sm:py-10 max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="text-xs sm:text-sm tracking-wide font-bold text-[#8C2D19]">
              मराठा सेवा संघ डिजिटल सेवा केंद्र
            </span>
            <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#4A0E0E] mt-0.5">
              प्रमुख सेवा व व्यासपीठ दालन
            </h2>
          </div>
          <p className="text-base text-[#6B4332] max-w-xl leading-relaxed">
            महाराष्ट्रातील सर्व 34 जिल्हे, 350+ तालुके व 34 विशेष कक्षांतील सभासद आणि पदाधिकाऱ्यांसाठी मराठा सेवा संघ महाराष्ट्र राज्य यांचे हे संपूर्ण डिजिटल पोर्टल आहे. सदस्यत्व नोंदणी, डिजिटल ओळखपत्र, नियुक्ती पत्रे, पदाधिकारी याद्या व ताज्या घडामोडी एकाच छताखाली उपलब्ध आहेत.
          </p>
        </div>
        <MarathaSectionDivider className="mb-6" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Hub 1: Membership Registration */}
          <div
            onClick={() => {
              setCurrentTab('membership');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mhs-card-interactive mhs-stagger-1 mss-heritage-card group p-4 sm:p-5 rounded-xl transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#4A0E0E] via-[#C59B27] to-[#8C2D19] opacity-80" />
            <div>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FBF0DA] to-[#F0DCB8] border border-[#C59B27]/45 text-[#8C2D19] flex items-center justify-center mb-3 group-hover:from-[#8C2D19] group-hover:to-[#4A0E0E] group-hover:text-[#F8E29B] transition-colors shadow-2xs">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#4A0E0E] group-hover:text-[#8C2D19] transition-colors">
                डिजिटल सदस्यत्व नोंदणी
              </h3>
              <p className="text-base text-[#6B4332] mt-2 leading-relaxed">
                मराठा सेवा संघ महाराष्ट्र राज्य व 34 कक्षांसाठी सुरक्षित ऑनलाईन सदस्यत्व नोंदणी सुविधा. अर्जाची लाईव्ह स्थिती तपासा, जिल्हा व तालुकानिहाय नोंदणीकृत अधिकृत सभासद यादी पहा आणि मंजुरीनंतर अधिकृत डिजिटल ओळखपत्र (PDF) डाऊनलोड करा.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#EAD9BE] flex items-center justify-between text-sm sm:text-base font-bold text-[#8C2D19] group-hover:text-[#4A0E0E]">
              <span>ऑनलाईन अर्ज करा</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Hub 2: Official Appointments & Letters */}
          <div
            onClick={() => {
              setCurrentTab('appointments');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mhs-card-interactive mhs-stagger-2 mss-heritage-card group p-4 sm:p-5 rounded-xl transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#8C2D19] via-[#C59B27] to-[#4A0E0E] opacity-80" />
            <div>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FBF0DA] to-[#F0DCB8] border border-[#C59B27]/45 text-[#8C2D19] flex items-center justify-center mb-3 group-hover:from-[#8C2D19] group-hover:to-[#4A0E0E] group-hover:text-[#F8E29B] transition-colors shadow-2xs">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#4A0E0E] group-hover:text-[#8C2D19] transition-colors">
                पदाधिकारी व नियुक्ती पत्रे
              </h3>
              <p className="text-base text-[#6B4332] mt-2 leading-relaxed">
                महाराष्ट्रातील सर्व 34 जिल्हे व 350+ तालुक्यांतील अधिकृत कार्यकारिणी निर्देशिका एका क्लिकवर पहा. कार्यकारिणी संपादन, A4 स्वाक्षरीयुक्त अधिकृत नियुक्ती पत्रे तयार करणे, तसेच लेटरहेड PDF व Excel याद्या डाऊनलोड करण्याची संपूर्ण प्रणाली.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#EAD9BE] flex items-center justify-between text-sm sm:text-base font-bold text-[#8C2D19] group-hover:text-[#4A0E0E]">
              <span>नियुक्ती पत्रे पहा</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Hub 3: 34 Cells, Panchasutri & Objectives */}
          <div
            onClick={() => {
              setCurrentTab('about');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mhs-card-interactive mhs-stagger-3 mss-heritage-card group p-4 sm:p-5 rounded-xl transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#4A0E0E] via-[#C59B27] to-[#8C2D19] opacity-80" />
            <div>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FBF0DA] to-[#F0DCB8] border border-[#C59B27]/45 text-[#4A0E0E] flex items-center justify-center mb-3 group-hover:from-[#8C2D19] group-hover:to-[#4A0E0E] group-hover:text-[#F8E29B] transition-colors shadow-2xs">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#4A0E0E] group-hover:text-[#8C2D19] transition-colors">
                34 कक्ष, पंचसूत्री व उद्दिष्टे
              </h3>
              <p className="text-base text-[#6B4332] mt-2 leading-relaxed">
                मराठा सेवा संघाचा स्थापना इतिहास, पंचसूत्री व पंचदान संकल्पना, घटनेतील 20 अधिकृत उद्दिष्टे आणि जिजाऊ ब्रिगेड, संभाजी ब्रिगेडसह सर्व 34 प्रणित कक्ष व उपक्रमांची संपूर्ण माहिती एकाच ठिकाणी उपलब्ध आहे.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#EAD9BE] flex items-center justify-between text-sm sm:text-base font-bold text-[#8C2D19] group-hover:text-[#4A0E0E]">
              <span>सर्व 34 कक्ष पहा</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Hub 4: State & District Executive Directory */}
          <div
            onClick={() => {
              setCurrentTab('leadership');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mhs-card-interactive mhs-stagger-4 mss-heritage-card group p-4 sm:p-5 rounded-xl transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#8C2D19] via-[#C59B27] to-[#4A0E0E] opacity-80" />
            <div>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FBF0DA] to-[#F0DCB8] border border-[#C59B27]/45 text-[#4A0E0E] flex items-center justify-center mb-3 group-hover:from-[#8C2D19] group-hover:to-[#4A0E0E] group-hover:text-[#F8E29B] transition-colors shadow-2xs">
                <School className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#4A0E0E] group-hover:text-[#8C2D19] transition-colors">
                राज्य व जिल्हा पदाधिकारी
              </h3>
              <p className="text-base text-[#6B4332] mt-2 leading-relaxed">
                मराठा सेवा संघ राज्य कार्यकारिणी, महिला आघाडी (जिजाऊ ब्रिगेड), विभागीय कार्यकारिणी, राज्य सल्लागार मंडळ, न्यायदान कक्ष सल्लागार तसेच सर्व 34 जिल्ह्यांचे जिल्हाध्यक्ष व जिल्हा सरचिटणीस यांची संपूर्ण संपर्क निर्देशिका.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#EAD9BE] flex items-center justify-between gap-2 text-xs sm:text-sm font-bold">
              <span className="text-[#4A0E0E] group-hover:text-[#8C2D19] inline-flex items-center gap-1">
                <span>राज्य पदाधिकारी</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentTab('district_leadership');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-[#4A0E0E] hover:text-white bg-[#F5ECDC] hover:bg-[#4A0E0E] px-2.5 py-1 rounded-lg border border-[#C59B27]/50 inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>जिल्हा पदाधिकारी</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Mandate & Panchasutri */}
      <section className="mss-theme-panel py-8 sm:py-12 border-y border-[#DFC8A2]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs sm:text-sm tracking-wide font-bold text-[#8C2D19]">
                आमचे ध्येय, पंचसूत्री व कार्यप्रणाली
              </span>
              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#4A0E0E] leading-tight">
                बहुजन हिताय - बहुजन सुखाय या तत्त्वावर आधारित वैचारिक लोकचळवळ.
              </h2>
              <p className="text-base text-[#5E3A2B] leading-relaxed font-normal">
                दि. 22 जुलै 1990 रोजी अकोला येथे स्थापन झालेल्या मराठा सेवा संघाने कुणबी, मराठा, पाटील, देशमुख, राजपूत व सर्व बहुजन घटकांच्या सर्वांगीण उन्नतीसाठी व्यापक व दूरदृष्टीचे नियोजन केले आहे. शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीच्या पूर्ततेसाठी 34 कक्ष, जिजाऊ जन्मोत्सव, अधिवेशने व प्रबोधन उपक्रमांद्वारे संघटना अविरत कार्यरत आहे.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setCurrentTab('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mss-btn-royal-crimson font-bold text-sm sm:text-base px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
                >
                  <span className="relative z-10">34 कक्ष, पंचसूत्री व 20 उद्दिष्टे वाचा</span>
                  <ArrowRight className="w-4 h-4 text-[#F2D06B] relative z-10" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="mss-heritage-card p-4 rounded-xl">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#4A0E0E] to-[#7A1D16] text-[#F8E29B] border border-[#C59B27]/50 flex items-center justify-center font-bold mb-2.5 text-sm font-mono shadow-xs">
                  01
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg sm:text-xl text-[#4A0E0E]">
                  शिक्षण सत्ता व विद्यार्थी विकास
                </h3>
                <p className="text-base text-[#6B4332] mt-1.5 leading-relaxed">
                  राजर्षी शाहू महाराज शिक्षण परिषद, कर्मवीर भाऊराव पाटील वसतिगृह कक्ष, वीर भगतसिंग विद्यार्थी परिषद व स्पर्धा परीक्षा केंद्रांच्या माध्यमातून उच्चशिक्षित युवा पिढी घडविणे.
                </p>
              </div>

              <div className="mss-heritage-card p-4 rounded-xl">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#8C2D19] to-[#B54616] text-[#FFF5D4] border border-[#C59B27]/50 flex items-center justify-center font-bold mb-2.5 text-sm font-mono shadow-xs">
                  02
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg sm:text-xl text-[#4A0E0E]">
                  अर्थसत्ता, उद्योग व सहकार
                </h3>
                <p className="text-base text-[#6B4332] mt-1.5 leading-relaxed">
                  पद्मश्री डॉ. बी. जी. शिर्के उद्योजक कक्ष, अहिल्यादेवी होळकर अर्थकोष कक्ष, कृषी परिषद व सहकार कक्षाच्या माध्यमातून व्यापार, उद्योग व शेतीपूरक व्यवसायात स्वावलंबी समाज निर्माण करणे.
                </p>
              </div>

              <div className="mss-heritage-card p-4 rounded-xl">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#6B1612] to-[#9E2B14] text-[#FFF5D4] border border-[#C59B27]/50 flex items-center justify-center font-bold mb-2.5 text-sm font-mono shadow-xs">
                  03
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg sm:text-xl text-[#4A0E0E]">
                  34 कक्ष व सामाजिक सेवा
                </h3>
                <p className="text-base text-[#6B4332] mt-1.5 leading-relaxed">
                  जिजाऊ ब्रिगेड, संभाजी ब्रिगेड, न्यायदान कक्ष, वधू-वर सूचक व सामूहिक विवाह कक्ष, व्यसनमुक्ती, आरोग्य कक्ष व संशोधन संस्थांद्वारे सर्वसमावेशक समाजकार्य.
                </p>
              </div>

              <div className="mss-heritage-card p-4 rounded-xl">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#C59B27] to-[#9A7113] text-[#351410] border border-[#F2D06B]/70 flex items-center justify-center font-bold mb-2.5 text-sm font-mono shadow-xs">
                  04
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg sm:text-xl text-[#4A0E0E]">
                  साहित्य, प्रबोधन व डिजिटल संघटन
                </h3>
                <p className="text-base text-[#6B4332] mt-1.5 leading-relaxed">
                  मराठा मार्ग मुखपत्र, जिजाई प्रकाशन, शिवधर्म दिनदर्शिका, आंतरराष्ट्रीय जिजाऊ जन्मोत्सव सोहळा तसेच ऑनलाईन सदस्यत्व, डिजिटल ओळखपत्रे व नियुक्तीपत्र प्रणालीद्वारे पारदर्शक कारभार.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Original Size Photo Lightbox Modal */}
      {fullScreenPhoto && typeof document !== 'undefined' && createPortal(
        <div
          className="mhs-modal-enter fixed inset-0 z-[130] bg-black/95 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 select-none"
          onClick={() => setFullScreenPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setFullScreenPhoto(null)}
            className="mss-btn-royal-gold fixed top-3 right-3 sm:top-5 sm:right-5 z-[140] flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full font-bold text-xs sm:text-sm cursor-pointer"
            title="CLOSE"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 relative z-10" />
            <span className="relative z-10">CLOSE</span>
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

function LatestUpdatesCarousel({ banners, setFullScreenPhoto }: { banners: LatestBannerItem[]; setFullScreenPhoto: (url: string) => void }) {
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

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      nextBanner();
    } else if (isRightSwipe) {
      prevBanner();
    }
  };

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
  const hasSummary = Boolean(current.summary && current.summary.trim() && current.summary.trim() !== current.title?.trim());

  return (
    <section className="py-6 sm:py-8 max-w-[1240px] mx-auto px-4 sm:px-6">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <span className="text-xs sm:text-sm tracking-wide font-bold text-[#8C2D19]">
            अधिकृत प्रसिद्धी व बॅनर्स
          </span>
          <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#4A0E0E] mt-0.5">
            ताज्या घडामोडी
          </h2>
        </div>
        {activeBanners.length > 1 && (
          <span className="text-xs sm:text-sm font-mono tabular-nums font-bold text-[#4A0E0E]">
            {safeIndex + 1} / {activeBanners.length}
          </span>
        )}
      </div>
      <MarathaSectionDivider className="mb-4" />

      <div
        className="w-full mss-heritage-card rounded-xl sm:rounded-2xl overflow-hidden select-none"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="px-4 sm:px-6 py-3 sm:py-3.5 bg-gradient-to-r from-[#FAF2E3] via-[#F6E9D2] to-[#FAF2E3] border-b border-[#DFC8A2] space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-[#8C2D19]">
              ताज्या घडामोडी · {toEnglishDigits(current.date)}
            </span>
          </div>
          {current.title && (
            <h3 className="font-serifDevanagari text-[#4A0E0E] text-base sm:text-xl font-bold leading-snug">
              {toEnglishDigits(current.title)}
            </h3>
          )}
        </div>

        <div className="relative w-full min-h-[220px] sm:min-h-[280px] bg-[#FDFBF7] flex items-center justify-center">
          {current.mediaType === 'video' || current.videoUrl ? (
            <div className="w-full flex items-center justify-center p-2 bg-black/90">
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
              className="w-full flex items-center justify-center cursor-pointer p-2"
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
                onClick={(e) => { e.stopPropagation(); prevBanner(); }}
                className="absolute left-1.5 sm:left-3 top-1/2 -translate-y-1/2 bg-[#4A0E0E]/90 hover:bg-[#8C2D19] text-[#F8E29B] w-8 h-11 sm:w-10 sm:h-12 rounded-lg flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer border border-[#C59B27]/60 z-10 font-black text-xl"
                aria-label="मागील फोटो"
                title="मागील फोटो"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); nextBanner(); }}
                className="absolute right-1.5 sm:right-3 top-1/2 -translate-y-1/2 bg-[#4A0E0E]/90 hover:bg-[#8C2D19] text-[#F8E29B] w-8 h-11 sm:w-10 sm:h-12 rounded-lg flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer border border-[#C59B27]/60 z-10 font-black text-xl"
                aria-label="पुढील फोटो"
                title="पुढील फोटो"
              >
                ›
              </button>
            </>
          )}
        </div>

        {(hasSummary || activeBanners.length > 1) && (
          <div className="px-4 sm:px-6 py-3 bg-[#FAF2E3] border-t border-[#DFC8A2] space-y-2.5">
            {hasSummary && (
              <p className="text-sm sm:text-base text-[#5E3A2B] leading-relaxed">
                {toEnglishDigits(current.summary)}
              </p>
            )}

            {activeBanners.length > 1 && (
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={prevBanner}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#FDFBF7] border border-[#DFC8A2] text-xs sm:text-sm font-bold text-[#4A0E0E] cursor-pointer transition-colors"
                >
                  ‹ मागील
                </button>

                <div className="flex items-center gap-1.5 flex-wrap justify-center max-w-[60%]">
                  {activeBanners.slice(0, 12).map((_, idx: number) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${idx === safeIndex ? 'bg-[#8C2D19] w-5' : 'bg-[#D6BC93] hover:bg-[#C59B27] w-2'}`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                  {activeBanners.length > 12 && (
                    <span className="text-xs font-mono text-[#6B4332] ml-1">
                      ({safeIndex + 1}/{activeBanners.length})
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={nextBanner}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#FDFBF7] border border-[#DFC8A2] text-xs sm:text-sm font-bold text-[#4A0E0E] cursor-pointer transition-colors"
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
