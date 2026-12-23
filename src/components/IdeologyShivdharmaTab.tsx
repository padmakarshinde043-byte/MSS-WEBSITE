import React from 'react';
import {
  BookOpen,
  Compass,
  Flag,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  ArrowRight,
} from 'lucide-react';
import {
  SHIVDHARMA_INSPIRATIONS,
  SHIVDHARMA_CORE_PRINCIPLES,
  SHIVDHWAJ_SYMBOLISM,
  SHIVDHARMA_BOOKS,
  MOVEMENT_STANCES,
} from '../data/marathaPortalData';
import { MarathaMehraabCrest, MarathaSectionDivider } from './MarathaHeritageMotifs';
import shivdhwajBannerImg from '../assets/images/shivdhwaj_heritage_banner_1797994203197.jpg';
import shivdharmaBooksImg from '../assets/images/shivdharma_books_showcase_1797994199858.jpg';

interface IdeologyShivdharmaTabProps {
  setCurrentTab: (tab: string) => void;
}

export const IdeologyShivdharmaTab: React.FC<IdeologyShivdharmaTabProps> = ({ setCurrentTab }) => {
  return (
    <div className="mss-theme-canvas pt-3 pb-8 sm:pt-5 sm:pb-12 text-[#1E293B]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 mb-4 sm:mb-6">
        <div className="mss-sapphire-showcase rounded-2xl p-4 sm:p-6">
          <MarathaMehraabCrest />
          <span className="text-xs sm:text-sm font-bold text-[#1E40AF] tracking-wide block mt-2.5 mb-1">
            वैचारिक अधिष्ठान · मानवतावादी मूल्यव्यवस्था
          </span>
          <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#1E293B] leading-tight">
            विचारधारा व शिवधर्म (12 जानेवारी 2005)
          </h1>
          <p className="text-[14px] sm:text-base text-[#475569] mt-1.5 max-w-3xl leading-relaxed">
            राजमाता जिजाऊ, छत्रपती शिवाजी महाराज, छत्रपती संभाजी महाराज, संत तुकाराम, महात्मा फुले, राजर्षी शाहू महाराज व डॉ. बाबासाहेब आंबेडकर यांच्या समतावादी विचारांवर आधारित विज्ञाननिष्ठ व मानवतावादी जीवनदृष्टी.
          </p>
        </div>
        <div className="mt-3 sm:mt-4">
          <MarathaSectionDivider />
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 space-y-5 sm:space-y-8">
        {/* 1. प्रेरणास्थाने */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-7 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
            <div className="w-10 h-10 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#1E40AF] block">आदर्श व मूल्यस्त्रोत</span>
              <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                आमची सात प्रेरणास्थाने
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {SHIVDHARMA_INSPIRATIONS.map((icon, idx) => (
              <div
                key={icon.id}
                className="bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#EA580C] rounded-xl p-3.5 sm:p-4 space-y-1.5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#C2410C]">
                  <span>{icon.role}</span>
                  <span className="font-mono tabular-nums text-[#64748B]">0{idx + 1}</span>
                </div>
                <h3 className="font-serifDevanagari text-[16.5px] sm:text-[18px] font-extrabold text-[#1E293B]">
                  {icon.name}
                </h3>
                <p className="text-xs sm:text-[13px] font-bold text-[#1E40AF]">{icon.title}</p>
                <p className="text-[13.5px] sm:text-[14px] text-[#475569] leading-relaxed">
                  {icon.contribution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. शिवधर्म प्रकटन व मूलभूत सिद्धांत */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-7 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#C2410C] block">
                  12 जानेवारी 2005 · मातृतीर्थ सिंदखेडराजा
                </span>
                <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                  शिवधर्म — मानवी मूल्यांचा व समतेचा जीवनमार्ग
                </h2>
              </div>
            </div>
          </div>

          <p className="text-[14.5px] sm:text-[15.5px] text-[#334155] leading-relaxed max-w-4xl">
            12 जानेवारी 2005 रोजी राजमाता जिजाऊंच्या जन्मस्थळी सिंदखेडराजा येथे सुमारे 14 लाख बहुजन व शिवभक्तांच्या साक्षीने **शिवधर्म** प्रकट करण्यात आला. अंधश्रद्धा, विषमता, कर्मकांड आणि जन्मजात श्रेष्ठ-कनिष्ठता नाकारून विज्ञाननिष्ठ, समतावादी व मानवतावादी समाज घडविणे हा शिवधर्माचा गाभा आहे.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {SHIVDHARMA_CORE_PRINCIPLES.map((item) => (
              <div key={item.num} className="mss-glossy-amber rounded-xl p-4 space-y-1.5">
                <span className="text-xs font-mono tabular-nums font-extrabold text-[#C2410C] block">
                  सिद्धांत {item.num}
                </span>
                <h3 className="font-serifDevanagari text-[16.5px] font-extrabold text-[#1E293B]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] sm:text-[14px] text-[#475569] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. शिवध्वज — रंग, प्रतीक व वैचारिक अर्थ (with Dedicated Generated Visual) */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-2xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative bg-[#F8FAFC] min-h-[220px]">
              <img
                src={shivdhwajBannerImg}
                alt="सह्याद्री गडकिल्ल्यावर फडकणारा भगवा शिवध्वज"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover min-h-[220px] lg:min-h-[340px] block"
              />
            </div>

            <div className="lg:col-span-6 p-4 sm:p-7 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                  <Flag className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#C2410C] block">स्वराज्य व समतेचे प्रतीक</span>
                  <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                    शिवध्वज — रंग, आकार व वैचारिक अर्थ
                  </h2>
                </div>
              </div>

              <div className="space-y-3">
                {SHIVDHWAJ_SYMBOLISM.map((sym, idx) => (
                  <div key={sym.title} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3">
                    <h3 className="font-serifDevanagari text-[15px] sm:text-[16px] font-extrabold text-[#1E3A8A]">
                      0{idx + 1}. {sym.title}
                    </h3>
                    <p className="text-[13.5px] sm:text-[14px] text-[#475569] mt-0.5 leading-relaxed">
                      {sym.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. शिवधर्म ग्रंथसंपदा व जोडलेले चित्र */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-7 shadow-2xs space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]">
                <img
                  src={shivdharmaBooksImg}
                  alt="शिवधर्म संहिता, शिवधर्मगाथा व वैचारिक ग्रंथसंपदा"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-auto object-cover block"
                />
              </div>
              <p className="text-xs text-[#64748B] mt-2 text-center font-medium">
                शिवधर्म संहिता, शिवधर्मगाथा व सत्यशोधकी शिवचरित्र ग्रंथसंग्रह
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1E40AF] block">प्रमाण साहित्य व संहिता</span>
                  <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                    शिवधर्म पुस्तके व वैचारिक दस्तऐवज
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SHIVDHARMA_BOOKS.map((book) => (
                  <div
                    key={book.id}
                    className={`rounded-xl p-3.5 space-y-1 ${
                      book.accent === 'saffron'
                        ? 'mss-glossy-amber'
                        : book.accent === 'blue'
                          ? 'mss-glossy-blue'
                          : 'mss-glossy-emerald'
                    }`}
                  >
                    <span className="text-[11.5px] font-bold text-[#64748B] block">
                      {book.category}
                    </span>
                    <h3 className="font-serifDevanagari text-[16px] font-extrabold text-[#1E293B]">
                      {book.title}
                    </h3>
                    <p className="text-xs font-bold text-[#C2410C]">लेखक: {book.author}</p>
                    <p className="text-[13px] text-[#475569] leading-relaxed pt-0.5">
                      {book.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentTab('publications');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mss-btn-royal-blue text-xs sm:text-sm font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>संपूर्ण जिजाई प्रकाशन सूची पहा</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. चळवळीची भूमिका: आरक्षण, शिक्षण व सामाजिक समता */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-7 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
            <div className="w-10 h-10 rounded-xl mss-icon-emerald flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#475569] block">धोरणात्मक भूमिका</span>
              <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                आरक्षण, शिक्षण आणि सामाजिक समतेबाबत चळवळीची भूमिका
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
            {MOVEMENT_STANCES.map((stance, idx) => (
              <div key={stance.title} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 space-y-2.5">
                <span className="text-xs font-mono tabular-nums font-bold text-[#1E40AF]">
                  भूमिका 0{idx + 1}
                </span>
                <h3 className="font-serifDevanagari text-[16.5px] font-extrabold text-[#1E293B] leading-snug">
                  {stance.title}
                </h3>
                <ul className="space-y-2">
                  {stance.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-[13.5px] text-[#334155] leading-relaxed">
                      <ShieldCheck className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 bg-[#FFF7ED] border border-[#FED7AA] rounded-xl p-4">
            <div className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#1E293B]">
              <Users className="w-5 h-5 text-[#EA580C] shrink-0" />
              <span>समतावादी शिवधर्माच्या व पंचसूत्रीच्या कार्यात सहभागी व्हा.</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setCurrentTab('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mss-btn-saffron text-xs sm:text-sm font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>सभासद नोंदणी करा</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
