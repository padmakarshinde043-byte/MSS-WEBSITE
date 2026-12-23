import React from 'react';
import { Calendar, Compass, HeartHandshake, Landmark, MapPin, Sprout, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  BALIRAJA_KENDRA_INFO,
  JANMOTSAV_12_JAN_SCHEDULE,
  SINDKHED_RAJA_TRAVEL_ROUTES,
  SOCIAL_INITIATIVES_CARDS,
} from '../data/marathaPortalData';
import { MarathaMehraabCrest, MarathaSectionDivider } from './MarathaHeritageMotifs';
import jijauSrushtiPalaceImg from '../assets/images/jijau_srushti_palace_1797994201438.jpg';

interface InitiativesTabProps {
  setCurrentTab: (tab: string) => void;
}

export const InitiativesTab: React.FC<InitiativesTabProps> = ({ setCurrentTab }) => {
  return (
    <div className="mss-theme-canvas pt-3 pb-8 sm:pt-5 sm:pb-12 text-[#1E293B]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 mb-4 sm:mb-6">
        <div className="mss-sapphire-showcase rounded-2xl p-4 sm:p-6">
          <MarathaMehraabCrest />
          <span className="text-xs sm:text-sm font-bold text-[#C2410C] tracking-wide block mt-2.5 mb-1">
            सामाजिक, सांस्कृतिक व कृषी प्रकल्प
          </span>
          <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#1E293B] leading-tight">
            प्रमुख उपक्रम व प्रकल्प
          </h1>
          <p className="text-[14px] sm:text-base text-[#475569] mt-1.5 max-w-3xl leading-relaxed">
            मातृतीर्थ सिंदखेडराजा येथील जिजाऊ सृष्टी प्रकल्प, नागपूरचे बळीराजा संशोधन केंद्र आणि राज्यभर राबविले जाणारे मोफत वसतिगृहे, वधू-वर मेळावे, व्यसनमुक्ती व आपत्ती निवारण उपक्रम.
          </p>
        </div>
        <div className="mt-3 sm:mt-4">
          <MarathaSectionDivider />
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 space-y-5 sm:space-y-8">
        {/* 1. जिजाऊ सृष्टी (सिंदखेडराजा) */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-2xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 bg-[#F8FAFC] min-h-[220px]">
              <img
                src={jijauSrushtiPalaceImg}
                alt="जिजाऊ सृष्टी, मातृतीर्थ सिंदखेडराजा"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover min-h-[220px] lg:min-h-[340px] block"
              />
            </div>

            <div className="lg:col-span-6 p-4 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                  <Landmark className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#C2410C] block">
                    सिंदखेडराजा, जि. बुलढाणा · मातृतीर्थ विकास प्रकल्प
                  </span>
                  <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                    जिजाऊ सृष्टी व वार्षिक 12 जानेवारी जन्मोत्सव
                  </h2>
                </div>
              </div>

              <p className="text-[14px] sm:text-[15px] text-[#334155] leading-relaxed">
                राष्ट्रमाता राजमाता जिजाऊ माँसाहेबांचे जन्मस्थान असलेल्या सिंदखेडराजा येथे मराठा सेवा संघाच्या संकल्पनेतून **‘जिजाऊ सृष्टी’** साकारण्यात आली आहे. हे केवळ ऐतिहासिक स्मारक नसून इतिहास संशोधन, प्रबोधन, ग्रंथप्रदर्शन व समतावादी विचारांचे राष्ट्रीय केंद्र आहे.
              </p>

              <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-xl p-3.5 space-y-2">
                <h3 className="text-sm font-extrabold text-[#C2410C] flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>12 जानेवारी जिजाऊ जन्मोत्सव नियोजन व वेळापत्रक</span>
                </h3>
                <ul className="space-y-1.5">
                  {JANMOTSAV_12_JAN_SCHEDULE.map((slot) => (
                    <li key={slot.time} className="text-[13px] text-[#334155]">
                      <strong className="font-mono tabular-nums text-[#1E293B]">{slot.time}:</strong> {slot.event}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="p-4 sm:px-7 sm:py-5 bg-[#F8FAFC] border-t border-[#E2E8F0] space-y-2.5">
            <h3 className="text-sm sm:text-base font-extrabold text-[#1E3A8A] flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[#EA580C]" />
              <span>सिंदखेडराजा येथे येण्याचे प्रमुख मार्ग</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {SINDKHED_RAJA_TRAVEL_ROUTES.map((r) => (
                <div key={r.mode} className="bg-white border border-[#E2E8F0] rounded-xl p-3">
                  <p className="text-xs font-extrabold text-[#C2410C] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{r.mode}</span>
                  </p>
                  <p className="text-[13px] text-[#475569] mt-1 leading-snug">{r.route}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. बळीराजा संशोधन केंद्र (नागपूर) */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-7 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
            <div className="w-10 h-10 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#1E40AF] block">नागपूर · कृषी व ग्रामीण अर्थकारण प्रकल्प</span>
              <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                {BALIRAJA_KENDRA_INFO.title}
              </h2>
            </div>
          </div>

          <p className="text-[14.5px] sm:text-[15.5px] text-[#334155] leading-relaxed">
            {BALIRAJA_KENDRA_INFO.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BALIRAJA_KENDRA_INFO.highlights.map((h) => (
              <div key={h} className="mss-glossy-blue rounded-xl p-3.5 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" />
                <p className="text-[13.5px] sm:text-[14.5px] text-[#1E293B] font-semibold leading-snug">
                  {h}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. राज्यव्यापी सामाजिक उपक्रम */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-7 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
            <div className="w-10 h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#C2410C] block">लोकसहभाग व समाजसेवा</span>
              <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                विविध सामाजिक उपक्रम
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {SOCIAL_INITIATIVES_CARDS.map((card) => (
              <div key={card.title} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 space-y-1.5">
                <span className="text-xs font-bold text-[#1E40AF] block">{card.badge}</span>
                <h3 className="font-serifDevanagari text-[16.5px] font-extrabold text-[#1E293B] leading-snug">
                  {card.title}
                </h3>
                <p className="text-[13.5px] sm:text-[14px] text-[#475569] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold text-[#475569]">
              या उपक्रमांमध्ये स्वयंसेवक किंवा सभासद म्हणून सहभागी होण्यासाठी नोंदणी करा.
            </span>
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
