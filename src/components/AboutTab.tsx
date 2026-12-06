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
  Download,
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
  MARATHA_SEVA_SANGH_31_CELLS,
  MARATHA_SEVA_SANGH_20_OBJECTIVES,
  MARATHA_SEVA_SANGH_PUBLICATIONS,
  MARATHA_SEVA_SANGH_PDF_URL,
} from '../data/mahasanghData';
import { useFounderPhoto } from '../utils/founderPhoto';

interface AboutTabProps {
  setCurrentTab: (tab: string) => void;
}

export const AboutTab: React.FC<AboutTabProps> = ({ setCurrentTab }) => {
  const { photoSrc: founderPhotoSrc } = useFounderPhoto();
  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scale':
        return <Scale className="w-5 h-5 text-[#156B65]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#156B65]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#156B65]" />;
      case 'Megaphone':
        return <Megaphone className="w-5 h-5 text-[#156B65]" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#156B65]" />;
      case 'Award':
        return <Award className="w-5 h-5 text-[#156B65]" />;
      default:
        return <Target className="w-5 h-5 text-[#156B65]" />;
    }
  };

  return (
    <div className="mss-theme-canvas pt-2 pb-8 text-[#0B2545]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mb-3">
        <div className="border-b border-teal-200/80 pb-2.5 flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#0B2545]">
            आमच्याबद्दल — मराठा सेवा संघ महाराष्ट्र राज्य
          </h1>
          <a
            href={MARATHA_SEVA_SANGH_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-white bg-[#0B2545] hover:bg-[#143966] border border-[#0B2545] px-3.5 py-1.5 rounded-lg shadow-xs transition-colors"
          >
            <Download className="w-4 h-4 text-[#FFE38E]" />
            <span>संपूर्ण माहिती PDF वाचा</span>
          </a>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        {/* भाग १: स्थापना, इतिहास, नोंदणी व पंचसूत्री */}
        <section className="bg-white/95 rounded-2xl border border-teal-200/70 p-5 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="inline-flex items-center gap-1.5 text-[#156B65] text-xs sm:text-sm font-bold">
                <ShieldCheck className="w-4 h-4 text-[#156B65] shrink-0" />
                <span>स्थापना: {ORG_DETAILS.foundingDate} · नोंदणी क्र. {ORG_DETAILS.registrationNo}</span>
              </div>

              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545] leading-tight">
                मराठा सेवा संघाची ऐतिहासिक निर्मिती व भूमिका
              </h2>

              <p className="text-base text-[#1E3A5F] leading-relaxed">
                <strong className="text-[#0B2545]">दि. 22 जुलै 1990</strong> रोजी अकोला शहरातील सार्वजनिक बांधकाम विभागाच्या सिव्हिल लाईन्स स्थित विकास बंगल्यावर राज्यभरातील सुमारे 300 निमंत्रित निवडक मराठा बंधू-भगिनी एकत्र आले. समाजाच्या शैक्षणिक, आर्थिक, सांस्कृतिक व सामाजिक आव्हानांवर सखोल चर्चा होऊन <strong className="text-[#0B2545]">कुणबी, मराठा, पाटील, देशमुख, राजपूत</strong> असे सर्व घटक एकत्रित करून <strong className="text-[#0B2545]">मराठा सेवा संघ</strong> या संघटनेची स्थापना झाली.
              </p>

              <p className="text-base text-[#1E3A5F] leading-relaxed">
                संस्था नोंदणी अधिनियम (क्र. <strong className="text-[#0B2545]">महाराष्ट्र - 3038 - अकोला दि. 31/08/1990</strong>) व मुंबई सार्वजनिक विश्वस्त संस्था कायदा (क्र. <strong className="text-[#0B2545]">एफ-2238, अकोला दि. 20/11/1990</strong>) नुसार अकोला मुख्यालय ठेवून संघाची रीतसर नोंदणी करण्यात आली. मराठा समाजातील सर्वच घटकांची सर्वांगीण उन्नती साधताना बहुजन समाजातील सर्व समूहांचे सहकार्य घेणे व देणे, सामाजिक सलोखा निर्माण करून <strong className="text-[#0B2545]">बहुजन हिताय - बहुजन सुखाय</strong> साध्य करणे हे संघाचे मूलभूत धोरण आहे.
              </p>

              <p className="text-base text-[#1E3A5F] leading-relaxed">
                30 सप्टेंबर 1993 च्या लातूर महाभूकंपात संस्थापक अध्यक्ष शिवश्री पुरुषोत्तमजी खेडेकर व समाज बांधवांनी प्रत्यक्ष जागेवर मदतकार्य केले. 26 जानेवारी 2001 रोजी गुजरातच्या भुज भूकंपग्रस्तांसाठी ₹81 लक्ष रुपये मदत निधी सुपूर्द केला. तसेच हरियाणामधील पानिपत युद्धात परागंदा झालेल्या आठ लाख मराठा बांधवांशी ऐतिहासिक सांस्कृतिक समन्वय घडवून आणला.
              </p>
            </div>

            <div className="lg:col-span-5 mss-theme-panel text-[#0B2545] p-5 sm:p-7 rounded-xl border border-teal-200/80 space-y-4 shadow-sm">
              <h3 className="font-serifDevanagari text-lg sm:text-xl font-black text-[#0B2545] pb-2 border-b border-teal-200/70">
                मराठा सेवा संघाची पंचसूत्री व पंचदान
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#1E3A5F]">
                {MARATHA_SEVA_SANGH_PANCHASUTRI.map((item) => (
                  <li key={item.num} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#156B65] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#0B2545]">{item.title}:</strong> {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-teal-200/70">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#156B65] block mb-2">
                  पंचसूत्री पूर्ततेसाठी पंचदान:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {MARATHA_SEVA_SANGH_PANCHADAN.map((dan) => (
                    <span
                      key={dan}
                      className="px-2.5 py-1 rounded-md bg-white/95 border border-amber-300/80 text-[#0B2545] text-xs sm:text-sm font-bold"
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
        <section className="mss-theme-hero text-[#0B2545] rounded-2xl p-5 sm:p-8 shadow-sm border border-teal-200/80">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 text-center md:text-left space-y-3">
              <div className="inline-block p-1 rounded-2xl border-4 border-white bg-white shadow-md">
                <img
                  src={founderPhotoSrc}
                  alt={ORG_DETAILS.founderPresident.name}
                  className="w-32 h-32 sm:w-36 sm:h-36 object-cover object-top rounded-xl"
                />
              </div>
              <div>
                <span className="text-[#156B65] text-xs sm:text-sm font-extrabold uppercase tracking-wider block">
                  {ORG_DETAILS.founderPresident.role}
                </span>
                <h3 className="font-serifDevanagari text-lg sm:text-xl font-black text-[#0B2545] mt-0.5">
                  {ORG_DETAILS.founderPresident.name}
                </h3>
                <p className="text-sm text-[#1E3A5F] font-medium mt-0.5">
                  {ORG_DETAILS.founderPresident.education}
                </p>
              </div>
            </div>

            <div className="md:col-span-8 space-y-3">
              <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#156B65]">
                संस्थापक विचार व संदेश
              </span>
              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-black text-[#0B2545] leading-snug">
                "संघटित कुणबी-मराठा व बहुजन समाजासमोर कुठलाही प्रश्न उरत नाही — समता, स्वातंत्र्य व बंधुता हीच आपली ओळख."
              </h2>
              <p className="text-base text-[#1E3A5F] leading-relaxed font-medium">
                {ORG_DETAILS.founderPresident.message}
              </p>
              <p className="text-base text-[#1E3A5F] leading-relaxed">
                आज मराठा सेवा संघ ही केवळ एक संघटना राहिलेली नसून एक अस्मितेची लोकचळवळ बनली आहे. आपल्या 31 कक्षांपैकी आवडत्या कक्षात सक्रिय सहभाग घ्या, मराठा मार्ग व जिजाई प्रकाशनाचे साहित्य वाचा आणि देश-परदेशात सामाजिक परिवर्तनाचा संदेश पोहोचवा.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: 4-Level Organizational Structure & Publications */}
        <section className="bg-white/95 p-5 sm:p-7 rounded-2xl border border-teal-200/70 shadow-xs">
          <div className="mb-5 pb-3 border-b border-teal-100">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#156B65]">
              संघटना रचना व साहित्य प्रसार
            </span>
            <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
              कार्यकारिणीची 4-स्तरीय रचना आणि अधिकृत प्रकाशने
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-4 sm:p-5 rounded-xl bg-[#F4FBF8] border border-teal-200/70 space-y-2.5">
              <h4 className="font-serifDevanagari text-lg font-bold text-[#0B2545] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#156B65]" />
                <span>विविध स्तरीय कार्यकारिणी रचना</span>
              </h4>
              <ol className="list-decimal list-inside space-y-1.5 text-sm sm:text-base text-[#1E3A5F]">
                <li><strong className="text-[#0B2545]">प्रमुख केंद्रीय कार्यकारिणी:</strong> राष्ट्रीय, राज्य व जागतिक पातळीवर</li>
                <li><strong className="text-[#0B2545]">विभागीय कार्यकारिणी:</strong> महसूल वा सोयीनुसार विभागीय पातळीवर</li>
                <li><strong className="text-[#0B2545]">जिल्हा कार्यकारिणी:</strong> महसूल जिल्हा वा सोयीनुरूप (सर्व 34 जिल्हे)</li>
                <li><strong className="text-[#0B2545]">स्थानिक कार्यकारिणी:</strong> महानगर, शहर, तालुका, वॉर्ड वा ग्राम पातळीवर</li>
              </ol>
              <p className="text-xs sm:text-sm text-[#36536E] pt-1">
                कार्यकारिणीमध्ये अध्यक्ष, कार्याध्यक्ष, उपाध्यक्ष, सचिव, सहसचिव, कोषाध्यक्ष, सहकोषाध्यक्ष व सदस्य अशी लोकशाही निवड रचना असते.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#FFFDF4] border border-amber-200/80 space-y-2.5">
              <h4 className="font-serifDevanagari text-lg font-bold text-[#0B2545] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#C45E08]" />
                <span>मुखपत्र, प्रकाशने व समाजजागृती उपक्रम</span>
              </h4>
              <ul className="space-y-2 text-sm sm:text-base text-[#1E3A5F]">
                {MARATHA_SEVA_SANGH_PUBLICATIONS.map((pub) => (
                  <li key={pub.name}>
                    <strong className="text-[#0B2545]">{pub.name}:</strong> {pub.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3.5: All 31 Specialized Cells (31 कक्ष) from PDF */}
        <section className="bg-white/95 p-5 sm:p-7 rounded-2xl border border-teal-200/70 shadow-xs">
          <div className="mb-5 pb-3 border-b border-teal-100 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#156B65]">
                शास्त्रशुद्ध नियोजन व कृती कक्ष
              </span>
              <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
                मराठा सेवा संघाचे 31 विशेष कक्ष व परिषद
              </h3>
            </div>
            <span className="text-xs sm:text-sm font-bold bg-[#F0FAF7] text-[#0B2545] border border-teal-200 px-3 py-1 rounded-lg">
              एकूण कक्ष: <strong className="font-mono text-[#156B65]">{MARATHA_SEVA_SANGH_31_CELLS.length}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {MARATHA_SEVA_SANGH_31_CELLS.map((cell) => (
              <div
                key={cell.num}
                className="p-3.5 rounded-xl bg-[#FCFDFB] hover:bg-[#FFFDF2] border border-teal-200/60 hover:border-amber-400 transition-colors flex items-start gap-3"
              >
                <span className="w-7 h-7 rounded-lg bg-[#0B2545] text-[#FFE38E] font-mono font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {cell.num}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="font-serifDevanagari font-bold text-sm sm:text-base text-[#0B2545] leading-snug">
                    {cell.name}
                  </h4>
                  {cell.head && (
                    <p className="text-xs text-[#36536E] mt-0.5 truncate">{cell.head}</p>
                  )}
                  {cell.phone && (
                    <a
                      href={`tel:${cell.phone}`}
                      className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#156B65] hover:text-[#0B2545] mt-1"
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
          <div className="mb-5 pb-3 border-b border-teal-200/80">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#156B65]">
              कार्यपद्धती
            </span>
            <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
              मराठा सेवा संघाची 4 मूलभूत तत्त्वे
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_PRINCIPLES.map((principle, index) => (
              <div
                key={index}
                className="bg-white/95 p-4 sm:p-5 rounded-xl border border-teal-200/70 shadow-xs hover:border-amber-400 transition-all"
              >
                <span className="text-xs sm:text-sm font-mono font-bold text-[#156B65] block mb-1">
                  तत्त्व #{index + 1}
                </span>
                <h4 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] mb-2">
                  {principle.title}
                </h4>
                <p className="text-base text-[#1E3A5F] leading-relaxed">
                  {principle.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* भाग २: संस्थेची 20 अधिकृत उद्दिष्टे, अभियाने व कृती आराखडा   */}
        {/* ========================================================= */}
        <div className="pt-6 border-t-2 border-teal-500/40">
          <div className="mb-6">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#156B65]">
              संस्थेची घटनात्मक उद्दिष्टे व कृती आराखडा
            </span>
            <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#0B2545] mt-1">
              मराठा सेवा संघाची 20 अधिकृत उद्दिष्टे व राज्यव्यापी अभियाने
            </h2>
            <p className="text-base text-[#1E3A5F] mt-2 max-w-3xl leading-relaxed">
              नोंदणीकृत घटनेनुसार समाजाच्या सर्वांगीण शैक्षणिक, आर्थिक, सांस्कृतिक व सामाजिक विकासासाठी निश्चित केलेली 20 मूलभूत उद्दिष्टे आणि कार्यप्रणाली.
            </p>
          </div>
        </div>

        {/* All 20 Official Objectives from PDF Pages 5-7 */}
        <section className="bg-white/95 p-5 sm:p-7 rounded-2xl border border-teal-200/70 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-teal-100">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#156B65]" />
              <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
                संस्थेची 20 उद्दिष्टे (घटनेनुसार)
              </h3>
            </div>
            <span className="text-xs sm:text-sm text-[#36536E] font-medium">
              एकूण: <strong className="font-mono text-[#0B2545]">{MARATHA_SEVA_SANGH_20_OBJECTIVES.length}</strong> उद्दिष्टे
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {MARATHA_SEVA_SANGH_20_OBJECTIVES.map((objText, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FCFDFB] border border-teal-200/60"
              >
                <span className="w-6 h-6 rounded-full bg-[#0B2545] text-[#FFE38E] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base text-[#1E3A5F] leading-relaxed">{objText}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Major Campaigns & Initiatives */}
        <section>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-teal-200/80">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#156B65]" />
              <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
                प्रमुख अभियाने व ध्येय पाठपुरावा
              </h3>
            </div>
            <span className="text-xs sm:text-sm text-[#36536E] font-medium">
              एकूण: <strong className="font-mono text-[#0B2545]">{CORE_DEMANDS.length}</strong> प्रमुख अभियाने
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CORE_DEMANDS.map((demand, idx) => (
              <div
                key={idx}
                className="bg-white/95 p-5 sm:p-6 rounded-2xl border border-teal-200/70 shadow-sm hover:shadow-md hover:border-amber-400 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs sm:text-sm font-mono font-bold text-[#156B65] bg-teal-50 px-2.5 py-0.5 rounded-md border border-teal-200">
                      अभियान #{idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#C45E08] bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      <Clock className="w-3.5 h-3.5 text-[#D46A0A]" />
                      {demand.status}
                    </span>
                  </div>

                  <h4 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] leading-snug">
                    {demand.title}
                  </h4>

                  <p className="text-base text-[#1E3A5F] mt-2 leading-relaxed">
                    {demand.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-teal-100 flex items-center justify-between text-xs sm:text-sm text-[#36536E]">
                  <span>मराठा सेवा संघ महाराष्ट्र राज्य</span>
                  <span className="text-[#156B65] font-semibold">निरंतर कार्यरत</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Action Plan (वार्षिक कृती आराखडा) */}
        <section className="bg-white/95 p-5 sm:p-7 rounded-2xl border border-teal-200/70 shadow-xs">
          <div className="mb-5 pb-3 border-b border-teal-100">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#156B65]">
              टप्प्याटप्प्याने वाटचाल
            </span>
            <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
              मराठा सेवा संघाचा कृती आराखडा
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ACTION_PLAN.map((plan, idx) => (
              <div key={idx} className="bg-[#FCFDFB] p-4 rounded-xl border border-teal-200/70 flex flex-col justify-between">
                <div>
                  <span className="text-xs sm:text-sm font-mono font-bold text-[#156B65] block mb-1">
                    टप्पा #{plan.step}
                  </span>
                  <h4 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] mb-2">
                    {plan.phase}
                  </h4>
                  <p className="text-base text-[#1E3A5F] leading-relaxed mb-3">
                    {plan.desc}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-teal-100 flex flex-wrap gap-1.5">
                  {plan.badges.map((b, bIdx) => (
                    <span key={bIdx} className="text-xs sm:text-sm bg-white border border-amber-200 text-[#0B2545] px-2 py-0.5 rounded font-medium">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: Member Benefits (सदस्यत्वाचे फायदे व सहभाग) */}
        <section>
          <div className="mb-5 pb-3 border-b border-teal-200/80 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#156B65]">
                सभासदांना लाभ व सहभाग
              </span>
              <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
                मराठा सेवा संघ सदस्यांना मिळणाऱ्या डिजिटल व सामाजिक सुविधा
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setCurrentTab('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#0B2545] hover:bg-[#143966] text-white font-black text-xs sm:text-sm px-4 py-2 rounded-lg shadow-xs cursor-pointer transition-colors"
            >
              सदस्यत्व नोंदणी करा →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MEMBER_BENEFITS.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-white/95 p-4 sm:p-5 rounded-xl border border-teal-200/70 shadow-xs hover:border-amber-400 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center mb-2.5">
                  {getBenefitIcon(benefit.icon)}
                </div>
                <h4 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] mb-1.5">
                  {benefit.title}
                </h4>
                <p className="text-base text-[#1E3A5F] leading-relaxed">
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
