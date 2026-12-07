import React from 'react';
import {
  ShieldCheck,
  Award,
  BookOpen,
  CheckCircle,
  Target,
  Clock,
  Scale,
  GraduationCap,
  Users,
  Megaphone,
  FileText,
  Phone,
  Layers,
} from 'lucide-react';
import {
  ORG_DETAILS,
  CORE_PRINCIPLES,
  CORE_DEMANDS,
  ACTION_PLAN,
  MEMBER_BENEFITS,
  MARATHA_SEVA_SANGH_PANCHASUTRI,
  MARATHA_SEVA_SANGH_PANCHADAN,
  MARATHA_SEVA_SANGH_34_CELLS,
  MARATHA_SEVA_SANGH_20_OBJECTIVES,
  MARATHA_SEVA_SANGH_PUBLICATIONS,
} from '../data/mahasanghData';
import { useFounderPhoto } from '../utils/founderPhoto';
import { RajmudraCornerAccents, MarathaSectionDivider } from './MarathaHeritageMotifs';

interface AboutTabProps {
  setCurrentTab: (tab: string) => void;
}

export const AboutTab: React.FC<AboutTabProps> = ({ setCurrentTab }) => {
  const { photoSrc: founderPhotoSrc } = useFounderPhoto();
  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scale':
        return <Scale className="w-5 h-5 text-[#8C2D19]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#8C2D19]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#8C2D19]" />;
      case 'Megaphone':
        return <Megaphone className="w-5 h-5 text-[#8C2D19]" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#8C2D19]" />;
      case 'Award':
        return <Award className="w-5 h-5 text-[#8C2D19]" />;
      default:
        return <Target className="w-5 h-5 text-[#8C2D19]" />;
    }
  };

  return (
    <div className="mss-theme-canvas pt-4 pb-10 text-[#351410]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mb-5">
        <div className="pb-3">
          <h1 className="font-serifDevanagari text-xl sm:text-2xl md:text-3xl font-extrabold text-[#4A0E0E]">
            आमच्याबद्दल — मराठा सेवा संघ महाराष्ट्र राज्य
          </h1>
        </div>
        <MarathaSectionDivider />
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        {/* भाग १: स्थापना, इतिहास, नोंदणी व पंचसूत्री */}
        <section className="mss-heritage-card rounded-2xl p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="inline-flex items-center gap-1.5 text-[#9E3C16] text-xs sm:text-sm font-bold">
                <ShieldCheck className="w-4 h-4 text-[#8C2D19] shrink-0" />
                <span>स्थापना: {ORG_DETAILS.foundingDate} · नोंदणी क्र. {ORG_DETAILS.registrationNo}</span>
              </div>

              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#4A0E0E] leading-tight">
                मराठा सेवा संघाची ऐतिहासिक निर्मिती व भूमिका
              </h2>

              <p className="text-base text-[#5E3A2B] leading-relaxed">
                <strong className="text-[#4A0E0E]">दि. 22 जुलै 1990</strong> रोजी अकोला शहरातील सार्वजनिक बांधकाम विभागाच्या सिव्हिल लाईन्स स्थित विकास बंगल्यावर राज्यभरातील सुमारे 300 निमंत्रित निवडक मराठा बंधू-भगिनी एकत्र आले. समाजाच्या शैक्षणिक, आर्थिक, सांस्कृतिक व सामाजिक आव्हानांवर सखोल चर्चा होऊन <strong className="text-[#4A0E0E]">कुणबी, मराठा, पाटील, देशमुख, राजपूत</strong> असे सर्व घटक एकत्रित करून <strong className="text-[#4A0E0E]">मराठा सेवा संघ</strong> या संघटनेची स्थापना झाली.
              </p>

              <p className="text-base text-[#5E3A2B] leading-relaxed">
                संस्था नोंदणी अधिनियम (क्र. <strong className="text-[#4A0E0E]">महाराष्ट्र - 3038 - अकोला दि. 31/08/1990</strong>) व मुंबई सार्वजनिक विश्वस्त संस्था कायदा (क्र. <strong className="text-[#4A0E0E]">एफ-2238, अकोला दि. 20/11/1990</strong>) नुसार अकोला मुख्यालय ठेवून संघाची रीतसर नोंदणी करण्यात आली. मराठा समाजातील सर्वच घटकांची सर्वांगीण उन्नती साधताना बहुजन समाजातील सर्व समूहांचे सहकार्य घेणे व देणे, सामाजिक सलोखा निर्माण करून <strong className="text-[#4A0E0E]">बहुजन हिताय - बहुजन सुखाय</strong> साध्य करणे हे संघाचे मूलभूत धोरण आहे.
              </p>

              <p className="text-base text-[#5E3A2B] leading-relaxed">
                30 सप्टेंबर 1993 च्या लातूर महाभूकंपात संस्थापक अध्यक्ष शिवश्री पुरुषोत्तमजी खेडेकर व समाज बांधवांनी प्रत्यक्ष जागेवर मदतकार्य केले. 26 जानेवारी 2001 रोजी गुजरातच्या भुज भूकंपग्रस्तांसाठी ₹81 लक्ष रुपये मदत निधी सुपूर्द केला. तसेच हरियाणामधील पानिपत युद्धात परागंदा झालेल्या आठ लाख मराठा बांधवांशी ऐतिहासिक सांस्कृतिक समन्वय घडवून आणला.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#FAF2E3] text-[#351410] p-5 sm:p-7 rounded-xl border border-[#DFC8A2] space-y-4">
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-black text-[#4A0E0E] pb-2 border-b border-[#D4BA92]">
                मराठा सेवा संघाची पंचसूत्री व पंचदान
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#5E3A2B]">
                {MARATHA_SEVA_SANGH_PANCHASUTRI.map((item) => (
                  <li key={item.num} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#8C2D19] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#4A0E0E]">{item.title}:</strong> {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#D4BA92]">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#9E3C16] block mb-2">
                  पंचसूत्री पूर्ततेसाठी पंचदान:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {MARATHA_SEVA_SANGH_PANCHADAN.map((dan) => (
                    <span
                      key={dan}
                      className="px-2.5 py-1 rounded-md bg-white border border-[#D4BA92] text-[#4A0E0E] text-xs sm:text-sm font-bold"
                    >
                      {dan}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Founder President Message & Authentic Vision */}
        <section className="mss-theme-hero mss-rajmudra-frame text-[#FDFBF7] rounded-2xl p-5 sm:p-8 relative overflow-hidden">
          <RajmudraCornerAccents />
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 text-center md:text-left space-y-3">
              <div className="inline-block p-[3.5px] rounded-2xl mss-medallion-ring">
                <img
                  src={founderPhotoSrc}
                  alt={ORG_DETAILS.founderPresident.name}
                  referrerPolicy="no-referrer"
                  className="w-32 h-32 sm:w-36 sm:h-36 object-cover object-top rounded-[13px] bg-white block"
                />
              </div>
              <div>
                <span className="text-[#F8DF95] text-xs sm:text-sm font-bold tracking-wide block">
                  {ORG_DETAILS.founderPresident.role}
                </span>
                <h3 className="font-serifDevanagari text-lg sm:text-xl font-black text-white mt-0.5 mss-hero-title-shadow">
                  {ORG_DETAILS.founderPresident.name}
                </h3>
                <p className="text-sm text-[#EAD7BD] font-medium mt-0.5">
                  {ORG_DETAILS.founderPresident.education}
                </p>
              </div>
            </div>

            <div className="md:col-span-8 space-y-3">
              <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#C59B27]">
                संस्थापक विचार व संदेश
              </span>
              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-black text-white leading-snug">
                "संघटित कुणबी-मराठा व बहुजन समाजासमोर कुठलाही प्रश्न उरत नाही — समता, स्वातंत्र्य व बंधुता हीच आपली ओळख."
              </h2>
              <p className="text-base text-[#F1E2D0] leading-relaxed font-medium">
                {ORG_DETAILS.founderPresident.message}
              </p>
              <p className="text-base text-[#E5D3BE] leading-relaxed">
                आज मराठा सेवा संघ ही केवळ एक संघटना राहिलेली नसून एक अस्मितेची लोकचळवळ बनली आहे. आपल्या 34 कक्षांपैकी आवडत्या कक्षात सक्रिय सहभाग घ्या, मराठा मार्ग व जिजाई प्रकाशनाचे साहित्य वाचा आणि देश-परदेशात सामाजिक परिवर्तनाचा संदेश पोहोचवा.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: 4-Level Organizational Structure & Publications */}
        <section className="bg-white p-5 sm:p-7 rounded-2xl border border-[#DFC8A2] shadow-xs">
          <div className="mb-5 pb-3 border-b border-[#DFC8A2]">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#9E3C16]">
              संघटना रचना व साहित्य प्रसार
            </span>
            <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#4A0E0E]">
              कार्यकारिणीची 4-स्तरीय रचना आणि अधिकृत प्रकाशने
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-4 sm:p-5 rounded-xl bg-[#FDFBF7] border border-[#DFC8A2] space-y-2.5">
              <h4 className="font-serifDevanagari text-lg font-bold text-[#4A0E0E] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#9E3C16]" />
                <span>विविध स्तरीय कार्यकारिणी रचना</span>
              </h4>
              <ol className="list-decimal list-inside space-y-1.5 text-sm sm:text-base text-[#5E3A2B]">
                <li><strong className="text-[#4A0E0E]">प्रमुख केंद्रीय कार्यकारिणी:</strong> राष्ट्रीय, राज्य व जागतिक पातळीवर</li>
                <li><strong className="text-[#4A0E0E]">विभागीय कार्यकारिणी:</strong> महसूल वा सोयीनुसार विभागीय पातळीवर</li>
                <li><strong className="text-[#4A0E0E]">जिल्हा कार्यकारिणी:</strong> महसूल जिल्हा वा सोयीनुरूप (सर्व 34 जिल्हे)</li>
                <li><strong className="text-[#4A0E0E]">स्थानिक कार्यकारिणी:</strong> महानगर, शहर, तालुका, वॉर्ड वा ग्राम पातळीवर</li>
              </ol>
              <p className="text-xs sm:text-sm text-[#6B4332] pt-1">
                कार्यकारिणीमध्ये अध्यक्ष, कार्याध्यक्ष, उपाध्यक्ष, सचिव, सहसचिव, कोषाध्यक्ष, सहकोषाध्यक्ष व सदस्य अशी लोकशाही निवड रचना असते.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#FDFBF7] border border-[#DFC8A2] space-y-2.5">
              <h4 className="font-serifDevanagari text-lg font-bold text-[#4A0E0E] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#8C2D19]" />
                <span>मुखपत्र, प्रकाशने व समाजजागृती उपक्रम</span>
              </h4>
              <ul className="space-y-2 text-sm sm:text-base text-[#5E3A2B]">
                {MARATHA_SEVA_SANGH_PUBLICATIONS.map((pub) => (
                  <li key={pub.name}>
                    <strong className="text-[#4A0E0E]">{pub.name}:</strong> {pub.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3.5: All 34 Official Cells (मराठा सेवा संघ प्रणित कक्ष व उपक्रम) */}
        <section className="bg-white p-5 sm:p-7 rounded-2xl border border-[#DFC8A2] shadow-xs">
          <div className="mb-5 pb-3 border-b border-[#DFC8A2] flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#9E3C16]">
                शास्त्रशुद्ध नियोजन व कृती कक्ष
              </span>
              <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#4A0E0E]">
                मराठा सेवा संघ प्रणित 34 कक्ष व उपक्रम
              </h3>
            </div>
            <span className="text-xs sm:text-sm font-bold bg-[#FAF2E3] text-[#4A0E0E] border border-[#D4BA92] px-3 py-1 rounded-lg">
              एकूण कक्ष: <strong className="font-mono text-[#8C2D19]">{MARATHA_SEVA_SANGH_34_CELLS.length}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {MARATHA_SEVA_SANGH_34_CELLS.map((cell) => (
              <div
                key={cell.num}
                className="p-3.5 rounded-xl bg-[#FFFDF9] hover:bg-[#FAF2E3] border border-[#DFC8A2] hover:border-[#9E3C16] transition-colors flex items-start gap-3"
              >
                <span className="w-7 h-7 rounded-lg bg-[#4A0E0E] text-[#FDE5B0] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {cell.num}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="font-serifDevanagari font-bold text-sm sm:text-base text-[#4A0E0E] leading-snug">
                    {cell.name}
                  </h4>
                  {cell.head && (
                    <p className="text-xs text-[#6B4332] mt-0.5 truncate">{cell.head}</p>
                  )}
                  {cell.phone && (
                    <a
                      href={`tel:${cell.phone}`}
                      className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#8C2D19] hover:text-[#4A0E0E] mt-1"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{cell.phone}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: 4 Core Organizational Principles */}
        <section>
          <div className="mb-5 pb-3 border-b border-[#DFC8A2]">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#9E3C16]">
              कार्यपद्धती
            </span>
            <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#4A0E0E]">
              मराठा सेवा संघाची 4 मूलभूत तत्त्वे
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_PRINCIPLES.map((principle, index) => (
              <div
                key={index}
                className="bg-white p-4 sm:p-5 rounded-xl border border-[#DFC8A2] shadow-2xs hover:border-[#9E3C16] transition-all"
              >
                <span className="text-xs sm:text-sm font-mono font-bold text-[#8C2D19] block mb-1">
                  तत्त्व #{index + 1}
                </span>
                <h4 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#4A0E0E] mb-2">
                  {principle.title}
                </h4>
                <p className="text-base text-[#6B4332] leading-relaxed">
                  {principle.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* भाग २: संस्थेची 20 अधिकृत उद्दिष्टे, अभियाने व कृती आराखडा */}
        <div className="pt-6 border-t-2 border-[#9E3C16]/35">
          <div className="mb-6">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#9E3C16]">
              संस्थेची घटनात्मक उद्दिष्टे व कृती आराखडा
            </span>
            <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#4A0E0E] mt-1">
              मराठा सेवा संघाची 20 अधिकृत उद्दिष्टे व राज्यव्यापी अभियाने
            </h2>
            <p className="text-base text-[#6B4332] mt-2 max-w-3xl leading-relaxed">
              नोंदणीकृत घटनेनुसार समाजाच्या सर्वांगीण शैक्षणिक, आर्थिक, सांस्कृतिक व सामाजिक विकासासाठी निश्चित केलेली 20 मूलभूत उद्दिष्टे आणि कार्यप्रणाली.
            </p>
          </div>
        </div>

        {/* All 20 Official Objectives */}
        <section className="bg-white p-5 sm:p-7 rounded-2xl border border-[#DFC8A2] shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#DFC8A2]">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#8C2D19]" />
              <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#4A0E0E]">
                संस्थेची 20 उद्दिष्टे (घटनेनुसार)
              </h3>
            </div>
            <span className="text-xs sm:text-sm text-[#6B4332] font-medium">
              एकूण: <strong className="font-mono text-[#4A0E0E]">{MARATHA_SEVA_SANGH_20_OBJECTIVES.length}</strong> उद्दिष्टे
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {MARATHA_SEVA_SANGH_20_OBJECTIVES.map((objText, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FDFBF7] border border-[#DFC8A2]"
              >
                <span className="w-6 h-6 rounded-full bg-[#4A0E0E] text-[#FDE5B0] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base text-[#351410] leading-relaxed">{objText}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Major Campaigns & Initiatives */}
        <section>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#DFC8A2]">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#8C2D19]" />
              <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#4A0E0E]">
                प्रमुख अभियाने व ध्येय पाठपुरावा
              </h3>
            </div>
            <span className="text-xs sm:text-sm text-[#6B4332] font-medium">
              एकूण: <strong className="font-mono text-[#4A0E0E]">{CORE_DEMANDS.length}</strong> प्रमुख अभियाने
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CORE_DEMANDS.map((demand, idx) => (
              <div
                key={idx}
                className="bg-white p-5 sm:p-6 rounded-2xl border border-[#DFC8A2] shadow-2xs hover:shadow-md hover:border-[#9E3C16] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs sm:text-sm font-mono font-bold text-[#4A0E0E] bg-[#FAF2E3] px-2.5 py-0.5 rounded-md border border-[#DFC8A2]">
                      अभियान #{idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#8C2D19] bg-[#FAF1E4] px-2 py-0.5 rounded border border-[#E6CFAF]">
                      <Clock className="w-3.5 h-3.5 text-[#9E3C16]" />
                      {demand.status}
                    </span>
                  </div>

                  <h4 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#4A0E0E] leading-snug">
                    {demand.title}
                  </h4>

                  <p className="text-base text-[#5E3A2B] mt-2 leading-relaxed">
                    {demand.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#EFE3D4] flex items-center justify-between text-xs sm:text-sm text-[#6B4332]">
                  <span>मराठा सेवा संघ महाराष्ट्र राज्य</span>
                  <span className="text-[#9E3C16] font-semibold">निरंतर कार्यरत</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Action Plan */}
        <section className="bg-white p-5 sm:p-7 rounded-2xl border border-[#DFC8A2] shadow-xs">
          <div className="mb-5 pb-3 border-b border-[#DFC8A2]">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#9E3C16]">
              टप्प्याटप्प्याने वाटचाल
            </span>
            <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#4A0E0E]">
              मराठा सेवा संघाचा कृती आराखडा
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ACTION_PLAN.map((plan, idx) => (
              <div key={idx} className="bg-[#FDFBF7] p-4 rounded-xl border border-[#DFC8A2] flex flex-col justify-between">
                <div>
                  <span className="text-xs sm:text-sm font-mono font-bold text-[#8C2D19] block mb-1">
                    टप्पा #{plan.step}
                  </span>
                  <h4 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#4A0E0E] mb-2">
                    {plan.phase}
                  </h4>
                  <p className="text-base text-[#5E3A2B] leading-relaxed mb-3">
                    {plan.desc}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#DFC8A2] flex flex-wrap gap-1.5">
                  {plan.badges.map((b, bIdx) => (
                    <span key={bIdx} className="text-xs sm:text-sm bg-white border border-[#D4BA92] text-[#4A0E0E] px-2 py-0.5 rounded font-medium">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: Member Benefits */}
        <section>
          <div className="mb-5 pb-3 border-b border-[#DFC8A2] flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#9E3C16]">
                सभासदांना लाभ व सहभाग
              </span>
              <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#4A0E0E]">
                मराठा सेवा संघ सदस्यांना मिळणाऱ्या डिजिटल व सामाजिक सुविधा
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setCurrentTab('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#8C2D19] hover:bg-[#6B1612] text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-lg shadow-xs cursor-pointer transition-colors"
            >
              सदस्यत्व नोंदणी करा →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MEMBER_BENEFITS.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-white p-4 sm:p-5 rounded-xl border border-[#DFC8A2] shadow-2xs hover:border-[#9E3C16] transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FAF2E3] flex items-center justify-center mb-2.5">
                  {getBenefitIcon(benefit.icon)}
                </div>
                <h4 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#4A0E0E] mb-1.5">
                  {benefit.title}
                </h4>
                <p className="text-base text-[#5E3A2B] leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
