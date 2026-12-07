import React, { useRef } from 'react';
import {
  Award,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  ShieldCheck,
  Users,
  ArrowLeft,
  Building2,
  UserPlus,
  Camera,
} from 'lucide-react';
import { ORG_DETAILS } from '../data/mahasanghData';
import { useFounderPhoto } from '../utils/founderPhoto';
import { RajmudraCornerAccents } from './MarathaHeritageMotifs';

interface FounderProfileTabProps {
  setCurrentTab: (tab: string) => void;
}

export const FounderProfileTab: React.FC<FounderProfileTabProps> = ({ setCurrentTab }) => {
  const { photoSrc: founderPhotoSrc, updateFromFile: updateFounderPhoto } = useFounderPhoto();
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const navigate = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mss-theme-canvas min-h-[75vh] py-8 sm:py-12 px-4 sm:px-6 text-[#351410]">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#4A0E0E] hover:text-[#8C2D19] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>मुख्यपृष्ठावर परत जा</span>
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C2D19]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>अधिकृत संस्थापक नेतृत्व परिचय</span>
          </span>
        </div>

        {/* Main Official Profile Card */}
        <article
          itemScope
          itemType="https://schema.org/Person"
          className="mss-heritage-card rounded-2xl shadow-md overflow-hidden"
        >
          {/* Royal Crimson-Maroon & Gold Header Banner */}
          <div className="mss-theme-hero text-[#FDFBF7] p-6 sm:p-8 md:p-10 relative overflow-hidden border-b-2 border-[#C59B27]/70">
            <RajmudraCornerAccents />
            <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
              <figure className="shrink-0 text-center space-y-2.5">
                <div className="mss-medallion-ring p-[4px] rounded-2xl inline-block">
                  <img
                    src={founderPhotoSrc}
                    alt={`${ORG_DETAILS.founderPresident.name} — ${ORG_DETAILS.founderPresident.role}, ${ORG_DETAILS.name}`}
                    title={`${ORG_DETAILS.founderPresident.name} — ${ORG_DETAILS.founderPresident.role}, ${ORG_DETAILS.name}`}
                    itemProp="image"
                    width="180"
                    height="180"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="w-36 h-36 sm:w-44 sm:h-44 rounded-[13px] object-cover object-top bg-white block"
                  />
                </div>
                <input
                  ref={photoInputRef}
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
                  onClick={() => photoInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A0E0E] hover:text-[#8C2D19] bg-[#FDFBF7] hover:bg-white border border-[#C59B27]/60 px-3 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 text-[#8C2D19]" />
                  <span>फोटो अपलोड / बदला</span>
                </button>
                <figcaption className="sr-only">
                  {ORG_DETAILS.founderPresident.name} — {ORG_DETAILS.founderPresident.role}, {ORG_DETAILS.name}
                </figcaption>
              </figure>

              <div className="flex-1 text-center sm:text-left space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-[#F8DF95] text-xs sm:text-sm font-bold">
                  <Award className="w-4 h-4 text-[#F2D06B] shrink-0" />
                  <span itemProp="jobTitle">
                    {ORG_DETAILS.founderPresident.role} (Founder President)
                  </span>
                </div>

                <h1
                  itemProp="name"
                  className="font-serifDevanagari text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight mss-hero-title-shadow"
                >
                  {ORG_DETAILS.founderPresident.name}
                </h1>

                <p className="text-sm sm:text-base font-bold text-[#F8DF95] tracking-wide">
                  Shivshri Purushottamji Khedekar
                </p>

                <div
                  itemProp="worksFor"
                  itemScope
                  itemType="https://schema.org/Organization"
                  className="pt-1 space-y-0.5"
                >
                  <p itemProp="name" className="text-base sm:text-lg font-extrabold text-[#FDFBF7]">
                    {ORG_DETAILS.name}
                  </p>
                  <p className="text-xs sm:text-sm text-[#EAD7BD] font-medium">
                    Maratha Seva Sangh Maharashtra Rajya · नोंदणी क्र. {ORG_DETAILS.registrationShort}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <a
                    href={`tel:+91${ORG_DETAILS.founderPresident.phone}`}
                    itemProp="telephone"
                    className="mss-btn-royal-gold inline-flex items-center gap-2 rounded-lg font-bold text-sm px-4 py-2"
                  >
                    <Phone className="w-4 h-4 text-[#FFF1C2] relative z-10" />
                    <span className="relative z-10">+91 {ORG_DETAILS.founderPresident.phone}</span>
                  </a>
                  <a
                    href={`mailto:${ORG_DETAILS.email}`}
                    itemProp="email"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FFFDF9] hover:bg-white text-[#4A0E0E] border border-[#C59B27]/60 font-bold text-sm px-4 py-2 transition-colors shadow-xs"
                  >
                    <Mail className="w-4 h-4 text-[#9E3C16]" />
                    <span>{ORG_DETAILS.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Details Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Key Identity Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#FDFBF7] border border-[#DFC8A2] p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FAF2E3] text-[#8C2D19] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#9E3C16]">
                    स्थापना व ऐतिहासिक वाटचाल
                  </h2>
                  <p className="text-sm sm:text-base font-bold text-[#4A0E0E] mt-1">
                    {ORG_DETAILS.founderPresident.education}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#FDFBF7] border border-[#DFC8A2] p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FAF2E3] text-[#9E3C16] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#9E3C16]">
                    मुख्यालय व कार्यक्षेत्र
                  </h2>
                  <p className="text-sm font-bold text-[#4A0E0E] mt-1">
                    <span itemProp="addressLocality">अकोला</span>,{' '}
                    <span itemProp="addressRegion">महाराष्ट्र राज्य</span>
                  </p>
                  <p className="text-xs text-[#6B4332] mt-0.5">
                    कार्यक्षेत्र: महाराष्ट्र राज्य (34 जिल्हे · 350+ तालुके · 34 कक्ष)
                  </p>
                </div>
              </div>
            </div>

            {/* Founder Message */}
            <section className="rounded-xl bg-[#FAF2E3] border border-[#DFC8A2] p-5 sm:p-6">
              <h2 className="text-sm sm:text-base font-extrabold text-[#4A0E0E] flex items-center gap-2 mb-2.5">
                <Building2 className="w-4 h-4 text-[#8C2D19]" />
                <span>संस्थापक अध्यक्ष यांचा संदेश</span>
              </h2>
              <blockquote className="text-sm sm:text-base text-[#5E3A2B] leading-relaxed italic">
                "{ORG_DETAILS.founderPresident.message}"
              </blockquote>
            </section>

            {/* Bilingual Overview */}
            <section className="space-y-3 text-sm sm:text-base text-[#5E3A2B] leading-relaxed">
              <h2 className="text-base sm:text-lg font-extrabold text-[#4A0E0E]">
                संघटनात्मक नेतृत्व व सामाजिक कार्यपरिचय
              </h2>
              <p>
                <strong className="text-[#4A0E0E]">शिवश्री पुरुषोत्तमजी खेडेकर</strong> यांच्या नेतृत्वाखाली दि. 22 जुलै 1990 रोजी अकोला येथे <strong className="text-[#4A0E0E]">मराठा सेवा संघ</strong> या संघटनेची स्थापना झाली. शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीच्या माध्यमातून 34 विविध कक्ष उभारून महाराष्ट्रासह देश-परदेशात सामाजिक, शैक्षणिक व सांस्कृतिक प्रबोधनाची लोकचळवळ उभी केली.
              </p>
              <p className="text-[#6B4332] text-sm">
                <strong className="text-[#4A0E0E]">Maratha Seva Sangh Maharashtra Rajya</strong> (Founded 22 July 1990, HQ Akola; Reg. No. Maharashtra-3038 &amp; F-2238) works across 34 districts, 350+ talukas, and 34 specialized wings for inclusive educational, economic, cultural, and social empowerment.
              </p>
            </section>

            {/* Action Links */}
            <div className="pt-4 border-t border-[#DFC8A2] flex flex-wrap items-center gap-3">
              <a
                href="/leadership"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('leadership');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-[#FAF2E3] text-[#4A0E0E] border border-[#D4BA92] font-bold text-sm px-4 py-2.5 transition-colors"
              >
                <Users className="w-4 h-4 text-[#9E3C16]" />
                <span>राज्य कार्यकारिणी पहा</span>
              </a>
              <a
                href="/membership"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('membership');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#8C2D19] hover:bg-[#6B1612] text-white font-bold text-sm px-4 py-2.5 shadow-sm transition-colors"
              >
                <UserPlus className="w-4 h-4 text-[#FDE5B0]" />
                <span>ऑनलाईन सदस्यत्व नोंदणी</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default FounderProfileTab;
