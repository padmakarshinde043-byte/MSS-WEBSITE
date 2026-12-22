import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  BookOpen,
  Compass,
  Briefcase,
  Sparkles,
  Network,
  HelpCircle,
  ChevronDown,
  Users,
  UserPlus,
  Image as ImageIcon,
} from 'lucide-react';
import { Leader, DEFAULT_AUTHORITATIVE_LEADERS } from '../data/mahasanghData';
import { fetchDynamicLeaders } from '../services/rkFirebaseService';
import { useFounderPhoto, DEFAULT_FOUNDER_PHOTO } from '../utils/founderPhoto';
import { resolvePublicUrl } from '../utils/publicUrl';
import { MarathaMehraabCrest, MarathaFortBackdrop } from './MarathaHeritageMotifs';

interface JijauBrigadeTabProps {
  setCurrentTab: (tab: string) => void;
}

const DYNAMIC_LEADERSHIP_STORAGE_KEY = 'mss_dynamic_leadership_v2';

const SECTION_LINKS = [
  { id: 'jb-history', label: '1. स्थापना व पार्श्वभूमी' },
  { id: 'jb-ideology', label: '2. वैचारिक भूमिका' },
  { id: 'jb-initiatives', label: '3. प्रमुख कार्ये' },
  { id: 'jb-milestones', label: '4. ठळक उपक्रम' },
  { id: 'jb-structure', label: '5. संघटनात्मक रचना' },
  { id: 'jb-faq', label: '6. प्रश्नोत्तरे' },
  { id: 'jb-committee', label: 'राज्य कार्यकारिणी' },
] as const;

const HISTORY_POINTS = [
  {
    title: 'मातृसंस्था',
    text: "1 सप्टेंबर 1990 रोजी अकोला येथे ॲड. पुरुषोत्तम खेडेकर यांनी 'मराठा सेवा संघा'ची स्थापना केली. समाजातील सर्व घटकांच्या विकासात महिलांचा सक्रिय सहभाग असावा, या विचारातून महिला आघाडीची संकल्पना पुढे आली.",
  },
  {
    title: 'ब्रिगेडची स्थापना',
    text: "1990 च्या दशकाच्या उत्तरार्धात (1998 च्या सुमारास) मराठा सेवा संघाचा स्वतंत्र महिला कक्ष म्हणून 'जिजाऊ ब्रिगेड'ची स्थापना करण्यात आली.",
  },
  {
    title: 'प्रेरणास्थान',
    text: 'राष्ट्रमाता जिजाऊ यांनी प्रतिकूल परिस्थितीत स्वराज्याची मुहूर्तमेढ रोवली आणि छत्रपती शिवाजी महाराजांसारखे लोककल्याणकारी नेतृत्व घडवले. त्यांचा हाच स्वाभिमानी आणि कर्तृत्ववान वारसा आधुनिक काळातील महिलांमध्ये रुजवणे, हा या स्थापनेमागील मुख्य हेतू आहे.',
  },
  {
    title: 'विस्तार',
    text: 'महाराष्ट्रातील प्रत्येक जिल्ह्यासह, तालुका आणि ग्रामपातळीवर जिजाऊ ब्रिगेडच्या शाखा कार्यरत असून, भारताबाहेरील मराठी महिलांना जोडण्यासाठी आंतरराष्ट्रीय कार्यकारिणीही स्थापन करण्यात आली आहे.',
  },
] as const;

const IDEOLOGY_POINTS = [
  {
    num: '01.',
    title: 'अंधश्रद्धा व कर्मकांड निर्मूलन',
    text: 'स्त्रियांना मानसिक गुलामगिरीत अडकवणाऱ्या अनिष्ट रूढी, परंपरा, उपवास-तापास आणि कालबाह्य कर्मकांडातून मुक्त करून वैज्ञानिक दृष्टिकोन रुजवणे.',
  },
  {
    num: '02.',
    title: 'स्त्री-पुरुष समानता',
    text: 'कुटुंबात आणि समाजात स्त्रियांना निर्णयाचे स्वातंत्र्य आणि सन्मानाचे स्थान मिळवून देणे.',
  },
  {
    num: '03.',
    title: 'आर्थिक स्वावलंबन',
    text: 'महिलांना केवळ घरगुती कामापुरते मर्यादित न ठेवता उद्योग, व्यवसाय, शेतीपूरक कामे आणि आधुनिक कौशल्यांचे प्रशिक्षण देऊन आर्थिकदृष्ट्या सक्षम करणे.',
  },
  {
    num: '04.',
    title: 'संस्कार आणि राष्ट्रनिर्मिती',
    text: 'मुलांवर अंधश्रद्धेऐवजी विज्ञाननिष्ठ, समतावादी आणि राष्ट्रप्रेमाचे संस्कार घडवण्यासाठी मातांना वैचारिकदृष्ट्या सक्षम करणे.',
  },
] as const;

