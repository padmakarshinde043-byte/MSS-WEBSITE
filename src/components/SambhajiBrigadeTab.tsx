import React, { useState } from 'react';
import {
  ShieldCheck,
  BookOpen,
  Compass,
  Briefcase,
  Calendar,
  Network,
  HelpCircle,
  ChevronDown,
  UserPlus,
  Users,
} from 'lucide-react';
import { resolvePublicUrl } from '../utils/publicUrl';
import { MarathaMehraabCrest, MarathaFortBackdrop } from './MarathaHeritageMotifs';

interface SambhajiBrigadeTabProps {
  setCurrentTab: (tab: string) => void;
}

const SECTION_LINKS = [
  { id: 'sb-history', label: '1. स्थापना व पार्श्वभूमी' },
  { id: 'sb-ideology', label: '2. वैचारिक भूमिका' },
  { id: 'sb-initiatives', label: '3. प्रमुख कार्ये' },
  { id: 'sb-milestones', label: '4. आंदोलने व टप्पे' },
  { id: 'sb-structure', label: '5. संघटनात्मक रचना' },
  { id: 'sb-faq', label: '6. प्रश्नोत्तरे' },
] as const;

const HISTORY_POINTS = [
  {
    title: 'मातृसंस्था',
    text: "1 सप्टेंबर 1990 रोजी अकोला येथे ॲड. पुरुषोत्तम खेडेकर यांनी 'मराठा सेवा संघा'ची स्थापना केली. मराठा-कुणबी समाजातील नोकरदार आणि सुशिक्षित वर्गाला एकत्र आणून समाजप्रबोधन करणे हा यामागचा मुख्य उद्देश होता.",
  },
  {
    title: 'ब्रिगेडचा उदय',
    text: "मराठा सेवा संघाचे कार्य तळागाळातील तरुणांपर्यंत पोहोचवण्यासाठी 1990 च्या दशकाच्या उत्तरार्धात (सुमारे 1997-1999 दरम्यान) तरुणांची आक्रमक आणि क्रियाशील शाखा म्हणून 'संभाजी ब्रिगेड' स्थापन करण्यात आली.",
  },
  {
    title: 'नामकरण',
    text: 'छत्रपती संभाजी महाराज हे केवळ पराक्रमी योद्धाच नव्हते, तर ते एक उत्तम साहित्यिक, धुरंधर राजकारणी आणि धर्मपंडित होते. त्यांचा हा खरा इतिहास समाजासमोर मांडण्यासाठी संघटनेला त्यांचे नाव देण्यात आले.',
  },
] as const;

const IDEOLOGY_POINTS = [
  {
    num: '01.',
    title: 'वैचारिक प्रबोधन',
    text: 'समाजातील अंधश्रद्धा, कर्मकांड आणि विषमता नष्ट करून वैज्ञानिक दृष्टिकोन रुजवणे.',
  },
  {
    num: '02.',
    title: 'इतिहासाचे पुनर्लेखन',
    text: 'बहुजन महापुरुषांचा इतिहास कोणत्याही पूर्वग्रहाशिवाय, पुराव्यांच्या आधारे समाजासमोर मांडणे.',
  },
  {
    num: '03.',
    title: 'सामाजिक एकोपा',
    text: 'मराठा, कुणबी आणि इतर बहुजन (OBC, SC, ST, अल्पसंख्याक) घटकांमध्ये सामाजिक व सांस्कृतिक ऐक्य निर्माण करणे.',
  },
  {
    num: '04.',
    title: 'शैक्षणिक व आर्थिक प्रगती',
    text: 'ग्रामीण भागातील तरुणांना स्पर्धा परीक्षा, उद्योग-व्यवसाय आणि आधुनिक शिक्षणासाठी प्रेरित करणे.',
  },
  {
    num: '05.',
    title: 'शिवधर्म संकल्पना',
    text: "1998 मध्ये मांडण्यात आलेल्या समतावादी आणि मानवतावादी 'शिवधर्म' विचारांचा प्रसार करणे.",
  },
] as const;

