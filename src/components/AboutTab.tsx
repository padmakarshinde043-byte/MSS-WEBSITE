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
import { MarathaMehraabCrest, MarathaSectionDivider } from './MarathaHeritageMotifs';

interface AboutTabProps {
  setCurrentTab: (tab: string) => void;
}

export const AboutTab: React.FC<AboutTabProps> = ({ setCurrentTab }) => {
  const { photoSrc: founderPhotoSrc } = useFounderPhoto();
  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scale':
        return <Scale className="w-5 h-5 text-white" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-white" />;
      case 'Users':
        return <Users className="w-5 h-5 text-white" />;
      case 'Megaphone':
        return <Megaphone className="w-5 h-5 text-white" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-white" />;
      case 'Award':
        return <Award className="w-5 h-5 text-white" />;
      default:
        return <Target className="w-5 h-5 text-white" />;
    }
  };

  return (
    <div className="mss-theme-canvas pt-2.5 pb-5 sm:pt-5 sm:pb-12 text-[#3A0E1E]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 mb-3 sm:mb-6">
        <div className="mss-sapphire-showcase rounded-2xl p-3.5 sm:p-6 relative overflow-hidden">
          <MarathaMehraabCrest />
          <span className="text-xs sm:text-sm font-extrabold text-[#C2410C] tracking-wide block mt-2 mb-1">
            संघटना परिचय व घटनात्मक रचना
          </span>
          <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] leading-tight">
            आमच्याबद्दल — मराठा सेवा संघ महाराष्ट्र राज्य
          </h1>
        </div>
        <div className="mt-2.5 sm:mt-4">
          <MarathaSectionDivider />
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 space-y-3.5 sm:space-y-8">
        {/* भाग 1: स्थापना, इतिहास, नोंदणी व पंचसूत्री */}
        <section className="mss-glossy-card rounded-2xl p-3.5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-6 items-start">
            <div className="lg:col-span-7 space-y-2.5 sm:space-y-3.5">
              <div className="w-10 h-[3.5px] rounded-full bg-gradient-to-r from-[#DB2777] to-[#EA580C]" />
              <div className="inline-flex items-center gap-1.5 text-[#BE185D] text-xs sm:text-sm font-bold">
                <ShieldCheck className="w-4 h-4 text-[#BE185D] shrink-0" />
                <span>स्थापना: {ORG_DETAILS.foundingDate} · नोंदणी क्र. {ORG_DETAILS.registrationNo}</span>
              </div>

              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#3A0E1E] leading-tight">
                मराठा सेवा संघाची ऐतिहासिक निर्मिती व भूमिका
              </h2>

              <p className="text-[14.5px] sm:text-base text-[#522434] leading-snug sm:leading-relaxed">
                <strong className="text-[#3A0E1E]">दि. 1 सप्टेंबर 1990</strong> रोजी अकोला येथे संस्थापक अध्यक्ष शिवश्री पुरुषोत्तमजी खेडेकर यांच्या नेतृत्वाखाली समाजाच्या शैक्षणिक, आर्थिक, सांस्कृतिक व सामाजिक उन्नतीसाठी <strong className="text-[#3A0E1E]">कुणबी, मराठा, पाटील, देशमुख, राजपूत</strong> असे सर्व घटक एकत्रित करून <strong className="text-[#3A0E1E]">मराठा सेवा संघ</strong> या संघटनेची स्थापना झाली. (त्यापूर्वी 22 जुलै 1990 रोजी अकोला येथील सिव्हिल लाईन्स स्थित विकास बंगल्यावर राज्यभरातील सुमारे 300 निमंत्रित बंधू-भगिनींची ऐतिहासिक बैठक पार पडली होती.)
              </p>

              <p className="text-[14.5px] sm:text-base text-[#522434] leading-snug sm:leading-relaxed">
                संस्था नोंदणी अधिनियम (क्र. <strong className="text-[#3A0E1E]">महाराष्ट्र - 3038 - अकोला दि. 31/08/1990</strong>) व मुंबई सार्वजनिक विश्वस्त संस्था कायदा (क्र. <strong className="text-[#3A0E1E]">एफ-2238, अकोला दि. 20/11/1990</strong>) नुसार अकोला मुख्यालय ठेवून संघाची रीतसर नोंदणी करण्यात आली. मराठा समाजातील सर्वच घटकांची सर्वांगीण उन्नती साधताना बहुजन समाजातील सर्व समूहांचे सहकार्य घेणे व देणे, सामाजिक सलोखा निर्माण करून <strong className="text-[#3A0E1E]">बहुजन हिताय - बहुजन सुखाय</strong> साध्य करणे हे संघाचे मूलभूत धोरण आहे.
              </p>

              <p className="text-[14.5px] sm:text-base text-[#522434] leading-snug sm:leading-relaxed">
                30 सप्टेंबर 1993 च्या लातूर महाभूकंपात संस्थापक अध्यक्ष शिवश्री पुरुषोत्तमजी खेडेकर व समाज बांधवांनी प्रत्यक्ष जागेवर मदतकार्य केले. 26 जानेवारी 2001 रोजी गुजरातच्या भुज भूकंपग्रस्तांसाठी ₹81 लक्ष रुपये मदत निधी सुपूर्द केला. तसेच हरियाणामधील पानिपत युद्धात परागंदा झालेल्या आठ लाख मराठा बांधवांशी ऐतिहासिक सांस्कृतिक समन्वय घडवून आणला.
              </p>
            </div>

            <div className="lg:col-span-5 mss-glossy-amber text-[#3A0E1E] p-3.5 sm:p-7 rounded-2xl space-y-2.5 sm:space-y-4">
              <div className="w-10 h-[3.5px] rounded-full bg-gradient-to-r from-[#EA580C] to-[#FBBF24]" />
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-black text-[#3A0E1E] pb-1.5 sm:pb-2 border-b border-[#F4DFB4]">
                मराठा सेवा संघाची पंचसूत्री व पंचदान
              </h3>
              <ul className="space-y-2 sm:space-y-2.5 text-[14.5px] sm:text-base text-[#522434]">
                {MARATHA_SEVA_SANGH_PANCHASUTRI.map((item) => (
                  <li key={item.num} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#C2410C] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#3A0E1E]">{item.title}:</strong> {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#F4DFB4]">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#C2410C] block mb-2">
                  पंचसूत्री पूर्ततेसाठी पंचदान:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {MARATHA_SEVA_SANGH_PANCHADAN.map((dan) => (
                    <span
                      key={dan}
                      className="px-2.5 py-1 rounded-lg bg-white border border-[#F5CFC7] text-[#3A0E1E] text-xs sm:text-sm font-bold shadow-2xs"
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
        <section className="mss-glossy-blue text-[#3A0E1E] rounded-2xl p-3.5 sm:p-8 relative overflow-hidden">
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-6 items-center">
            <div className="md:col-span-4 text-center md:text-left space-y-2 sm:space-y-3">
              <div className="inline-block p-[2.5px] rounded-2xl mss-medallion-ring">
                <img
                  src={founderPhotoSrc}
                  alt={ORG_DETAILS.founderPresident.name}
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 sm:w-36 sm:h-36 object-cover object-top rounded-[13px] bg-white block"
                />
              </div>
              <div>
                <span className="text-[#BE185D] text-xs sm:text-sm font-bold tracking-wide block">
                  {ORG_DETAILS.founderPresident.role}
                </span>
                <h3 className="font-serifDevanagari text-lg sm:text-xl font-extrabold text-[#3A0E1E] mt-0.5">
                  {ORG_DETAILS.founderPresident.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#7D4C5D] font-medium mt-0.5">
                  {ORG_DETAILS.founderPresident.education}
                </p>
              </div>
            </div>

            <div className="md:col-span-8 space-y-2 sm:space-y-3">
              <div className="w-10 h-[3.5px] rounded-full bg-gradient-to-r from-[#DB2777] to-[#EA580C] mx-auto md:mx-0" />
              <span className="text-xs sm:text-sm tracking-wide font-bold text-[#C2410C] block">
                संस्थापक विचार व संदेश
              </span>
              <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#3A0E1E] leading-snug">
                "संघटित कुणबी-मराठा व बहुजन समाजासमोर कुठलाही प्रश्न उरत नाही — समता, स्वातंत्र्य व बंधुता हीच आपली ओळख."
              </h2>
              <p className="text-[14.5px] sm:text-base text-[#522434] leading-snug sm:leading-relaxed font-medium">
                {ORG_DETAILS.founderPresident.message}
              </p>
              <p className="text-[14.5px] sm:text-base text-[#6B1D3A] leading-snug sm:leading-relaxed">
                आज मराठा सेवा संघ ही केवळ एक संघटना राहिलेली नसून एक अस्मितेची लोकचळवळ बनली आहे. आपल्या 34 कक्षांपैकी आवडत्या कक्षात सक्रिय सहभाग घ्या, मराठा मार्ग व जिजाई प्रकाशनाचे साहित्य वाचा आणि देश-परदेशात सामाजिक परिवर्तनाचा संदेश पोहोचवा.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: 4-Level Organizational Structure & Publications */}
        <section className="mss-glossy-card p-3.5 sm:p-7 rounded-2xl">
          <div className="mb-3 sm:mb-5 pb-2 sm:pb-3 border-b border-[#F5CFC7]">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#BE185D]">
              संघटना रचना व साहित्य प्रसार
            </span>
            <h3 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#3A0E1E] mt-0.5">
              कार्यकारिणीची 4-स्तरीय रचना आणि अधिकृत प्रकाशने
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5">
            <div className="p-3 sm:p-5 rounded-xl mss-glossy-blue space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </span>
                <h4 className="font-serifDevanagari text-base sm:text-lg font-extrabold text-[#3A0E1E]">
                  विविध स्तरीय कार्यकारिणी रचना
                </h4>
              </div>
              <ol className="list-decimal list-inside space-y-1.5 text-[14px] sm:text-base text-[#522434]">
                <li><strong className="text-[#3A0E1E]">प्रमुख केंद्रीय कार्यकारिणी:</strong> राष्ट्रीय, राज्य व जागतिक पातळीवर</li>
                <li><strong className="text-[#3A0E1E]">विभागीय कार्यकारिणी:</strong> महसूल वा सोयीनुसार विभागीय पातळीवर</li>
                <li><strong className="text-[#3A0E1E]">जिल्हा कार्यकारिणी:</strong> महसूल जिल्हा वा सोयीनुरूप (सर्व 34 जिल्हे)</li>
                <li><strong className="text-[#3A0E1E]">स्थानिक कार्यकारिणी:</strong> महानगर, शहर, तालुका, वॉर्ड वा ग्राम पातळीवर</li>
              </ol>
              <p className="text-xs sm:text-sm text-[#7D4C5D] pt-1">
                कार्यकारिणीमध्ये अध्यक्ष, कार्याध्यक्ष, उपाध्यक्ष, सचिव, सहसचिव, कोषाध्यक्ष, सहकोषाध्यक्ष व सदस्य अशी लोकशाही निवड रचना असते.
              </p>
            </div>

            <div className="p-3 sm:p-5 rounded-xl mss-glossy-amber space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </span>
                <h4 className="font-serifDevanagari text-base sm:text-lg font-extrabold text-[#3A0E1E]">
                  मुखपत्र, प्रकाशने व समाजजागृती उपक्रम
                </h4>
              </div>
              <ul className="space-y-1.5 sm:space-y-2 text-[14px] sm:text-base text-[#522434]">
                {MARATHA_SEVA_SANGH_PUBLICATIONS.map((pub) => (
                  <li key={pub.name}>
                    <strong className="text-[#3A0E1E]">{pub.name}:</strong> {pub.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3.5: All 34 Official Cells (मराठा सेवा संघ प्रणित कक्ष व उपक्रम) */}
        <section className="mss-glossy-card p-3.5 sm:p-7 rounded-2xl">
          <div className="mb-3 sm:mb-5 pb-2 sm:pb-3 border-b border-[#F5CFC7] flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#BE185D]">
                शास्त्रशुद्ध नियोजन व कृती कक्ष
              </span>
              <h3 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#3A0E1E] mt-0.5">
                मराठा सेवा संघ प्रणित 34 कक्ष व उपक्रम
              </h3>
            </div>
            <span className="text-xs sm:text-sm font-bold mss-glossy-blue text-[#3A0E1E] px-3 py-1 rounded-lg">
              एकूण कक्ष: <strong className="font-mono text-[#BE185D]">{MARATHA_SEVA_SANGH_34_CELLS.length}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5">
            {MARATHA_SEVA_SANGH_34_CELLS.map((cell) => (
              <div
                key={cell.num}
                className="p-2.5 sm:p-3.5 rounded-xl mss-glossy-blue hover:border-[#DB2777] transition-colors flex items-start gap-2.5 sm:gap-3"
              >
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg mss-icon-blue font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {cell.num}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="font-serifDevanagari font-bold text-[14.5px] sm:text-base text-[#3A0E1E] leading-snug">
                    {cell.name}
                  </h4>
                  {cell.head && (
                    <p className="text-xs sm:text-sm text-[#7D4C5D] mt-0.5 truncate">{cell.head}</p>
                  )}
                  {cell.phone && (
                    <a
                      href={`tel:${cell.phone}`}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-mono font-bold text-[#BE185D] hover:text-[#3A0E1E] mt-1"
                    >
                      <Phone className="w-3.5 h-3.5" />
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
          <div className="mb-2.5 sm:mb-5 pb-2 sm:pb-3 border-b border-[#F5CFC7]">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#BE185D]">
              कार्यपद्धती
            </span>
            <h3 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#3A0E1E]">
              मराठा सेवा संघाची 4 मूलभूत तत्त्वे
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {CORE_PRINCIPLES.map((principle, index) => (
              <div
                key={index}
                className={`${index % 2 === 0 ? 'mss-glossy-blue' : 'mss-glossy-amber'} p-3.5 sm:p-5 rounded-2xl hover:-translate-y-0.5 transition-all`}
              >
                <div className={`w-9 h-[3.5px] rounded-full mb-2.5 ${index % 2 === 0 ? 'bg-gradient-to-r from-[#DB2777] to-[#EA580C]' : 'bg-gradient-to-r from-[#EA580C] to-[#FBBF24]'}`} />
                <span className="text-xs sm:text-sm font-mono font-bold text-[#BE185D] block mb-1">
                  तत्त्व #{index + 1}
                </span>
                <h4 className="font-serifDevanagari text-base sm:text-xl font-extrabold text-[#3A0E1E] mb-1 sm:mb-2">
                  {principle.title}
                </h4>
                <p className="text-[14px] sm:text-base text-[#522434] leading-snug sm:leading-relaxed">
                  {principle.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* भाग 2: संस्थेची 20 अधिकृत उद्दिष्टे, अभियाने व कृती आराखडा */}
        <div className="pt-3 sm:pt-6 border-t-2 border-[#DB2777]/25">
          <div className="mb-2.5 sm:mb-5">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#BE185D]">
              संस्थेची घटनात्मक उद्दिष्टे व कृती आराखडा
            </span>
            <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#3A0E1E] mt-0.5 sm:mt-1">
              मराठा सेवा संघाची 20 अधिकृत उद्दिष्टे व राज्यव्यापी अभियाने
            </h2>
            <p className="text-[14.5px] sm:text-base text-[#522434] mt-1 sm:mt-2 max-w-3xl leading-snug sm:leading-relaxed">
              नोंदणीकृत घटनेनुसार समाजाच्या सर्वांगीण शैक्षणिक, आर्थिक, सांस्कृतिक व सामाजिक विकासासाठी निश्चित केलेली 20 मूलभूत उद्दिष्टे आणि कार्यप्रणाली.
            </p>
          </div>
        </div>

        {/* All 20 Official Objectives */}
        <section className="mss-glossy-card p-3.5 sm:p-7 rounded-2xl">
          <div className="flex items-center justify-between mb-2.5 sm:mb-4 pb-2 border-b border-[#F5CFC7]">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                <Target className="w-4 h-4" />
              </span>
              <h3 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#3A0E1E]">
                संस्थेची 20 उद्दिष्टे (घटनेनुसार)
              </h3>
            </div>
            <span className="text-xs sm:text-sm text-[#7D4C5D] font-semibold">
              एकूण: <strong className="font-mono text-[#3A0E1E]">{MARATHA_SEVA_SANGH_20_OBJECTIVES.length}</strong> उद्दिष्टे
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
            {MARATHA_SEVA_SANGH_20_OBJECTIVES.map((objText, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 sm:gap-3 p-2.5 sm:p-3.5 rounded-xl mss-glossy-blue"
              >
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg mss-icon-blue font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-[14px] sm:text-base text-[#3A0E1E] leading-snug sm:leading-relaxed font-medium">{objText}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Major Campaigns & Initiatives */}
        <section>
          <div className="flex items-center justify-between mb-2.5 sm:mb-4 pb-2 border-b border-[#F5CFC7]">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                <Target className="w-4 h-4" />
              </span>
              <h3 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#3A0E1E]">
                प्रमुख अभियाने व ध्येय पाठपुरावा
              </h3>
            </div>
            <span className="text-xs sm:text-sm text-[#7D4C5D] font-semibold">
              एकूण: <strong className="font-mono text-[#3A0E1E]">{CORE_DEMANDS.length}</strong> प्रमुख अभियाने
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-5">
            {CORE_DEMANDS.map((demand, idx) => (
              <div
                key={idx}
                className="mss-glossy-card p-3.5 sm:p-6 rounded-2xl hover:border-[#DB2777] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-9 h-[3.5px] rounded-full bg-gradient-to-r from-[#DB2777] to-[#EA580C] mb-2.5" />
                  <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                    <span className="text-xs sm:text-sm font-mono font-bold text-[#BE185D] bg-[#FDF2F8] px-2.5 py-0.5 rounded-md border border-[#F5CFC7]">
                      अभियान #{idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#065F46] bg-[#E8F8F0] px-2.5 py-0.5 rounded border border-[#BFE8D2]">
                      <Clock className="w-3.5 h-3.5 text-[#10945D]" />
                      {demand.status}
                    </span>
                  </div>

                  <h4 className="font-serifDevanagari text-base sm:text-xl font-extrabold text-[#3A0E1E] leading-snug">
                    {demand.title}
                  </h4>

                  <p className="text-[14px] sm:text-base text-[#522434] mt-1 sm:mt-2 leading-snug sm:leading-relaxed">
                    {demand.desc}
                  </p>
                </div>

                <div className="mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 border-t border-[#F5CFC7] flex items-center justify-between text-xs sm:text-sm text-[#7D4C5D]">
                  <span>मराठा सेवा संघ महाराष्ट्र राज्य</span>
                  <span className="text-[#BE185D] font-bold">निरंतर कार्यरत</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Action Plan */}
        <section className="mss-glossy-card p-3.5 sm:p-7 rounded-2xl">
          <div className="mb-3 sm:mb-5 pb-2 sm:pb-3 border-b border-[#F5CFC7]">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#BE185D]">
              टप्प्याटप्प्याने वाटचाल
            </span>
            <h3 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#3A0E1E]">
              मराठा सेवा संघाचा कृती आराखडा
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-4">
            {ACTION_PLAN.map((plan, idx) => (
              <div
                key={idx}
                className={`${idx === 0 ? 'mss-glossy-blue' : idx === 1 ? 'mss-glossy-amber' : 'mss-glossy-emerald'} p-3.5 sm:p-5 rounded-2xl flex flex-col justify-between`}
              >
                <div>
                  <span className="text-xs sm:text-sm font-mono font-bold text-[#BE185D] block mb-1">
                    टप्पा #{plan.step}
                  </span>
                  <h4 className="font-serifDevanagari text-base sm:text-xl font-extrabold text-[#3A0E1E] mb-1 sm:mb-2">
                    {plan.phase}
                  </h4>
                  <p className="text-[14px] sm:text-base text-[#522434] leading-snug sm:leading-relaxed mb-2 sm:mb-3">
                    {plan.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#F5CFC7] flex flex-wrap gap-1.5">
                  {plan.badges.map((b, bIdx) => (
                    <span key={bIdx} className="text-xs sm:text-sm bg-white border border-[#F5CFC7] text-[#3A0E1E] px-2.5 py-0.5 rounded font-semibold">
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
          <div className="mb-3 sm:mb-5 pb-2 sm:pb-3 border-b border-[#F5CFC7] flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#BE185D]">
                सभासदांना लाभ व सहभाग
              </span>
              <h3 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#3A0E1E]">
                मराठा सेवा संघ सदस्यांना मिळणाऱ्या डिजिटल व सामाजिक सुविधा
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setCurrentTab('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mss-btn-royal-blue font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer"
            >
              सदस्यत्व नोंदणी करा →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
            {MEMBER_BENEFITS.map((benefit, idx) => {
              const cardTheme = idx % 3 === 0 ? 'mss-glossy-blue' : idx % 3 === 1 ? 'mss-glossy-amber' : 'mss-glossy-emerald';
              const iconTheme = idx % 3 === 0 ? 'mss-icon-blue' : idx % 3 === 1 ? 'mss-icon-amber' : 'mss-icon-emerald';
              const barColor =
                idx % 3 === 0
                  ? 'from-[#DB2777] to-[#EA580C]'
                  : idx % 3 === 1
                    ? 'from-[#EA580C] to-[#FBBF24]'
                    : 'from-[#10945D] to-[#34D399]';
              return (
                <div
                  key={idx}
                  className={`${cardTheme} p-3.5 sm:p-5 rounded-2xl hover:-translate-y-0.5 transition-all`}
                >
                  <div className={`w-10 h-[3.5px] rounded-full bg-gradient-to-r ${barColor} mb-2.5`} />
                  <div className={`w-10 h-10 rounded-xl ${iconTheme} flex items-center justify-center mb-2 sm:mb-3`}>
                    {getBenefitIcon(benefit.icon)}
                  </div>
                  <h4 className="font-serifDevanagari text-base sm:text-xl font-extrabold text-[#3A0E1E] mb-1 sm:mb-1.5">
                    {benefit.title}
                  </h4>
                  <p className="text-[14px] sm:text-base text-[#522434] leading-snug sm:leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