const KEY_INITIATIVES = [
  {
    area: 'वैचारिक प्रबोधन',
    contribution:
      'राज्यभर महिला मेळावे, जिजाऊ वंदना, व्याख्यानमाला आणि वाचन संस्कृती चळवळ राबवून महिलांमध्ये आत्मविश्वास निर्माण करणे.',
  },
  {
    area: 'सामाजिक सुधारणा',
    contribution:
      'हुंडाबळी विरोध, स्त्रीभ्रूणहत्या रोखण्यासाठी जनजागृती, विनाहुंडा व नोंदणी पद्धतीने विवाह आणि साधेपणाने सण साजरे करण्यास प्रोत्साहन.',
  },
  {
    area: 'उद्योग व कौशल्य विकास',
    contribution:
      'महिला बचत गटांना मार्गदर्शन, गृहउद्योग प्रशिक्षण, महिला उद्योजिका मेळावे आणि बाजारपेठ उपलब्ध करून देण्यासाठी प्रयत्न.',
  },
  {
    area: 'शिक्षण व करिअर',
    contribution:
      'ग्रामीण भागातील मुलींसाठी उच्च शिक्षण, स्पर्धा परीक्षा (MPSC/UPSC) मार्गदर्शन आणि स्वसंरक्षण (कराटे, लाठीकाठी) शिबिरे.',
  },
  {
    area: 'आरोग्य व समुपदेशन',
    contribution:
      'महिलांसाठी मोफत आरोग्य तपासणी शिबिरे, कौटुंबिक हिंसाचारग्रस्तांसाठी कायदेशीर व मानसिक समुपदेशन केंद्र.',
  },
] as const;

const CULTURAL_MILESTONES = [
  {
    title: 'सिंदखेडराजा जिजाऊ जन्मोत्सव',
    detail:
      'दरवर्षी 12 जानेवारी रोजी राष्ट्रमाता जिजाऊंचे जन्मस्थान असलेल्या सिंदखेडराजा (जि. बुलढाणा) येथे होणाऱ्या भव्य सोहळ्यात राज्यभरातील लाखो महिला जिजाऊ ब्रिगेडच्या माध्यमातून सहभागी होतात.',
  },
  {
    title: 'जिजाऊ वंदना आणि आचारसंहिता',
    detail:
      "कार्यक्रमांची सुरुवात कर्मकांडाऐवजी राष्ट्रमाता जिजाऊंच्या प्रतिमेचे पूजन व 'जिजाऊ वंदना' गायनाने करण्याची नवी व पुरोगामी परंपरा संघटनेने रूढ केली.",
  },
  {
    title: 'साहित्य आणि लेखन चळवळ',
    detail:
      'स्त्रियांचे अनुभव आणि विचार जगासमोर यावेत यासाठी महिला लेखिका, कवयित्री आणि वक्त्यांची मोठी फळी जिजाऊ ब्रिगेडने उभी केली आहे.',
  },
  {
    title: 'आपत्ती व्यवस्थापन',
    detail:
      'पूर, दुष्काळ किंवा कोविडसारख्या संकटांच्या काळात गरजू कुटुंबांना अन्नधान्य, शैक्षणिक साहित्य आणि आरोग्य मदत पोहोचवण्यात महत्त्वाची भूमिका.',
  },
] as const;