const KEY_INITIATIVES = [
  {
    area: 'सामाजिक सुधारणा',
    contribution:
      'विनाहुंडा विवाह, नोंदणी पद्धतीने (रजिस्टर) विवाह आणि अनावश्यक धार्मिक खर्चाला फाटा देऊन साधेपणाने सण साजरे करण्यास प्रोत्साहन.',
  },
  {
    area: 'शैक्षणिक व करिअर',
    contribution:
      'ग्रामीण विद्यार्थ्यांसाठी MPSC/UPSC मार्गदर्शन शिबिरे, वाचनालये आणि करिअर समुपदेशन केंद्रांची उभारणी.',
  },
  {
    area: 'इतिहास व संस्कृती',
    contribution:
      'गड-किल्ल्यांचे संवर्धन, जिजाऊ जन्मोत्सव (सिंदखेडराजा) आणि शिवराज्याभिषेक सोहळ्यांचे भव्य आयोजन.',
  },
  {
    area: 'शेतकरी व कष्टकरी',
    contribution:
      'शेतमालाला हमीभाव, कर्जमुक्ती आणि नैसर्गिक आपत्तीच्या काळात शेतकऱ्यांना थेट मदत व प्रशासकीय पाठपुरावा.',
  },
] as const;

const MILESTONES = [
  {
    year: '2004',
    title: 'भांडारकर संस्था प्रकरण',
    detail:
      'जेम्स लेन यांच्या वादग्रस्त पुस्तकातील लिखाणाच्या निषेधार्थ पुण्यातील भांडारकर प्राच्यविद्या संशोधन संस्थेवर झालेले आंदोलन, ज्यामुळे ही संघटना राज्यभर चर्चेत आली.',
  },
  {
    year: '2010',
    title: 'लाल महाल आंदोलन',
    detail:
      'पुण्यातील लाल महालातून दादोजी कोंडदेव यांचा पुतळा हटवण्याच्या आंदोलनात सक्रिय सहभाग.',
  },
  {
    year: '2012',
    title: 'रायगड आंदोलन',
    detail:
      'छत्रपती शिवाजी महाराजांच्या समाधीजवळील वाघ्या कुत्र्याच्या वादग्रस्त शिल्पाविरोधात आंदोलन.',
  },
  {
    year: '2016',
    title: 'राजकीय पक्ष म्हणून नोंदणी',
    detail:
      '30 नोव्हेंबर 2016 रोजी मुंबईतील रंगशारदा सभागृहात संभाजी ब्रिगेडचे राजकीय पक्षात रूपांतर करण्याची अधिकृत घोषणा करण्यात आली.',
  },
  {
    year: 'संघटनेतील विभाजन',
    title: 'राजकीय आणि सामाजिक चळवळीचे दोन प्रवाह',
    detail:
      'राजकीय पक्षात रूपांतर करण्याच्या निर्णयानंतर संघटनेत दोन गट निर्माण झाले. एका गटाने राजकीय निवडणूक लढवण्याचा मार्ग स्वीकारला, तर प्रवीण गायकवाड यांच्या नेतृत्वाखालील गटाने सामाजिक आणि वैचारिक चळवळ म्हणून स्वतंत्रपणे कार्य सुरू ठेवले.',
  },
] as const;

const STRUCTURE_LEVELS = [
  {
    num: '01.',
    title: 'राज्य कार्यकारिणी',
    detail: 'प्रदेशाध्यक्ष, कार्याध्यक्ष, सरचिटणीस आणि राज्य प्रवक्ते.',
  },
  {
    num: '02.',
    title: 'विभागीय व जिल्हा स्तर',
    detail: 'प्रत्येक जिल्ह्यासाठी स्वतंत्र जिल्हाध्यक्ष आणि जिल्हा कार्यकारिणी.',
  },
  {
    num: '03.',
    title: 'तालुका व ग्राम शाखा',
    detail: 'तळागाळातील प्रश्न सोडवण्यासाठी तालुकाध्यक्ष आणि गावपातळीवर शाखा प्रमुख.',
  },
  {
    num: '04.',
    title: 'संलग्न आघाड्या',
    detail: 'विद्यार्थी आघाडी, शेतकरी आघाडी, कामगार आघाडी आणि सोशल मीडिया सेल.',
  },
] as const;

