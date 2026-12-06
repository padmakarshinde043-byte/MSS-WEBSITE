import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight, ShieldCheck, Users, School, Award,
  FileText, Phone, X, Camera
} from 'lucide-react';
import { ORG_DETAILS, NewsItem, LatestBannerItem } from '../data/mahasanghData';
import { toEnglishDigits } from '../utils/formatters';
import { AnimatedCounter } from '../utils/animations';
import { optimizeCloudinaryImageUrl } from '../utils/imageOptimize';
import { useFounderPhoto } from '../utils/founderPhoto';

interface HomeTabProps {
  setCurrentTab: (tab: string) => void;
  onSelectNews: (news: NewsItem) => void;
  newsList?: NewsItem[];
  latestBanners?: LatestBannerItem[];
  registeredMembersCount?: number | null;
}

export const HomeTab: React.FC<HomeTabProps> = ({ setCurrentTab, onSelectNews, newsList, latestBanners, registeredMembersCount }) => {
  const [fullScreenPhoto, setFullScreenPhoto] = useState<string | null>(null);
  const { photoSrc: founderPhotoSrc, updateFromFile: updateFounderPhoto } = useFounderPhoto();
  const founderPhotoInputRef = useRef<HTMLInputElement | null>(null);

  // Close full-screen photo modal on Escape key and manage body overflow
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
    <div className="mss-theme-canvas text-[#0B2545]">
      {/* Hero Section: Painterly Teal -> Sunlit Cream -> Golden Saffron Canvas */}
      <section className="relative mss-theme-hero text-[#0B2545] pt-6 pb-9 sm:pt-8 sm:pb-11 px-4 sm:px-6 overflow-hidden border-b border-teal-700/15">
        <div className="relative max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Column: Authoritative Mission Statement & Core CTAs */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-[#134E4A] text-xs sm:text-sm font-bold">
              <ShieldCheck className="w-4 h-4 text-[#0B2545] shrink-0" />
              <span>नोंदणीकृत सामाजिक संघटना · नोंदणी क्र. {ORG_DETAILS.registrationShort}</span>
            </div>

            <h1 className="font-serifDevanagari text-3xl sm:text-4xl md:text-5xl font-black leading-[1.18] tracking-tight text-[#0B2545]">
              मराठा सेवा संघ
            </h1>

            <p className="text-base sm:text-lg text-[#163A5F] leading-relaxed max-w-2xl font-semibold">
              दि. 22 जुलै 1990 रोजी अकोला येथे स्थापित — शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीद्वारे व 31 विशेष कक्षांच्या माध्यमातून बहुजन हिताय - बहुजन सुखाय कार्यरत असलेले राज्यस्तरीय व्यासपीठ.
            </p>

            {/* Key Organization Stats Strip */}
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 pt-4 border border-white/80 bg-white/88 p-4 rounded-xl shadow-sm backdrop-blur-xs">
              <div className="flex items-center gap-6 sm:gap-8">
                <div>
                  <strong className="block text-2xl sm:text-3xl font-black font-mono tabular-nums text-[#0B2545]">
                    <AnimatedCounter target={34} />
                  </strong>
                  <span className="text-xs sm:text-sm text-[#163A5F] font-extrabold tracking-wide">जिल्हा शाखा</span>
                </div>
                <div>
                  <strong className="block text-2xl sm:text-3xl font-black font-mono tabular-nums text-[#156B65]">
                    <AnimatedCounter target={350} suffix="+" />
                  </strong>
                  <span className="text-xs sm:text-sm text-[#163A5F] font-extrabold tracking-wide">तालुका कार्यकारिणी</span>
                </div>
                <div>
                  <strong className="block text-2xl sm:text-3xl font-black font-mono tabular-nums text-[#C85A00]">
                    <AnimatedCounter target={31} />
                  </strong>
                  <span className="text-xs sm:text-sm text-[#163A5F] font-extrabold tracking-wide">विशेष कक्ष</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCurrentTab('membership');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                title="नोंदणीकृत अधिकृत सदस्य यादी पहा"
                className="group w-full sm:w-auto bg-[#0B2545] hover:bg-[#143966] px-4 py-2.5 rounded-xl border border-[#0B2545] shadow-sm transition-all cursor-pointer flex flex-col items-center justify-center shrink-0"
              >
                <span className="flex items-center justify-center gap-1.5 text-[#FFE08A] text-xs sm:text-[13px] font-black leading-tight whitespace-nowrap">
                  <Users className="w-4 h-4 text-[#FFE08A] shrink-0" />
                  <span>नोंदणीकृत अधिकृत सदस्य यादी</span>
                </span>
                <strong className="block text-2xl sm:text-3xl font-black font-mono tabular-nums text-white drop-shadow-xs leading-none mt-1 group-hover:scale-105 transition-transform">
                  {typeof registeredMembersCount === 'number' ? (
                    <AnimatedCounter target={registeredMembersCount} />
                  ) : (
                    '...'
                  )}
                </strong>
              </button>
            </div>
          </div>

          {/* Right Column: Founder President Feature Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/95 rounded-2xl border border-white/90 p-5 sm:p-6 shadow-md relative">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-[#156B65] tracking-wide">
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
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B2545] hover:text-[#156B65] bg-teal-50 hover:bg-teal-100 border border-teal-200 px-2 py-1 rounded-md transition-colors cursor-pointer"
                >
                  <Camera className="w-3 h-3" />
                  <span>फोटो बदला</span>
                </button>
              </div>

              <div className="flex items-center gap-3.5 mb-3">
                <img
                  src={founderPhotoSrc}
                  alt={`${ORG_DETAILS.founderPresident.name} — ${ORG_DETAILS.founderPresident.role}, ${ORG_DETAILS.name}`}
                  title={`${ORG_DETAILS.founderPresident.name} — ${ORG_DETAILS.founderPresident.role}, ${ORG_DETAILS.name}`}
                  width="88"
                  height="88"
                  loading="eager"
                  decoding="async"
                  {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                  onClick={() => setFullScreenPhoto(founderPhotoSrc)}
                  className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl object-cover object-top ring-2 ring-[#1B7A74] shadow-sm shrink-0 bg-teal-50 cursor-pointer hover:scale-105 transition-transform"
                />
                <div>
                  <span className="text-xs sm:text-sm font-bold text-[#156B65] tracking-wide block">
                    {ORG_DETAILS.founderPresident.role}
                  </span>
                  <h2 className="font-serifDevanagari text-lg sm:text-xl font-black text-[#0B2545] leading-tight mt-0.5">
                    <a
                      href="/founder"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentTab('founder_profile');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-[#156B65] transition-colors"
                    >
                      {ORG_DETAILS.founderPresident.name}
                    </a>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#36536E] mt-0.5 font-medium">
                    {ORG_DETAILS.founderPresident.education}
                  </p>
                </div>
              </div>

              <blockquote className="text-sm sm:text-base text-[#163A5F] leading-relaxed italic mss-theme-panel border border-teal-200/70 rounded-xl p-3.5 mb-4">
                "{ORG_DETAILS.founderPresident.message}"
              </blockquote>

              <div className="pt-3 border-t border-teal-100 flex flex-wrap items-center justify-between gap-2 text-sm">
                <a
                  href={`tel:${ORG_DETAILS.founderPresident.phone}`}
                  className="bg-[#0B2545] hover:bg-[#143966] text-white font-extrabold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FFE08A]" />
                  <span>कार्यालय संपर्क: {ORG_DETAILS.founderPresident.phone}</span>
                </a>
                <a
                  href="/founder"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentTab('founder_profile');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[#156B65] hover:text-[#0B2545] font-bold text-xs sm:text-sm inline-flex items-center gap-1 transition-colors"
                >
                  <span>अधिकृत परिचय पहा</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action CTAs Bar: Watercolor Ribbon */}
      <section className="mss-theme-ribbon py-4 sm:py-5 px-4 sm:px-6 border-y border-teal-700/15 shadow-xs">
        <div className="max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="text-[#0B2545]">
            <span className="text-xs font-extrabold text-[#156B65] block tracking-wide">मराठा सेवा संघ महाराष्ट्र राज्य सेवा</span>
            <span className="text-sm sm:text-base font-serifDevanagari font-black">त्वरित सेवांसाठी खालील पर्यायांवर क्लिक करा:</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                setCurrentTab('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#0B2545] hover:bg-[#143966] text-white font-black px-5 py-2.5 rounded-xl text-sm sm:text-base flex items-center gap-2 shadow-sm border border-[#0B2545] transition-all active:scale-98 cursor-pointer"
            >
              <span>सदस्यत्व अर्ज करा</span>
              <ArrowRight className="w-4 h-4 text-[#FFE08A]" />
            </button>

            <button
              onClick={() => {
                setCurrentTab('appointments');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white/90 hover:bg-white text-[#0B2545] font-extrabold px-5 py-2.5 rounded-xl text-sm sm:text-base border border-teal-200 transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
            >
              <Award className="w-4 h-4 text-[#156B65]" />
              <span>पदाधिकारी</span>
            </button>

            <button
              onClick={() => {
                setCurrentTab('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white/90 hover:bg-white text-[#0B2545] font-extrabold px-5 py-2.5 rounded-xl text-sm sm:text-base border border-amber-300/80 transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
            >
              <span>बातम्या पहा</span>
              <ArrowRight className="w-4 h-4 text-[#C85A00]" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 1.5: ताज्या घडामोडी (Latest Updates Banner Carousel) */}
      <LatestUpdatesCarousel banners={latestBanners || []} setFullScreenPhoto={setFullScreenPhoto} />

      {/* Section 2: Four Core Interactive Portal Hubs */}
      <section className="py-8 sm:py-10 max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-teal-200/80">
          <div>
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#156B65]">
              मराठा सेवा संघ डिजिटल सेवा केंद्र
            </span>
            <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#0B2545] mt-0.5">
              प्रमुख सेवा व व्यासपीठ दालन
            </h2>
          </div>
          <p className="text-base text-[#2E4A62] max-w-xl leading-relaxed">
            महाराष्ट्रातील सर्व 34 जिल्हे, 350+ तालुके व 31 विशेष कक्षांतील सभासद आणि पदाधिकाऱ्यांसाठी मराठा सेवा संघ महाराष्ट्र राज्य यांचे हे संपूर्ण डिजिटल पोर्टल आहे. सदस्यत्व नोंदणी, डिजिटल ओळखपत्र, नियुक्ती पत्रे, पदाधिकारी याद्या, माहितीपत्रके व ताज्या घडामोडी एकाच छताखाली उपलब्ध आहेत.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Hub 1: Membership Registration */}
          <div
            onClick={() => {
              setCurrentTab('membership');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mhs-card-interactive mhs-stagger-1 group bg-white p-4 sm:p-5 rounded-xl border border-teal-200/80 hover:border-[#1B7A74] shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-[#156B65] flex items-center justify-center mb-3 group-hover:bg-[#1B7A74] group-hover:text-white transition-colors">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] group-hover:text-[#156B65] transition-colors">
                डिजिटल सदस्यत्व नोंदणी
              </h3>
              <p className="text-base text-[#36536E] mt-2 leading-relaxed">
                मराठा सेवा संघ महाराष्ट्र राज्य व 31 कक्षांसाठी सुरक्षित ऑनलाईन सदस्यत्व नोंदणी सुविधा. अर्जाची लाईव्ह स्थिती तपासा, जिल्हा व तालुकानिहाय नोंदणीकृत अधिकृत सभासद यादी पहा आणि मंजुरीनंतर फोटो व सदस्य क्रमांकासह अधिकृत डिजिटल ओळखपत्र (PDF) डाऊनलोड करा.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-teal-100 flex items-center justify-between text-sm sm:text-base font-bold text-[#156B65] group-hover:text-[#0B2545]">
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
            className="mhs-card-interactive mhs-stagger-2 group bg-white p-4 sm:p-5 rounded-xl border border-amber-200/80 hover:border-[#E87A14] shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-[#C85A00] flex items-center justify-center mb-3 group-hover:bg-[#E87A14] group-hover:text-white transition-colors">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] group-hover:text-[#C85A00] transition-colors">
                पदाधिकारी व नियुक्ती पत्रे
              </h3>
              <p className="text-base text-[#36536E] mt-2 leading-relaxed">
                महाराष्ट्रातील सर्व 34 जिल्हे व 350+ तालुक्यांतील अधिकृत कार्यकारिणी निर्देशिका एका क्लिकवर पहा. जिल्हाध्यक्ष व राज्याध्यक्ष लॉगिनद्वारे कार्यकारिणी संपादन, A4 रंगीत स्वाक्षरीयुक्त अधिकृत नियुक्ती पत्रे तयार करणे, तसेच लेटरहेड PDF व Excel याद्या डाऊनलोड करण्याची संपूर्ण प्रणाली.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-amber-100 flex items-center justify-between text-sm sm:text-base font-bold text-[#C85A00] group-hover:text-[#0B2545]">
              <span>नियुक्ती पत्रे पहा</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Hub 3: Government Decisions & Circulars */}
          <div
            onClick={() => {
              setCurrentTab('circulars');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mhs-card-interactive mhs-stagger-3 group bg-white p-4 sm:p-5 rounded-xl border border-teal-200/80 hover:border-[#1B7A74] shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#156B65] flex items-center justify-center mb-3 group-hover:bg-[#1B7A74] group-hover:text-white transition-colors">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] group-hover:text-[#156B65] transition-colors">
                शासन निर्णय व परिपत्रके
              </h3>
              <p className="text-base text-[#36536E] mt-2 leading-relaxed">
                मराठा सेवा संघाची घटना, 20 उद्दिष्टे व 31 कक्षांचे अधिकृत PDF माहितीपत्रक, तसेच समाजाच्या शैक्षणिक, आर्थिक व उद्योजकता प्रगतीसाठी उपयुक्त शासकीय योजनांचे शासन निर्णय (GR) आणि संघटनात्मक परिपत्रके एकाच ठिकाणी उपलब्ध आहेत.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-teal-100 flex items-center justify-between text-sm sm:text-base font-bold text-[#156B65] group-hover:text-[#0B2545]">
              <span>परिपत्रके वाचा</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Hub 4: State & District Executive Directory */}
          <div
            onClick={() => {
              setCurrentTab('leadership');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mhs-card-interactive mhs-stagger-4 group bg-white p-4 sm:p-5 rounded-xl border border-amber-200/80 hover:border-[#0B2545] shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#0B2545]/10 text-[#0B2545] flex items-center justify-center mb-3 group-hover:bg-[#0B2545] group-hover:text-white transition-colors">
                <School className="w-5 h-5" />
              </div>
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] group-hover:text-[#156B65] transition-colors">
                राज्य व जिल्हा पदाधिकारी
              </h3>
              <p className="text-base text-[#36536E] mt-2 leading-relaxed">
                मराठा सेवा संघ राज्य कार्यकारिणी, महिला आघाडी (जिजाऊ ब्रिगेड), विभागीय कार्यकारिणी, राज्य सल्लागार मंडळ, मराठा न्यायदान कक्ष सल्लागार तसेच सर्व 34 जिल्ह्यांचे जिल्हाध्यक्ष व जिल्हा सरचिटणीस यांची संपूर्ण संपर्क निर्देशिका.
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-amber-100 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold">
              <span className="text-[#0B2545] group-hover:text-[#156B65] inline-flex items-center gap-1">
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
                className="text-[#0B2545] hover:text-white bg-amber-50 hover:bg-[#0B2545] px-2.5 py-1 rounded-lg border border-amber-300 inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>जिल्हा पदाधिकारी</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Mandate & Panchasutri */}
      <section className="mss-theme-panel py-8 sm:py-12 border-y border-teal-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#156B65]">
                आमचे ध्येय, पंचसूत्री व कार्यप्रणाली
              </span>
              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#0B2545] leading-tight">
                बहुजन हिताय - बहुजन सुखाय या तत्त्वावर आधारित वैचारिक लोकचळवळ.
              </h2>
              <p className="text-base text-[#163A5F] leading-relaxed font-normal">
                दि. 22 जुलै 1990 रोजी अकोला येथे स्थापन झालेल्या मराठा सेवा संघाने कुणबी, मराठा, पाटील, देशमुख, राजपूत व सर्व बहुजन घटकांच्या सर्वांगीण उन्नतीसाठी व्यापक व दूरदृष्टीचे नियोजन केले आहे. शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीच्या पूर्ततेसाठी 31 कक्ष, जिजाऊ जन्मोत्सव, अधिवेशने व प्रबोधन उपक्रमांद्वारे संघटना अविरत कार्यरत आहे.
              </p>
              <div className="pt-1">
                <button
                  onClick={() => {
                    setCurrentTab('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#0B2545] hover:bg-[#143966] text-white font-black text-sm sm:text-base px-5 py-2.5 rounded-xl inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>31 कक्ष, पंचसूत्री व 20 उद्दिष्टे वाचा</span>
                  <ArrowRight className="w-4 h-4 text-[#FFE08A]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-white/95 border border-teal-200/80 shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-teal-100 text-[#156B65] flex items-center justify-center font-bold mb-2 text-sm">
                  01
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg sm:text-xl text-[#0B2545]">
                  शिक्षण सत्ता व विद्यार्थी विकास
                </h3>
                <p className="text-base text-[#36536E] mt-1.5 leading-relaxed">
                  राजर्षी शाहू शिक्षण परिषद, मराठा वसतिगृह कक्ष, मराठा विद्यार्थी दत्तक योजना व स्पर्धा परीक्षा केंद्रांच्या माध्यमातून उच्चशिक्षित व प्रशासकीय सेवेत सक्षम युवा पिढी घडविणे.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/95 border border-amber-200/80 shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-amber-100 text-[#B45309] flex items-center justify-center font-bold mb-2 text-sm">
                  02
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg sm:text-xl text-[#0B2545]">
                  अर्थसत्ता, उद्योग व सहकार
                </h3>
                <p className="text-base text-[#36536E] mt-1.5 leading-relaxed">
                  मराठा उद्योजक कक्ष, मराठा अर्थकोष, कृषी परिषद व सहकार परिषदेच्या माध्यमातून बेकारी दूर करून व्यापार, उद्योग व शेतीपूरक व्यवसायात स्वावलंबी समाज निर्माण करणे.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/95 border border-teal-200/80 shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-teal-100 text-[#156B65] flex items-center justify-center font-bold mb-2 text-sm">
                  03
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg sm:text-xl text-[#0B2545]">
                  31 कक्ष व सामाजिक सेवा
                </h3>
                <p className="text-base text-[#36536E] mt-1.5 leading-relaxed">
                  जिजाऊ ब्रिगेड, संभाजी ब्रिगेड, मराठा न्यायदान कक्ष, वधू-वर सूचक व सामुदायिक विवाह कक्ष, व्यसनमुक्ती, आरोग्य कक्ष व समाज सेवा निधीद्वारे सर्वसमावेशक समाजकार्य.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/95 border border-amber-200/80 shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-[#0B2545]/10 text-[#0B2545] flex items-center justify-center font-bold mb-2 text-sm">
                  04
                </div>
                <h3 className="font-serifDevanagari font-bold text-lg sm:text-xl text-[#0B2545]">
                  साहित्य, प्रबोधन व डिजिटल संघटन
                </h3>
                <p className="text-base text-[#36536E] mt-1.5 leading-relaxed">
                  मराठा मार्ग मुखपत्र, जिजाई प्रकाशन, शिवधर्म दिनदर्शिका, आंतरराष्ट्रीय जिजाऊ जन्मोत्सव सोहळा तसेच ऑनलाईन सदस्यत्व, डिजिटल ओळखपत्रे व नियुक्तीपत्र प्रणालीद्वारे पारदर्शक कारभार.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Original Size Photo Lightbox Modal — Rendered via Portal directly in document.body */}
      {fullScreenPhoto && typeof document !== 'undefined' && createPortal(
        <div
          className="mhs-modal-enter fixed inset-0 z-[130] bg-black/95 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 select-none"
          onClick={() => setFullScreenPhoto(null)}
        >
          {/* Top-Right CLOSE Button (उजव्या वरच्या कोपर्यात CLOSE बटन) */}
          <button
            type="button"
            onClick={() => setFullScreenPhoto(null)}
            className="fixed top-3 right-3 sm:top-5 sm:right-5 z-[140] flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 bg-red-600 hover:bg-red-700 active:scale-95 text-white rounded-full font-bold text-xs sm:text-sm shadow-2xl transition-all cursor-pointer border border-white/30"
            title="CLOSE"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>CLOSE</span>
          </button>

          {/* Original full size photo display without any text, names or icons */}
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

  // Touch swipe state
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
      <div className="mb-4 pb-2 border-b border-teal-200/80 flex items-center justify-between">
        <div>
          <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#156B65]">
            अधिकृत प्रसिद्धी व बॅनर्स
          </span>
          <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#0B2545] mt-0.5">
            ताज्या घडामोडी
          </h2>
        </div>
        {activeBanners.length > 1 && (
          <span className="text-xs sm:text-sm font-mono tabular-nums font-bold text-[#0B2545] bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-md">
            {safeIndex + 1} / {activeBanners.length}
          </span>
        )}
      </div>

      <div
        className="w-full bg-white rounded-xl sm:rounded-2xl border border-teal-200/90 shadow-md overflow-hidden select-none"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* वरचा भाग: दिनांक व शीर्षक */}
        <div className="px-4 sm:px-6 py-3 sm:py-3.5 mss-theme-panel border-b border-teal-200/80 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-[#156B65]">
              ताज्या घडामोडी · {toEnglishDigits(current.date)}
            </span>
          </div>
          {current.title && (
            <h3 className="font-serifDevanagari text-[#0B2545] text-base sm:text-xl font-bold leading-snug">
              {toEnglishDigits(current.title)}
            </h3>
          )}
        </div>

        {/* मधला भाग: छायाचित्र किंवा इनलाईन शॉर्ट व्हिडिओ */}
        <div className="relative w-full min-h-[220px] sm:min-h-[280px] bg-[#FDFBF5] flex items-center justify-center">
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
                className="w-full h-auto max-h-[75vh] object-contain mx-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}

          {/* ठळक डावे व उजवे बाण */}
          {activeBanners.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); prevBanner(); }}
                className="absolute left-1.5 sm:left-3 top-1/2 -translate-y-1/2 bg-[#0B2545]/90 hover:bg-[#143966] text-white w-8 h-11 sm:w-10 sm:h-12 rounded-lg flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer border border-white/60 z-10 font-black text-xl"
                aria-label="मागील फोटो"
                title="मागील फोटो"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); nextBanner(); }}
                className="absolute right-1.5 sm:right-3 top-1/2 -translate-y-1/2 bg-[#0B2545]/90 hover:bg-[#143966] text-white w-8 h-11 sm:w-10 sm:h-12 rounded-lg flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer border border-white/60 z-10 font-black text-xl"
                aria-label="पुढील फोटो"
                title="पुढील फोटो"
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* खालचा भाग: सारांश व स्लाईड बटणे */}
        {(hasSummary || activeBanners.length > 1) && (
          <div className="px-4 sm:px-6 py-3 mss-theme-panel border-t border-teal-200/80 space-y-2.5">
            {hasSummary && (
              <p className="text-sm sm:text-base text-[#163A5F] leading-relaxed">
                {toEnglishDigits(current.summary)}
              </p>
            )}

            {activeBanners.length > 1 && (
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={prevBanner}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-teal-50 border border-teal-200 text-xs sm:text-sm font-bold text-[#0B2545] cursor-pointer transition-colors"
                >
                  ‹ मागील
                </button>

                <div className="flex items-center gap-1.5 flex-wrap justify-center max-w-[60%]">
                  {activeBanners.slice(0, 12).map((_, idx: number) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${idx === safeIndex ? 'bg-[#0B2545] w-5' : 'bg-teal-300 hover:bg-teal-400 w-2'}`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                  {activeBanners.length > 12 && (
                    <span className="text-xs font-mono text-[#36536E] ml-1">
                      ({safeIndex + 1}/{activeBanners.length})
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={nextBanner}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-teal-50 border border-teal-200 text-xs sm:text-sm font-bold text-[#0B2545] cursor-pointer transition-colors"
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