const STRUCTURE_LEVELS = [
  {
    num: '01.',
    title: 'आंतरराष्ट्रीय व राष्ट्रीय स्तर',
    detail: 'परदेशातील आणि भारतातील इतर राज्यांतील मराठी महिलांच्या संघटनासाठी स्वतंत्र कार्यकारिणी.',
  },
  {
    num: '02.',
    title: 'राज्य कार्यकारिणी',
    detail: 'प्रदेशाध्यक्षा, कार्याध्यक्षा, महासचिव, कोषाध्यक्षा आणि राज्य संघटक.',
  },
  {
    num: '03.',
    title: 'विभागीय व जिल्हा स्तर',
    detail: 'प्रत्येक जिल्ह्यासाठी स्वतंत्र जिल्हाध्यक्षा आणि जिल्हा कार्यकारिणी.',
  },
  {
    num: '04.',
    title: 'तालुका व ग्राम शाखा',
    detail: 'तळागाळातील महिलांपर्यंत पोहोचण्यासाठी तालुकाध्यक्षा आणि गावपातळीवर ग्रामशाखा प्रमुख.',
  },
  {
    num: '05.',
    title: 'विशेष कक्ष',
    detail: 'युवती आघाडी (महाविद्यालयीन विद्यार्थिनींसाठी), कायदेशीर सल्ला कक्ष, उद्योग व स्वयंरोजगार कक्ष.',
  },
] as const;

const FAQS = [
  {
    q: 'प्र. 1: जिजाऊ ब्रिगेडमध्ये कोण सहभागी होऊ शकते?',
    a: 'भारतीय संविधानाची मूल्ये मानणारी आणि राष्ट्रमाता जिजाऊ, सावित्रीबाई फुले, रमाबाई आंबेडकर, ताराबाई शिंदे यांच्या परिवर्तनवादी विचारांवर विश्वास ठेवणारी कोणतीही महिला किंवा युवती जिजाऊ ब्रिगेडची सदस्य होऊ शकते.',
  },
  {
    q: 'प्र. 2: जिजाऊ ब्रिगेड ही राजकीय संघटना आहे का?',
    a: 'जिजाऊ ब्रिगेड ही प्रामुख्याने सामाजिक, शैक्षणिक आणि वैचारिक प्रबोधन करणारी महिला चळवळ आहे. महिलांमध्ये सामाजिक व राजकीय भान निर्माण करणे हा तिचा उद्देश असला, तरी तिचे मूळ स्वरूप सामाजिक कार्याचेच आहे.',
  },
  {
    q: 'प्र. 3: ग्रामीण भागातील महिलांसाठी ब्रिगेडमार्फत कोणते विशेष उपक्रम राबवले जातात?',
    a: 'ग्रामीण महिलांसाठी बचत गट सक्षमीकरण, आरोग्य शिबिरे, शेतीपूरक व्यवसाय प्रशिक्षण, कायदेशीर हक्कांची जाणीव आणि मुलींच्या शिक्षणासाठी विशेष मार्गदर्शन शिबिरे आयोजित केली जातात.',
  },
] as const;