const FAQS = [
  {
    q: 'प्र. 1: संभाजी ब्रिगेड ही केवळ एकाच जातीची संघटना आहे का?',
    a: 'नाही. संभाजी ब्रिगेडची सुरुवात मराठा-कुणबी युवकांच्या संघटनातून झाली असली, तरी तिची विचारधारा सर्व बहुजन समाज (OBC, SC, ST आणि अल्पसंख्याक) यांना सोबत घेऊन जाणारी आहे.',
  },
  {
    q: 'प्र. 2: संभाजी ब्रिगेड आणि मराठा सेवा संघ यांचा संबंध काय?',
    a: 'मराठा सेवा संघ ही मूळ मातृसंस्था आहे, तर संभाजी ब्रिगेड ही तिची युवक आघाडी म्हणून स्थापन झाली होती. सध्या या दोन्ही संघटना स्वतंत्रपणे आणि आपापल्या कार्यक्षेत्रात सक्रिय आहेत.',
  },
  {
    q: 'प्र. 3: संभाजी ब्रिगेडचा सदस्य कसे होता येते?',
    a: 'संविधानाची मूल्ये आणि छत्रपती शिवाजी महाराज, संभाजी महाराज, फुले-शाहू-आंबेडकर यांचे विचार मानणारी कोणतीही व्यक्ती अधिकृत सदस्यत्व नोंदणीद्वारे ब्रिगेडमध्ये सहभागी होऊ शकते.',
  },
] as const;

