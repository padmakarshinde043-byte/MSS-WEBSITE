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
import { MarathaSectionDivider } from './MarathaHeritageMotifs';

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
    <div className="bg-[#FDFBF7] text-[#0F172A]">
      {/* Hero Section: Soft, Modern Warm Cream/Peach Light Gradient with Bold Slate Typography & Coral-Orange CTA */}
      <section className="mss-theme-hero py-7 sm:py-10 lg:py-12 px-4 sm:px-6 border-b border-[#EFE3D2]">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Column: Clean Mission Statement, White Stat Cards & Vibrant Coral-Orange CTA */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-[#B45309] text-xs sm:text-sm font-semibold tracking-wide">
                <ShieldCheck className="w-4 h-4 text-[#B45309] shrink-0" />
                <span>नोंदणीकृत सामाजिक संघटना · नोंदणी क्र. {ORG_DETAILS.registrationShort}</span>
              </div>

              <h1 className="font-serifDevanagari text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.18] tracking-tight text-[#0F172A]">
                मराठा सेवा संघ
              </h1>

              <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-2xl font-normal">
                दि. 22 जुलै 1990 रोजी अकोला येथे स्थापित — शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीद्वारे व 34 विशेष कक्षांच्या माध्यमातून बहुजन हिताय - बहुजन सुखाय कार्यरत असलेले राज्यस्तरीय व्यासपीठ.
              </p>

              {/* Clean White Stat Cards + Vibrant Coral-Orange Primary CTA (#F97316) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1 items-stretch">
                <div className="sm:col-span-7 grid grid-cols-3 gap-2.5">
                  <div className="bg-white border border-[#EFE3D2] rounded-xl px-2.5 py-3 text-center flex flex-col justify-center shadow-2xs">
                    <strong className="block text-xl sm:text-2xl md:text-[26px] font-extrabold font-mono tabular-nums text-[#0F172A] leading-none">
                      <AnimatedCounter target={34} />
                    </strong>
                    <span className="text-[11px] sm:text-xs text-[#64748B] font-semibold mt-1.5 leading-tight">
                      जिल्हा शाखा
                    </span>
                  </div>

                  <div className="bg-white border border-[#EFE3D2] rounded-xl px-2.5 py-3 text-center flex flex-col justify-center shadow-2xs">
                    <strong className="block text-xl sm:text-2xl md:text-[26px] font-extrabold font-mono tabular-nums text-[#B45309] leading-none">
                      <AnimatedCounter target={350} suffix="+" />
                    </strong>
                    <span className="text-[11px] sm:text-xs text-[#64748B] font-semibold mt-1.5 leading-tight">
                      तालुका कार्यकारिणी
                    </span>
                  </div>

                  <div className="bg-white border border-[#EFE3D2] rounded-xl px-2.5 py-3 text-center flex flex-col justify-center shadow-2xs">
                    <strong className="block text-xl sm:text-2xl md:text-[26px] font-extrabold font-mono tabular-nums text-[#0F172A] leading-none">
                      <AnimatedCounter target={34} />
                    </strong>
                    <span className="text-[11px] sm:text-xs text-[#64748B] font-semibold mt-1.5 leading-tight">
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
                  className="bg-[#F97316] hover:bg-[#EA580C] text-white sm:col-span-5 group px-4 py-3 rounded-xl cursor-pointer flex flex-col items-center justify-center shrink-0 shadow-sm hover:shadow-md transition-all"
                >
                  <span className="flex items-center justify-center gap-1.5 text-white/95 text-xs sm:text-[13px] font-bold leading-tight whitespace-nowrap">
                    <Users className="w-4 h-4 text-white shrink-0" />
                    <span>नोंदणीकृत अधिकृत सदस्य यादी</span>
                  </span>
                  <strong className="block text-2xl sm:text-[28px] font-black font-mono tabular-nums text-white leading-none mt-1.5 group-hover:scale-105 transition-transform">
                    {typeof registeredMembersCount === 'number' ? (
                      <AnimatedCounter target={registeredMembersCount} />
                    ) : (
                      '...'
                    )}
                  </strong>
                </button>
              </div>
            </div>

            {/* Right Column: Clean Pure White Founder Profile Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-[#0F172A] rounded-2xl border border-[#EFE3D2] shadow-[0_10px_28px_-12px_rgba(15,23,42,0.1)] overflow-hidden">
                {/* Sleek Top Warm Saffron Accent */}
                <div className="h-1 w-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#F97316]" />

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="text-xs font-bold text-[#B45309] tracking-wide">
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
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#475569] hover:text-[#0F172A] bg-[#FDFBF7] hover:bg-[#FEF3C7]/60 border border-[#E7E5E4] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                    >
                      <Camera className="w-3 h-3 text-[#B45309]" />
                      <span>फोटो बदला</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="p-[2px] rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] shrink-0 shadow-xs">
                      <img
                        src={founderPhotoSrc}
                        alt={`${ORG_DETAILS.founderPresident.name} — ${ORG_DETAILS.founderPresident.role}, ${ORG_DETAILS.name}`}
                        title={`${ORG_DETAILS.founderPresident.name} — ${ORG_DETAILS.founderPresident.role}, ${ORG_DETAILS.name}`}
                        width="84"
                        height="84"
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                        onClick={() => setFullScreenPhoto(founderPhotoSrc)}
                        className="w-20 h-20 sm:w-[84px] sm:h-[84px] rounded-[14px] object-cover object-top bg-[#FDFBF7] cursor-pointer hover:scale-[1.03] transition-transform block"
                      />
                    </div>

                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-semibold text-[#B45309] block">
                        {ORG_DETAILS.founderPresident.role}
                      </span>
                      <h2 className="font-serifDevanagari text-lg sm:text-xl font-extrabold text-[#0F172A] leading-tight mt-0.5">
                        <a
                          href="/founder"
                          onClick={(e) => {
                            e.preventDefault();
                            setCurrentTab('founder_profile');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="hover:text-[#D97706] transition-colors"
                        >
                          {ORG_DETAILS.founderPresident.name}
                        </a>
                      </h2>
                      <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 font-medium">
                        {ORG_DETAILS.founderPresident.education}
                      </p>
                    </div>
                  </div>

                  <blockquote className="text-sm sm:text-[15px] text-[#334155] leading-relaxed italic bg-[#FDFBF7] border border-[#F1E8DC] px-4 py-3 rounded-xl mb-4">
                    "{ORG_DETAILS.founderPresident.message}"
                  </blockquote>

                  <div className="pt-3 border-t border-[#F1EFEA] flex flex-wrap items-center justify-between gap-2 text-sm">
                    <a
                      href={`tel:${ORG_DETAILS.founderPresident.phone}`}
                      className="bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold px-3.5 py-2 rounded-lg flex items-center gap-1.5 text-xs sm:text-sm transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>कार्यालय संपर्क: {ORG_DETAILS.founderPresident.phone}</span>
                    </a>
                    <a
                      href="/founder"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentTab('founder_profile');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#B45309] hover:text-[#D97706] font-bold text-xs sm:text-sm inline-flex items-center gap-1 transition-colors"
                    >
                      <span>अधिकृत परिचय पहा</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action CTAs Bar: Clean Pure White Strip */}
      <section className="bg-white py-4 sm:py-5 px-4 sm:px-6 border-b border-[#E7E5E4]">
        <div className="max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-[#B45309] block tracking-wide">
              मराठा सेवा संघ महाराष्ट्र राज्य सेवा
            </span>
            <span className="text-sm sm:text-base font-serifDevanagari font-bold text-[#0F172A]">
              त्वरित सेवांसाठी खालील पर्यायांवर क्लिक करा:
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => {
                setCurrentTab('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#F97316] hover:bg-[#EA580C] text-white font-bold px-5 py-2.5 rounded-xl text-sm sm:text-base flex items-center gap-2 cursor-pointer shadow-xs hover:shadow-sm transition-all"
            >
              <span>सदस्यत्व अर्ज करा</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              onClick={() => {
                setCurrentTab('appointments');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#FDFBF7] hover:bg-[#FEF3C7]/60 text-[#0F172A] font-semibold px-4 py-2.5 rounded-xl text-sm sm:text-base border border-[#E7E5E4] hover:border-[#D97706]/50 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Award className="w-4 h-4 text-[#B45309]" />
              <span>पदाधिकारी</span>
            </button>

            <button
              onClick={() => {
                setCurrentTab('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#FDFBF7] hover:bg-[#FEF3C7]/60 text-[#0F172A] font-semibold px-4 py-2.5 rounded-xl text-sm sm:text-base border border-[#E7E5E4] hover:border-[#D97706]/50 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>बातम्या पहा</span>
              <ArrowRight className="w-4 h-4 text-[#B45309]" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 1.5: ताज्या घडामोडी (Latest Updates Banner Carousel) */}
      <LatestUpdatesCarousel banners={latestBanners || []} setFullScreenPhoto={setFullScreenPhoto} />

      {/* Section 2: Four Core Interactive Portal Hubs (Pure White Cards on Warm Ivory) */}
      <section className="py-8 sm:py-11 max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="text-xs sm:text-sm tracking-wide font-semibold text-[#B45309]">
              मराठा सेवा संघ डिजिटल सेवा केंद्र
            </span>
            <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-0.5">
              प्रमुख सेवा व व्यासपीठ दालन
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#475569] max-w-xl leading-relaxed">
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
            className="mhs-card-interactive mhs-stagger-1 bg-white border border-[#E7E5E4] hover:border-[#D97706]/60 shadow-2xs hover:shadow-md group p-5 rounded-xl cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-3.5 group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg font-bold text-[#0F172A] group-hover:text-[#D97706] transition-colors">
                डिजिटल सदस्यत्व नोंदणी
              </h3>
              <p className="text-sm sm:text-[15px] text-[#475569] mt-2 leading-relaxed">
                मराठा सेवा संघ महाराष्ट्र राज्य व 34 कक्षांसाठी सुरक्षित ऑनलाईन सदस्यत्व नोंदणी सुविधा. अर्जाची लाईव्ह स्थिती तपासा, जिल्हा व तालुकानिहाय नोंदणीकृत अधिकृत सभासद यादी पहा आणि मंजुरीनंतर अधिकृत डिजिटल ओळखपत्र (PDF) डाऊनलोड करा.
              </p>
            </div>
            <div className="pt-3 mt-4 border-t border-[#F1EFEA] flex items-center justify-between text-sm font-bold text-[#B45309] group-hover:text-[#F97316]">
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
            className="mhs-card-interactive mhs-stagger-2 bg-white border border-[#E7E5E4] hover:border-[#D97706]/60 shadow-2xs hover:shadow-md group p-5 rounded-xl cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-3.5 group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg font-bold text-[#0F172A] group-hover:text-[#D97706] transition-colors">
                पदाधिकारी व नियुक्ती पत्रे
              </h3>
              <p className="text-sm sm:text-[15px] text-[#475569] mt-2 leading-relaxed">
                महाराष्ट्रातील सर्व 34 जिल्हे व 350+ तालुक्यांतील अधिकृत कार्यकारिणी निर्देशिका एका क्लिकवर पहा. कार्यकारिणी संपादन, A4 स्वाक्षरीयुक्त अधिकृत नियुक्ती पत्रे तयार करणे, तसेच लेटरहेड PDF व Excel याद्या डाऊनलोड करण्याची संपूर्ण प्रणाली.
              </p>
            </div>
            <div className="pt-3 mt-4 border-t border-[#F1EFEA] flex items-center justify-between text-sm font-bold text-[#B45309] group-hover:text-[#F97316]">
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
            className="mhs-card-interactive mhs-stagger-3 bg-white border border-[#E7E5E4] hover:border-[#D97706]/60 shadow-2xs hover:shadow-md group p-5 rounded-xl cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-3.5 group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg font-bold text-[#0F172A] group-hover:text-[#D97706] transition-colors">
                34 कक्ष, पंचसूत्री व उद्दिष्टे
              </h3>
              <p className="text-sm sm:text-[15px] text-[#475569] mt-2 leading-relaxed">
                मराठा सेवा संघाचा स्थापना इतिहास, पंचसूत्री व पंचदान संकल्पना, घटनेतील 20 अधिकृत उद्दिष्टे आणि जिजाऊ ब्रिगेड, संभाजी ब्रिगेडसह सर्व 34 प्रणित कक्ष व उपक्रमांची संपूर्ण माहिती एकाच ठिकाणी उपलब्ध आहे.
              </p>
            </div>
            <div className="pt-3 mt-4 border-t border-[#F1EFEA] flex items-center justify-between text-sm font-bold text-[#B45309] group-hover:text-[#F97316]">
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
            className="mhs-card-interactive mhs-stagger-4 bg-white border border-[#E7E5E4] hover:border-[#D97706]/60 shadow-2xs hover:shadow-md group p-5 rounded-xl cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-3.5 group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                <School className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg font-bold text-[#0F172A] group-hover:text-[#D97706] transition-colors">
                राज्य व जिल्हा पदाधिकारी
              </h3>
              <p className="text-sm sm:text-[15px] text-[#475569] mt-2 leading-relaxed">
                मराठा सेवा संघ राज्य कार्यकारिणी, महिला आघाडी (जिजाऊ ब्रिगेड), विभागीय कार्यकारिणी, राज्य सल्लागार मंडळ, न्यायदान कक्ष सल्लागार तसेच सर्व 34 जिल्ह्यांचे जिल्हाध्यक्ष व जिल्हा सरचिटणीस यांची संपूर्ण संपर्क निर्देशिका.
              </p>
            </div>
            <div className="pt-3 mt-4 border-t border-[#F1EFEA] flex items-center justify-between gap-2 text-xs sm:text-sm font-bold">
              <span className="text-[#0F172A] group-hover:text-[#D97706] inline-flex items-center gap-1">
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
                className="text-[#B45309] hover:text-white bg-[#FEF3C7] hover:bg-[#F97316] px-2.5 py-1 rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>जिल्हा पदाधिकारी</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Mandate & Panchasutri */}
      <section className="bg-[#F8F4EC] py-9 sm:py-12 border-y border-[#ECE4D6]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
            <div className="lg:col-span-5 space-y-3.5">
              <span className="text-xs sm:text-sm tracking-wide font-semibold text-[#B45309]">
                आमचे ध्येय, पंचसूत्री व कार्यप्रणाली
              </span>
              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-tight">
                बहुजन हिताय - बहुजन सुखाय या तत्त्वावर आधारित वैचारिक लोकचळवळ.
              </h2>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed font-normal">
                दि. 22 जुलै 1990 रोजी अकोला येथे स्थापन झालेल्या मराठा सेवा संघाने कुणबी, मराठा, पाटील, देशमुख, राजपूत व सर्व बहुजन घटकांच्या सर्वांगीण उन्नतीसाठी व्यापक व दूरदृष्टीचे नियोजन केले आहे. शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीच्या पूर्ततेसाठी 34 कक्ष, जिजाऊ जन्मोत्सव, अधिवेशने व प्रबोधन उपक्रमांद्वारे संघटना अविरत कार्यरत आहे.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setCurrentTab('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm sm:text-base px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
                >
                  <span>34 कक्ष, पंचसूत्री व 20 उद्दिष्टे वाचा</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#E7E5E4] p-5 rounded-xl shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center font-bold mb-3 text-sm font-mono">
                  01
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg text-[#0F172A]">
                  शिक्षण सत्ता व विद्यार्थी विकास
                </h3>
                <p className="text-sm sm:text-[15px] text-[#475569] mt-1.5 leading-relaxed">
                  राजर्षी शाहू महाराज शिक्षण परिषद, कर्मवीर भाऊराव पाटील वसतिगृह कक्ष, वीर भगतसिंग विद्यार्थी परिषद व स्पर्धा परीक्षा केंद्रांच्या माध्यमातून उच्चशिक्षित युवा पिढी घडविणे.
                </p>
              </div>

              <div className="bg-white border border-[#E7E5E4] p-5 rounded-xl shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center font-bold mb-3 text-sm font-mono">
                  02
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg text-[#0F172A]">
                  अर्थसत्ता, उद्योग व सहकार
                </h3>
                <p className="text-sm sm:text-[15px] text-[#475569] mt-1.5 leading-relaxed">
                  पद्मश्री डॉ. बी. जी. शिर्के उद्योजक कक्ष, अहिल्यादेवी होळकर अर्थकोष कक्ष, कृषी परिषद व सहकार कक्षाच्या माध्यमातून व्यापार, उद्योग व शेतीपूरक व्यवसायात स्वावलंबी समाज निर्माण करणे.
                </p>
              </div>

              <div className="bg-white border border-[#E7E5E4] p-5 rounded-xl shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center font-bold mb-3 text-sm font-mono">
                  03
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg text-[#0F172A]">
                  34 कक्ष व सामाजिक सेवा
                </h3>
                <p className="text-sm sm:text-[15px] text-[#475569] mt-1.5 leading-relaxed">
                  जिजाऊ ब्रिगेड, संभाजी ब्रिगेड, न्यायदान कक्ष, वधू-वर सूचक व सामूहिक विवाह कक्ष, व्यसनमुक्ती, आरोग्य कक्ष व संशोधन संस्थांद्वारे सर्वसमावेशक समाजकार्य.
                </p>
              </div>

              <div className="bg-white border border-[#E7E5E4] p-5 rounded-xl shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center font-bold mb-3 text-sm font-mono">
                  04
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg text-[#0F172A]">
                  साहित्य, प्रबोधन व डिजिटल संघटन
                </h3>
                <p className="text-sm sm:text-[15px] text-[#475569] mt-1.5 leading-relaxed">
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
          className="mhs-modal-enter fixed inset-0 z-[130] bg-slate-950/90 flex items-center justify-center p-2 sm:p-4 select-none"
          onClick={() => setFullScreenPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setFullScreenPhoto(null)}
            className="bg-[#F97316] hover:bg-[#EA580C] text-white fixed top-3 right-3 sm:top-5 sm:right-5 z-[140] flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-xs sm:text-sm cursor-pointer shadow-lg transition-colors"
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
          <span className="text-xs sm:text-sm tracking-wide font-semibold text-[#B45309]">
            अधिकृत प्रसिद्धी व बॅनर्स
          </span>
          <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-0.5">
            ताज्या घडामोडी
          </h2>
        </div>
        {activeBanners.length > 1 && (
          <span className="text-xs sm:text-sm font-mono tabular-nums font-bold text-[#475569]">
            {safeIndex + 1} / {activeBanners.length}
          </span>
        )}
      </div>
      <MarathaSectionDivider className="mb-4" />

      <div
        className="w-full bg-white border border-[#E7E5E4] shadow-2xs rounded-2xl overflow-hidden select-none"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="px-4 sm:px-6 py-3 sm:py-3.5 bg-[#FDFBF7] border-b border-[#E7E5E4] space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-semibold text-[#B45309]">
              ताज्या घडामोडी · {toEnglishDigits(current.date)}
            </span>
          </div>
          {current.title && (
            <h3 className="font-serifDevanagari text-[#0F172A] text-base sm:text-xl font-bold leading-snug">
              {toEnglishDigits(current.title)}
            </h3>
          )}
        </div>

        <div className="relative w-full min-h-[220px] sm:min-h-[280px] bg-white flex items-center justify-center">
          {current.mediaType === 'video' || current.videoUrl ? (
            <div className="w-full flex items-center justify-center p-2 bg-slate-950">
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
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-[#F97316] text-[#0F172A] hover:text-white w-9 h-11 sm:w-10 sm:h-12 rounded-xl flex items-center justify-center shadow-md transition-colors cursor-pointer border border-[#E7E5E4] z-10 font-bold text-xl"
                aria-label="मागील फोटो"
                title="मागील फोटो"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); nextBanner(); }}
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-[#F97316] text-[#0F172A] hover:text-white w-9 h-11 sm:w-10 sm:h-12 rounded-xl flex items-center justify-center shadow-md transition-colors cursor-pointer border border-[#E7E5E4] z-10 font-bold text-xl"
                aria-label="पुढील फोटो"
                title="पुढील फोटो"
              >
                ›
              </button>
            </>
          )}
        </div>

        {(hasSummary || activeBanners.length > 1) && (
          <div className="px-4 sm:px-6 py-3 bg-[#FDFBF7] border-t border-[#E7E5E4] space-y-2.5">
            {hasSummary && (
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                {toEnglishDigits(current.summary)}
              </p>
            )}

            {activeBanners.length > 1 && (
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={prevBanner}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#FEF3C7]/60 border border-[#E7E5E4] text-xs sm:text-sm font-semibold text-[#0F172A] cursor-pointer transition-colors"
                >
                  ‹ मागील
                </button>

                <div className="flex items-center gap-1.5 flex-wrap justify-center max-w-[60%]">
                  {activeBanners.slice(0, 12).map((_, idx: number) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${idx === safeIndex ? 'bg-[#D97706] w-5' : 'bg-[#CBD5E1] hover:bg-[#F59E0B] w-2'}`}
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
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#FEF3C7]/60 border border-[#E7E5E4] text-xs sm:text-sm font-semibold text-[#0F172A] cursor-pointer transition-colors"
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