export const JijauBrigadeTab: React.FC<JijauBrigadeTabProps> = ({ setCurrentTab }) => {
  const { photoSrc: founderPhotoSrc } = useFounderPhoto();
  const [activeSection, setActiveSection] = useState<string>('jb-history');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [allLeaders, setAllLeaders] = useState<Leader[]>(() => {
    try {
      const stored = localStorage.getItem(DYNAMIC_LEADERSHIP_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {}
    return DEFAULT_AUTHORITATIVE_LEADERS;
  });

  useEffect(() => {
    const loadLeaders = async (force = false) => {
      try {
        const remoteLeaders = await fetchDynamicLeaders(force);
        if (remoteLeaders && remoteLeaders.length > 0) {
          setAllLeaders(remoteLeaders);
          localStorage.setItem(DYNAMIC_LEADERSHIP_STORAGE_KEY, JSON.stringify(remoteLeaders));
        }
      } catch (e) {
        console.warn('Error loading leaders from Firebase:', e);
      }
    };

    loadLeaders(false);

    const onUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent)?.detail;
      if (Array.isArray(detail) && detail.length > 0) {
        setAllLeaders(detail);
        try {
          localStorage.setItem(DYNAMIC_LEADERSHIP_STORAGE_KEY, JSON.stringify(detail));
        } catch {}
      } else {
        loadLeaders(true);
      }
    };
    window.addEventListener('mahasangh_leadership_updated', onUpdated);
    return () => window.removeEventListener('mahasangh_leadership_updated', onUpdated);
  }, []);

  const womenLeaders = allLeaders.filter(
    (l) => l.category === 'महिला आघाडी राज्य कार्यकारिणी'
  );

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
                <div className="p-1.5 sm:p-2 rounded-2xl mss-medallion-ring">
                  <img
                    src={resolvePublicUrl('/assets/aistudio/______d1a9e3b8.jpg')}
                    alt="जिजाऊ ब्रिगेड अधिकृत मानचिन्ह"
                    title="जिजाऊ ब्रिगेड मानचिन्ह"
                    width="240"
                    height="240"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="w-32 h-32 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-xl object-contain bg-white block"
                  />
                </div>
                <figcaption className="sr-only">जिजाऊ ब्रिगेड अधिकृत मानचिन्ह</figcaption>
              </figure>

              <div className="flex-1 text-center md:text-left space-y-2 sm:space-y-4">
                <div className="inline-flex items-center gap-2 text-[#C2410C] text-xs sm:text-sm font-extrabold">
                  <ShieldCheck className="w-4 h-4 text-[#EA580C] shrink-0" />
                  <span>मराठा सेवा संघाची महिला आघाडी · स्त्री सक्षमीकरण व प्रबोधन चळवळ</span>
                </div>

                <h1 className="font-serifDevanagari text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-[#3A0E1E] leading-tight tracking-tight">
                  जिजाऊ ब्रिगेड: स्त्री सक्षमीकरण, प्रबोधन आणि नेतृत्व चळवळ
                </h1>

                <p className="text-[14.5px] sm:text-lg text-[#522434] leading-relaxed max-w-3xl">
                  जिजाऊ ब्रिगेड ही राष्ट्रमाता जिजाऊ माँसाहेब यांच्या दूरदृष्टी, प्रशासन कौशल्य आणि स्वराज्यनिर्मितीच्या प्रेरणेतून उभी राहिलेली महाराष्ट्रातील एक अग्रगण्य महिला चळवळ आहे. मराठा सेवा संघाची महिला आघाडी म्हणून कार्यरत असलेली ही संघटना महिलांचे वैचारिक प्रबोधन, सामाजिक सुरक्षा, आर्थिक स्वावलंबन आणि नेतृत्व विकासासाठी समर्पित आहे.
                </p>

                <div className="pt-0.5 flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#6B1D3A] font-semibold">
                  <span>मातृसंस्था: मराठा सेवा संघ (1 सप्टेंबर 1990)</span>
                  <span aria-hidden="true">·</span>
                  <span>स्थापना: 1998 च्या सुमारास</span>
                  <span aria-hidden="true">·</span>
                  <span>विचारधारा: जिजाऊ-सावित्री-रमाई-ताराबाई</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Chapter Jump Bar */}
          <nav
            aria-label="जिजाऊ ब्रिगेड विभाग नेव्हिगेशन"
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
          id="jb-history"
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-5">
            {HISTORY_POINTS.map((item, idx) => (
              <div
                key={item.title}
                className={`${idx % 2 === 0 ? 'mss-glossy-blue' : 'mss-glossy-amber'} rounded-xl p-3.5 sm:p-5 space-y-1.5 sm:space-y-2`}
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
          id="jb-ideology"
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
              जिजाऊ ब्रिगेडची विचारधारा <strong className="text-[#3A0E1E]">जिजाऊ-सावित्री-रमाई-ताराबाई</strong> आणि{' '}
              <strong className="text-[#3A0E1E]">शिव-फुले-शाहू-आंबेडकर</strong> यांच्या समतावादी आणि पुरोगामी विचारांवर आधारित आहे:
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
          id="jb-initiatives"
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

        {/* 4. ठळक उपक्रम आणि सांस्कृतिक योगदान */}
        <section
          id="jb-milestones"
          className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
        >
          <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1">
            <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 04 · ठळक घडामोडी</p>
            <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span>4. ठळक उपक्रम आणि सांस्कृतिक योगदान</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-5">
            {CULTURAL_MILESTONES.map((item, idx) => (
              <div
                key={item.title}
                className={`${idx % 2 === 0 ? 'mss-glossy-amber' : 'mss-glossy-blue'} rounded-xl p-3.5 sm:p-5 space-y-1.5 sm:space-y-2`}
              >
                <div
                  className={`w-9 h-[3.5px] rounded-full ${
                    idx % 2 === 0 ? 'bg-gradient-to-r from-[#EA580C] to-[#FBBF24]' : 'bg-gradient-to-r from-[#DB2777] to-[#EA580C]'
                  }`}
                />
                <div className="flex items-baseline gap-2">
                  <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#BE185D]">
                    0{idx + 1}.
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#3A0E1E] leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. संघटनात्मक रचना */}
        <section
          id="jb-structure"
          className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
        >
          <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1.5">
            <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 05 · कार्यकारिणी विभाग</p>
            <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                <Network className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span>5. संघटनात्मक रचना</span>
            </h2>
            <p className="text-[14.5px] sm:text-base text-[#7D4C5D]">
              जिजाऊ ब्रिगेडचे कार्य लोकशाही पद्धतीने आणि सुसूत्रतेने चालण्यासाठी खालीलप्रमाणे रचना करण्यात आली आहे:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
            {STRUCTURE_LEVELS.map((level, idx) => (
              <div
                key={level.num}
                className={`${idx % 2 === 0 ? 'mss-glossy-blue' : 'mss-glossy-emerald'} rounded-xl p-3.5 sm:p-5 space-y-1.5`}
              >
                <div
                  className={`w-9 h-[3.5px] rounded-full ${
                    idx % 2 === 0 ? 'bg-gradient-to-r from-[#DB2777] to-[#EA580C]' : 'bg-gradient-to-r from-[#10945D] to-[#34D399]'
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
          id="jb-faq"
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
        </section>

        {/* जिजाऊ ब्रिगेड राज्य कार्यकारिणी निर्देशिका */}
        <section
          id="jb-committee"
          className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 sm:pb-4 border-b border-[#F5CFC7]">
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">अधिकृत पदाधिकारी</p>
              <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span>जिजाऊ ब्रिगेड राज्य कार्यकारिणी</span>
              </h2>
            </div>
            <span className="text-xs sm:text-sm text-[#7D4C5D] font-bold mss-glossy-blue px-3 py-1 rounded-lg">
              एकूण:{' '}
              <strong className="font-mono tabular-nums text-[#BE185D]">
                {womenLeaders.length}
              </strong>
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {womenLeaders.length > 0 ? (
              womenLeaders.map((leader, idx) => {
                const resolvedPhoto =
                  leader.photo === DEFAULT_FOUNDER_PHOTO ||
                  leader.photo === '/mss-founder-avatar.svg' ||
                  leader.name.includes('पुरुषोत्तम')
                    ? founderPhotoSrc
                    : leader.photo
                      ? resolvePublicUrl(leader.photo)
                      : leader.photo;
                return (
                  <div
                    key={(leader.id || leader.name) + (leader.region || '')}
                    className={`${idx % 2 === 0 ? 'mss-glossy-blue' : 'mss-glossy-amber'} rounded-xl hover:border-[#DB2777] transition-all flex flex-col items-center p-2.5 sm:p-4 text-center group overflow-hidden`}
                  >
                    <div className="w-full aspect-[4/3.6] sm:aspect-[4/4.2] bg-white flex items-center justify-center mb-2 sm:mb-3 rounded-lg overflow-hidden border border-[#F5CFC7] relative shrink-0">
                      {resolvedPhoto ? (
                        <img
                          src={resolvedPhoto}
                          alt={leader.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-[#7D4C5D] bg-[#FFFBF9]">
                          <ImageIcon className="w-7 h-7 sm:w-8 sm:h-8 opacity-50" />
                          <span className="text-xs font-bold mt-1 text-[#7D4C5D]">फोटो नाही</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 w-full space-y-0.5 flex flex-col justify-center">
                      <h3 className="font-serifDevanagari text-[15px] sm:text-base font-extrabold text-[#3A0E1E] leading-snug group-hover:text-[#BE185D] transition-colors">
                        {leader.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-[#BE185D]">{leader.role}</p>
                      <p className="text-xs sm:text-sm font-semibold text-[#7D4C5D]">
                        {leader.region}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-5 text-center text-sm sm:text-base text-[#7D4C5D]">
                जिजाऊ ब्रिगेड राज्य कार्यकारिणीचे पदाधिकारी लवकरच जोडले जातील.
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="pt-3 sm:pt-5 border-t border-[#F5CFC7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
            <p className="text-[14.5px] sm:text-base text-[#7D4C5D] font-medium">
              जिजाऊ ब्रिगेड व मराठा सेवा संघाच्या सामाजिक कार्यात सहभागी होण्यासाठी सदस्यत्व नोंदणी करा.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('district_leadership')}
                className="inline-flex items-center gap-2 rounded-xl mss-glossy-blue hover:border-[#DB2777] text-[#3A0E1E] font-bold text-sm px-4 py-2 sm:py-2.5 transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4 text-[#BE185D]" />
                <span>जिल्हा नेतृत्व पहा</span>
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

export default JijauBrigadeTab;