export const SambhajiBrigadeTab: React.FC<SambhajiBrigadeTabProps> = ({ setCurrentTab }) => {
  const [activeSection, setActiveSection] = useState<string>('sb-history');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const navigate = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mss-theme-canvas min-h-[75vh] py-2.5 sm:py-9 px-2 sm:px-6 text-[#3A0E1E]">
      <div className="max-w-5xl mx-auto space-y-3 sm:space-y-7">
        {/* Hero Section */}
        <header className="mss-sapphire-showcase rounded-2xl overflow-hidden relative">
          <MarathaMehraabCrest />
          <MarathaFortBackdrop />
          <div className="relative z-10 p-3.5 sm:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3.5 sm:gap-8 lg:gap-10">
              <figure className="shrink-0 flex flex-col items-center">
                <div className="p-1.5 sm:p-2 rounded-full mss-medallion-ring">
                  <img
                    src={resolvePublicUrl('/assets/aistudio/_______1b91237d.jpg')}
                    alt="संभाजी ब्रिगेड अधिकृत मानचिन्ह"
                    title="संभाजी ब्रिगेड मानचिन्ह"
                    width="240"
                    height="240"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="w-32 h-32 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full object-contain bg-white block"
                  />
                </div>
                <figcaption className="sr-only">संभाजी ब्रिगेड अधिकृत मानचिन्ह</figcaption>
              </figure>

              <div className="flex-1 text-center md:text-left space-y-2 sm:space-y-4">
                <div className="inline-flex items-center gap-2 text-[#C2410C] text-xs sm:text-sm font-extrabold">
                  <ShieldCheck className="w-4 h-4 text-[#EA580C] shrink-0" />
                  <span>मराठा सेवा संघाची युवक चळवळ · सामाजिक, वैचारिक व लोकशाही व्यासपीठ</span>
                </div>

                <h1 className="font-serifDevanagari text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-[#3A0E1E] leading-tight tracking-tight">
                  संभाजी ब्रिगेड: संपूर्ण परिचय, इतिहास आणि कार्यप्रणाली
                </h1>

                <p className="text-[14.5px] sm:text-lg text-[#522434] leading-relaxed max-w-3xl">
                  संभाजी ब्रिगेड ही महाराष्ट्रातील एक प्रमुख सामाजिक, वैचारिक आणि राजकीय चळवळ आहे. छत्रपती संभाजी महाराज यांच्या प्रखर शौर्य आणि वैचारिक वारशापासून प्रेरणा घेऊन स्थापन झालेली ही संघटना बहुजन समाजाचे प्रबोधन, सामाजिक न्याय आणि लोकशाही मूल्यांच्या रक्षणासाठी कार्य करते.
                </p>

                <div className="pt-0.5 flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#6B1D3A] font-semibold">
                  <span>मातृसंस्था: मराठा सेवा संघ (1 सप्टेंबर 1990)</span>
                  <span aria-hidden="true">·</span>
                  <span>प्रेरणास्थान: छत्रपती संभाजी महाराज</span>
                  <span aria-hidden="true">·</span>
                  <span>विचारधारा: शिव-फुले-शाहू-आंबेडकर</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Chapter Jump Bar */}
          <nav
            aria-label="संभाजी ब्रिगेड विभाग नेव्हिगेशन"
            className="relative z-10 bg-white/80 border-t border-[#F5CFC7] px-2.5 sm:px-8 py-2 sm:py-3"
          >
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {SECTION_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-b from-[#FEF3C7] via-[#FED7AA] to-[#FB923C] text-[#3A0E1E] border border-[#EA580C] shadow-xs'
                        : 'text-[#6B1D3A] hover:text-[#3A0E1E] hover:bg-white border border-[#F5CFC7]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </nav>
        </header>

        {/* 1. स्थापना आणि पार्श्वभूमी */}
        <section
          id="sb-history"
          className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
        >
          <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1">
            <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 01 · इतिहास</p>
            <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span>1. स्थापना आणि पार्श्वभूमी</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-5">
            {HISTORY_POINTS.map((item, idx) => (
              <div
                key={item.title}
                className={`${idx % 2 === 0 ? 'mss-glossy-blue' : 'mss-glossy-amber'} rounded-xl p-3.5 sm:p-5 space-y-1.5 sm:space-y-2.5`}
              >
                <div
                  className={`w-9 h-[3.5px] rounded-full ${
                    idx % 2 === 0 ? 'bg-gradient-to-r from-[#DB2777] to-[#EA580C]' : 'bg-gradient-to-r from-[#EA580C] to-[#FBBF24]'
                  }`}
                />
                <span className="block font-mono tabular-nums text-xs sm:text-sm font-bold text-[#BE185D]">
                  0{idx + 1}.
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#3A0E1E]">
                  {item.title}
                </h3>
                <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. वैचारिक भूमिका आणि ध्येयधोरणे */}
        <section
          id="sb-ideology"
          className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
        >
          <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1.5">
            <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 02 · विचारधारा</p>
            <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span>2. वैचारिक भूमिका आणि ध्येयधोरणे</span>
            </h2>
            <p className="text-[14.5px] sm:text-base text-[#7D4C5D] leading-relaxed max-w-3xl">
              संभाजी ब्रिगेडची विचारधारा <strong className="text-[#3A0E1E]">शिव-फुले-शाहू-आंबेडकर</strong> यांच्या समतावादी आणि परिवर्तनवादी तत्त्वांवर आधारित आहे:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-4">
            {IDEOLOGY_POINTS.map((item, idx) => (
              <div
                key={item.num}
                className={`${idx % 2 === 0 ? 'mss-glossy-blue' : 'mss-glossy-amber'} rounded-xl p-3.5 sm:p-5 space-y-1.5 sm:space-y-2`}
              >
                <div
                  className={`w-9 h-[3.5px] rounded-full ${
                    idx % 2 === 0 ? 'bg-gradient-to-r from-[#DB2777] to-[#EA580C]' : 'bg-gradient-to-r from-[#EA580C] to-[#FBBF24]'
                  }`}
                />
                <h3 className="text-base sm:text-lg font-extrabold text-[#3A0E1E] flex items-baseline gap-2">
                  <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#BE185D]">
                    {item.num}
                  </span>
                  <span>{item.title}</span>
                </h3>
                <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. प्रमुख कार्ये आणि सामाजिक उपक्रम */}
        <section
          id="sb-initiatives"
          className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
        >
          <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1">
            <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 03 · कार्य विभाग</p>
            <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-emerald flex items-center justify-center shrink-0">
                <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span>3. प्रमुख कार्ये आणि सामाजिक उपक्रम</span>
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#F5CFC7]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FFF7F2] border-b border-[#F5CFC7]">
                  <th className="py-2.5 px-3 sm:py-3.5 sm:px-5 text-xs sm:text-sm font-extrabold text-[#6B1D3A] w-32 sm:w-56">
                    क्षेत्र
                  </th>
                  <th className="py-2.5 px-3 sm:py-3.5 sm:px-5 text-xs sm:text-sm font-extrabold text-[#3A0E1E]">
                    प्रमुख उपक्रम आणि योगदान
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5CFC7] bg-white">
                {KEY_INITIATIVES.map((row, idx) => (
                  <tr
                    key={row.area}
                    className={`${idx % 2 === 1 ? 'bg-[#FFFBF9]' : 'bg-white'} hover:bg-[#FFF7F2]/70 transition-colors`}
                  >
                    <td className="py-2.5 px-3 sm:py-4 sm:px-5 text-[14.5px] sm:text-base font-extrabold text-[#3A0E1E] align-top">
                      {row.area}
                    </td>
                    <td className="py-2.5 px-3 sm:py-4 sm:px-5 text-[14.5px] sm:text-base text-[#522434] leading-relaxed align-top">
                      {row.contribution}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. प्रमुख आंदोलने आणि ऐतिहासिक टप्पे */}
        <section
          id="sb-milestones"
          className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
        >
          <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1">
            <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 04 · ठळक घडामोडी</p>
            <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span>4. प्रमुख आंदोलने आणि ऐतिहासिक टप्पे</span>
            </h2>
          </div>

          <ol className="divide-y divide-[#F5CFC7]">
            {MILESTONES.map((item, idx) => (
              <li
                key={item.title}
                className="py-2.5 sm:py-4 first:pt-1 last:pb-1 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-1 md:gap-6 items-baseline"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#7D4C5D]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm sm:text-base font-extrabold text-[#BE185D] tabular-nums">
                    {item.year}
                  </span>
                </div>
                <div className="space-y-0.5 sm:space-y-1">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#3A0E1E]">{item.title}</h3>
                  <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. संघटनात्मक रचना */}
        <section
          id="sb-structure"
          className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
        >
          <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1.5">
            <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 05 · कार्यकारिणी विभाग</p>
            <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                <Network className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span>5. संघटनात्मक रचना</span>
            </h2>
            <p className="text-[14.5px] sm:text-base text-[#7D4C5D]">
              संभाजी ब्रिगेडचे कार्य लोकशाही पद्धतीने आणि विकेंद्रित स्वरूपात चालते:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
            {STRUCTURE_LEVELS.map((level, idx) => (
              <div
                key={level.num}
                className={`${idx % 2 === 0 ? 'mss-glossy-blue' : 'mss-glossy-amber'} rounded-xl p-3.5 sm:p-5 space-y-1.5`}
              >
                <div
                  className={`w-9 h-[3.5px] rounded-full ${
                    idx % 2 === 0 ? 'bg-gradient-to-r from-[#DB2777] to-[#EA580C]' : 'bg-gradient-to-r from-[#EA580C] to-[#FBBF24]'
                  }`}
                />
                <h3 className="text-base sm:text-lg font-extrabold text-[#3A0E1E] flex items-baseline gap-2">
                  <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#BE185D]">
                    {level.num}
                  </span>
                  <span>{level.title}</span>
                </h3>
                <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                  {level.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. वारंवार विचारले जाणारे प्रश्न (FAQs) */}
        <section
          id="sb-faq"
          className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
        >
          <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1">
            <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 06 · प्रश्नोत्तरे</p>
            <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span>6. वारंवार विचारले जाणारे प्रश्न (FAQs)</span>
            </h2>
          </div>

          <div className="divide-y divide-[#F5CFC7] border border-[#F5CFC7] rounded-xl overflow-hidden">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.q} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-3 sm:px-5 sm:py-4 text-left hover:bg-[#FFF7F2] transition-colors cursor-pointer"
                  >
                    <span className="text-[14.5px] sm:text-base font-extrabold text-[#3A0E1E]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#BE185D] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-3.5 pb-3.5 sm:px-5 sm:pb-4 pt-1 text-[14.5px] sm:text-base text-[#522434] leading-relaxed bg-[#FFFBF9] border-t border-[#F5CFC7]">
                      <strong className="text-[#3A0E1E]">उत्तर:</strong> {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Footer */}
          <div className="pt-2.5 sm:pt-4 border-t border-[#F5CFC7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
            <p className="text-[14.5px] sm:text-base text-[#7D4C5D] font-medium">
              मराठा सेवा संघ व संलग्न चळवळींमध्ये सहभागी होण्यासाठी अधिकृत नोंदणी करा.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('women_leadership')}
                className="inline-flex items-center gap-2 rounded-xl mss-glossy-blue hover:border-[#DB2777] text-[#3A0E1E] font-bold text-sm px-4 py-2 sm:py-2.5 transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4 text-[#BE185D]" />
                <span>जिजाऊ ब्रिगेड पहा</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('membership')}
                className="inline-flex items-center gap-2 rounded-xl mss-btn-royal-blue font-bold text-sm px-4 py-2 sm:py-2.5 cursor-pointer"
              >
                <UserPlus className="w-4 h-4 text-white" />
                <span>ऑनलाईन सदस्यत्व नोंदणी</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SambhajiBrigadeTab;
