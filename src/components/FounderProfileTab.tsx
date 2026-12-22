import React, { useEffect, useState } from 'react';
import {
  Award,
  Phone,
  Mail,
  ArrowLeft,
  Users,
  UserPlus,
  BookOpen,
  Calendar,
  Compass,
  Mic,
  Landmark,
  User,
  Briefcase,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import { ORG_DETAILS } from '../data/mahasanghData';
import { useFounderPhoto } from '../utils/founderPhoto';
import { MarathaMehraabCrest, MarathaFortBackdrop } from './MarathaHeritageMotifs';

interface FounderProfileTabProps {
  setCurrentTab: (tab: string) => void;
}

interface TimelineMilestone {
  date: string;
  event: string;
}

interface IdeologyPoint {
  num: string;
  title: string;
  description: string;
  pillars?: string[];
  quotes?: string[];
}

interface BookEntry {
  title: string;
  note?: string;
}

const SECTION_LINKS = [
  { id: 'founder-bio', label: '1. परिचय व शिक्षण' },
  { id: 'founder-timeline', label: '2. ऐतिहासिक वाटचाल' },
  { id: 'founder-ideology', label: '3. वैचारिक भूमिका' },
  { id: 'founder-speeches', label: '4. भाषणे व प्रबोधन' },
  { id: 'founder-events', label: '5. राजकीय व सामाजिक घटना' },
  { id: 'founder-books', label: '6. ग्रंथसंपदा' },
] as const;

const PERSONAL_FACTS = [
  { label: 'पूर्ण नाव', value: 'पुरुषोत्तम सूर्यभान खेडेकर' },
  { label: 'संबोधन / उपाधी', value: 'शिवश्री, युगनायक, युगपुरुष' },
  { label: 'जन्मदिनांक', value: '5 जानेवारी 1950' },
  { label: 'जन्मगाव / मूळ गाव', value: 'अंत्री खेडेकर, तालुका चिखली, जिल्हा बुलढाणा, महाराष्ट्र' },
  { label: 'शिक्षण', value: 'स्थापत्य अभियांत्रिकी पदवीधर (B.E. Civil Engineering) · विधी पदवीधर (LL.B. / Advocate)' },
  { label: 'संस्थापक अध्यक्ष', value: 'मराठा सेवा संघ (स्थापना: 1 सप्टेंबर 1990, अकोला)' },
] as const;

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    date: '5 जानेवारी 1950',
    event: 'बुलढाणा जिल्ह्यातील चिखली तालुक्यातील अंत्री खेडेकर येथे जन्म.',
  },
  {
    date: '22 जुलै 1990',
    event:
      "अकोला येथील सार्वजनिक बांधकाम विभागाच्या (PWD) सिव्हिल लाईन्स परिसरातील 'विकास बंगला' येथे राज्यभरातील 300 निवडक अभ्यासक, कार्यकर्ते व विचारवंतांची ऐतिहासिक बैठक घेऊन मराठा-बहुजन समाजाच्या समस्यांवर मंथन केले.",
  },
  {
    date: '1 सप्टेंबर 1990',
    event:
      'अकोला येथे मूठभर सहकाऱ्यांच्या साथीने ‘मराठा सेवा संघा’ची स्थापना केली. 1990 ते 2008 या प्रदीर्घ काळात त्यांनी संस्थेचे संस्थापक अध्यक्ष म्हणून नेतृत्व केले (या काळात अमृतराव सावंत कार्याध्यक्ष म्हणून सक्रिय होते).',
  },
  {
    date: '1990 नंतर (प्रकाशन व माध्यम)',
    event:
      'बहुजन वैचारिक प्रबोधनासाठी दिनदर्शिका, ‘जिजाऊ प्रकाशन’ आणि 1995 मध्ये ‘मराठा मार्ग’ या वैचारिक मुखपत्राची सुरुवात करून राज्यभर प्रबोधनाची चळवळ गतिमान केली.',
  },
  {
    date: '30 सप्टेंबर 1993',
    event:
      'लातूर-उस्मानाबाद परिसरातील किल्लारी येथील विनाशकारी भूकंपानंतर मराठा सेवा संघाच्या कार्यकर्त्यांसह तातडीने मदतकार्य, निधी संकलन आणि पुनर्वसन कार्यात मोलाचा सहभाग नोंदवला.',
  },
  {
    date: '1995',
    event:
      'समाजाचे स्वतंत्र राजकीय नेतृत्व उभे करण्यासाठी ‘शिवराज्य पक्ष’ या राजकीय व्यासपीठाची संकल्पना व स्थापना केली.',
  },
  {
    date: '1997',
    event:
      'तरुणांच्या संघटनासाठी ‘संभाजी ब्रिगेड’ आणि महिलांच्या सशक्तीकरणासाठी व वैचारिक नेतृत्वासाठी ‘जिजाऊ ब्रिगेड’ या प्रमुख कक्षांची स्थापना केली.',
  },
  {
    date: '2001',
    event:
      'गुजरातमधील भुज भूकंपग्रस्तांच्या मदतीसाठी मराठा सेवा संघाच्या माध्यमातून 81 लाख रुपयांचा मदतनिधी संकलित करून त्याचे धनादेश सुपूर्द केले.',
  },
  {
    date: '5 जानेवारी 2004',
    event:
      'जेम्स लेन यांच्या पुस्तकातून छत्रपती शिवाजी महाराज व राजमाता जिजाऊ यांच्या बदनामीविरोधात पुण्यातील भांडारकर प्राच्यविद्या संशोधन संस्थेविरोधात झालेल्या आंदोलनानंतर वैचारिक व कायदेशीर लढ्यात ठाम भूमिका घेतली.',
  },
  {
    date: '12 जानेवारी 2005',
    event:
      'राष्ट्रमाता जिजाऊंच्या जन्मस्थळी सिंदखेड राजा येथे तब्बल 14 लाख शिवभक्तांच्या साक्षीने ‘शिवधर्म’ प्रकटन केले आणि भव्य जिजाऊ जन्मोत्सव परंपरेला राष्ट्रीय स्तरावर नेले.',
  },
  {
    date: '6 जून 2006',
    event:
      'किल्ले रायगडावर सर्वसमावेशक व बहुजनवादी ‘शिवराज्याभिषेक दिन’ सोहळ्याची लोकचळवळ व्यापक स्वरूपात उभी केली.',
  },
  {
    date: 'डिसेंबर 2010',
    event:
      'पुण्यातील ऐतिहासिक लाल महालातून दादोजी कोंडदेव यांचा पुतळा हटविण्याच्या प्रदीर्घ वैचारिक व सामाजिक लढ्याला यश मिळाले.',
  },
  {
    date: '13 नोव्हेंबर 2010 ते मार्च 2026',
    event:
      '‘शिवरायांच्या बदनामीची केंद्रे’ या पुस्तकासंदर्भात दाखल झालेल्या कायदेशीर प्रकरणाचा प्रदीर्घ लढा लढून अखेरीस मार्च 2026 मध्ये त्यांची सन्मानाने निर्दोष मुक्तता झाली.',
  },
  {
    date: '2012',
    event:
      'किल्ले रायगडावरील छत्रपती शिवाजी महाराजांच्या समाधीजवळील वाघ्या कुत्र्याची समाधी हटविण्याच्या ऐतिहासिक मागणीसाठी निर्णायक आंदोलन उभारले.',
  },
  {
    date: '2016 पासून',
    event:
      'महाराष्ट्रभर निघालेल्या 58 शांततामय व शिस्तबद्ध ‘मराठा क्रांती मूक मोर्चे’ आंदोलनाला वैचारिक बळ दिले आणि मराठा समाजाच्या ओबीसी (कुणबी) आरक्षणासाठी सातत्यपूर्ण व अभ्यासपूर्ण भूमिका मांडली.',
  },
  {
    date: 'डिसेंबर 2022',
    event:
      'परभणी येथे झालेल्या मराठा सेवा संघाच्या महाअधिवेशनात सामाजिक, शैक्षणिक, कृषी व आरक्षणविषयक 10 ऐतिहासिक ठराव संमत करण्यात प्रमुख मार्गदर्शन केले.',
  },
  {
    date: '4 जानेवारी 2025',
    event:
      'पुण्यातील बालगंधर्व रंगमंदिर येथे त्यांचा 75 वा अमृतमहोत्सवी अभिष्टचिंतन सोहळा राज्यभरातील मान्यवरांच्या उपस्थितीत भव्य स्वरूपात संपन्न झाला; याच सोहळ्यात त्यांच्या ‘शून्यांचा ताळमेळ’ या पुस्तकाचे प्रकाशन झाले.',
  },
];

const IDEOLOGY_POINTS: IdeologyPoint[] = [
  {
    num: '01.',
    title: 'पंचसत्ता काबीज करण्याचा सिद्धांत',
    description:
      'समाजाचा सर्वांगीण विकास घडवून आणण्यासाठी केवळ राजकारणावर अवलंबून न राहता समाजाने जीवनाच्या पाचही मुख्य सत्ताकेंद्रांवर सक्षमपणे प्रस्थापित झाले पाहिजे, ही त्यांची मूळ पंचसूत्री विचारधारा आहे.',
    pillars: ['शिक्षणसत्ता', 'अर्थसत्ता', 'धर्मसत्ता', 'राजसत्ता', 'प्रसारमाध्यम सत्ता'],
  },
  {
    num: '02.',
    title: 'सत्यशोधकी व सर्वसमावेशक शिवचरित्र',
    description:
      'छत्रपती शिवाजी महाराज हे केवळ एका जातीचे किंवा धर्माचे नसून अठरापगड जाती व बारा बलुतेदारांचे रयतेचे राजे, कल्याणकारी राज्यकर्ते आणि विज्ञानवादी युगप्रवर्तक होते, हा सत्यशोधकी इतिहास त्यांनी लाखो तरुणांपर्यंत पोहोचविला.',
  },
  {
    num: '03.',
    title: 'पुरोहितशाहीला विरोध आणि शिवधर्म',
    description:
      'कर्मकांड, अंधश्रद्धा आणि विषमतेला नकार देऊन राष्ट्रमाता जिजाऊ व छत्रपती शिवाजी महाराजांच्या मानवी मूल्यांवर आधारित समतावादी ‘शिवधर्म’ तसेच साधे, संस्कारशील शिवविवाह व सामाजिक संस्कार त्यांनी समाजात रुजविले.',
  },
  {
    num: '04.',
    title: 'वाचन संस्कृती आणि ग्रंथचळवळ',
    description:
      'वैचारिक क्रांतीची सुरुवात पुस्तकातून होते, या दृढ विश्वासातून त्यांनी ‘जिजाऊ प्रकाशन’ आणि घरोघरी ग्रंथालय उपक्रमांद्वारे बहुजन समाजात सशक्त वाचन संस्कृती व लेखन चळवळ निर्माण केली.',
    quotes: [
      '“ज्या समाजाचे डोके जागेवर नसते, त्या समाजाचे भविष्य अंधारात असते; म्हणून प्रत्येक घरात देवाऱ्यापेक्षा समृद्ध ग्रंथालय असले पाहिजे.”',
      '“इतिहास विसरणारा समाज स्वतःचा इतिहास घडवू शकत नाही; वाचन, चिंतन आणि संघटन हीच प्रगतीची खरी त्रिसूत्री आहे.”',
    ],
  },
  {
    num: '05.',
    title: 'उद्योजकता आणि प्रशासकीय सेवा',
    description:
      'पारंपरिक शेतीसोबतच तरुणांनी आधुनिक कृषी प्रक्रिया उद्योग, व्यापार, स्टार्टअप्स तसेच UPSC व MPSC स्पर्धा परीक्षांच्या माध्यमातून प्रशासकीय सेवेत उच्च पदांवर पोहोचावे, यासाठी मराठा सेवा संघाच्या 34 कक्षांच्या माध्यमातून मार्गदर्शन यंत्रणा उभारली.',
  },
];

const SPEECH_HIGHLIGHTS = [
  {
    title: 'रोखठोक व अभ्यासपूर्ण वक्तृत्व',
    description:
      'ऐतिहासिक पुरावे, शासकीय दस्तऐवज आणि सामाजिक आकडेवारीच्या आधारे कोणतीही भीडभाड न ठेवता स्पष्ट, परखड व तार्किक मांडणी करणे हे त्यांच्या भाषणांचे प्रमुख वैशिष्ट्य आहे.',
  },
  {
    title: 'महापुरुषांचे संदर्भ',
    description:
      'प्रत्येक प्रबोधन सत्रात राष्ट्रमाता जिजाऊ, छत्रपती शिवाजी महाराज, छत्रपती संभाजी महाराज, संत तुकाराम, महात्मा जोतीराव फुले, राजर्षी शाहू महाराज, डॉ. बाबासाहेब आंबेडकर आणि डॉ. पंजाबराव देशमुख यांच्या विचारांचा समकालीन संदर्भासह ऊहापोह करतात.',
  },
  {
    title: 'राज्यव्यापी यात्रा व महाअधिवेशने',
    description:
      'महाराष्ट्रातील खेड्यापाड्यांपासून ते देश-परदेशातील अधिवेशनांपर्यंत हजारो व्याख्याने, विचारयात्रा आणि लाखोंच्या उपस्थितीतील महाअधिवेशनांद्वारे त्यांनी तळागाळातील समाजाला वैचारिक दिशा दिली.',
  },
];

const POLITICAL_SOCIAL_EVENTS = [
  {
    title: 'विधानभवनात राजमाता जिजाऊंचे तैलचित्र',
    description:
      'महाराष्ट्राच्या विधानभवनात राष्ट्रमाता राजमाता जिजाऊंचे भव्य तैलचित्र लावण्यासाठी त्यांनी सातत्यपूर्ण पाठपुरावा व जनजागृती करून ऐतिहासिक यश मिळविले.',
  },
  {
    title: 'जेम्स लेन पुस्तकावरील बंदी',
    description:
      'छत्रपती शिवाजी महाराज व राजमाता जिजाऊ यांच्याबद्दल आक्षेपार्ह व विकृत लिखाण करणाऱ्या जेम्स लेनच्या पुस्तकावर बंदी आणण्यासाठी त्यांनी राज्यव्यापी वैचारिक व कायदेशीर लढ्याचे नेतृत्व केले.',
  },
  {
    title: 'शासकीय सुरक्षा नाकारणारे नेते',
    description:
      'प्रखर वैचारिक भूमिकेमुळे अनेकदा धोके व वाद निर्माण होऊनही त्यांनी कधीही शासकीय पोलीस संरक्षणाचा स्वीकार केला नाही; सामान्य कार्यकर्त्यांचे प्रेम व विश्वास हेच आपले खरे संरक्षण मानले.',
  },
  {
    title: 'राजकीय भूमिका आणि युती-आघाड्या',
    description:
      'संघटनात्मक स्वायत्तता जपत बहुजन हिताच्या मुद्द्यांवर विविध राजकीय पक्षांशी संवाद, भूमिका मांडणी व प्रसंगानुरूप धोरणात्मक पाठिंब्याद्वारे मराठा-बहुजन समाजाचे प्रश्न विधिमंडळ व संसदेपर्यंत नेले.',
  },
];

const BOOKS_CATALOG: BookEntry[] = [
  { title: 'शून्यांचा ताळमेळ', note: 'प्रकाशन: 4 जानेवारी 2025, पुणे' },
  { title: 'राष्ट्रमाता जिजाऊ (चरित्र)' },
  { title: 'शिवचरित्र' },
  { title: 'कुळवाडी भूषण' },
  { title: 'शिवरायांच्या बदनामीची केंद्रे' },
  { title: 'शिवधर्मगाथा' },
  { title: 'बहुजनांचा सांस्कृतिक इतिहास' },
  { title: 'बहुजनांच्या सत्तांतराचा संघर्ष' },
  { title: 'कुणबी-मराठा समाजाच्या यशाची पंचसूत्री' },
  { title: 'तुकोबांच्या बदनामीचे षडयंत्र' },
  { title: 'इस्लामी फटाके की ब्राह्मणी स्फोटके' },
  { title: 'शोध मराठ्या शोध मराठा' },
  { title: 'जिजाऊंची शिकवण' },
  { title: 'शिवविवाह संस्कार आणि मृत्यूप्रत्तर संस्कार' },
  { title: 'मराठा सेवा संघ: विचार आणि कार्यप्रणाली' },
  { title: 'पंचसत्ता आणि बहुजन समाज' },
  { title: 'शिवाजी कोण होता? — सत्यशोधकी चिंतन' },
  { title: 'प्रबोधन पर्व: वैचारिक लेखसंग्रह' },
];

export const FounderProfileTab: React.FC<FounderProfileTabProps> = ({ setCurrentTab }) => {
  const { photoSrc: founderPhotoSrc } = useFounderPhoto();
  const [photoError, setPhotoError] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('founder-bio');

  const navigate = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    setPhotoError(false);
  }, [founderPhotoSrc]);

  return (
    <div className="mss-theme-canvas min-h-[75vh] py-2.5 sm:py-9 px-2 sm:px-6 text-[#3A0E1E]">
      <div className="max-w-5xl mx-auto space-y-3 sm:space-y-7">
        {/* Top Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('about')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#3A0E1E] hover:text-[#BE185D] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>आमच्याबद्दल पृष्ठावर जा</span>
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#BE185D]">
            <ShieldCheck className="w-4 h-4 text-[#BE185D] shrink-0" />
            <span>अधिकृत संस्थापक जीवनचरित्र</span>
          </span>
        </div>

        {/* Main Official Biography Article */}
        <article
          itemScope
          itemType="https://schema.org/Person"
          className="space-y-3 sm:space-y-7"
        >
          {/* HERO SHOWCASE WITH LARGE PROMINENT PORTRAIT */}
          <header className="mss-sapphire-showcase rounded-2xl overflow-hidden relative">
            <MarathaMehraabCrest />
            <MarathaFortBackdrop />
            <div className="relative z-10 p-3.5 sm:p-8 lg:p-10">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-3.5 sm:gap-8 lg:gap-10">
                {/* Large Dignified Founder Portrait */}
                <figure className="shrink-0 flex flex-col items-center">
                  <div className="p-[3px] rounded-2xl mss-medallion-ring">
                    {!photoError ? (
                      <img
                        src={founderPhotoSrc}
                        alt="युगनायक शिवश्री पुरुषोत्तम सूर्यभान खेडेकर — संस्थापक अध्यक्ष, मराठा सेवा संघ"
                        title="युगनायक शिवश्री पुरुषोत्तम सूर्यभान खेडेकर"
                        itemProp="image"
                        width="288"
                        height="288"
                        loading="eager"
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoError(true)}
                        className="w-36 h-36 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-[13px] object-cover object-top bg-white block"
                      />
                    ) : (
                      <div className="w-36 h-36 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-[13px] bg-[#FEF3C7] flex flex-col items-center justify-center p-3 sm:p-4 text-center">
                        <User className="w-12 h-12 sm:w-16 sm:h-16 text-[#C2410C] mb-1.5 sm:mb-2" />
                        <span className="font-serifDevanagari font-bold text-[#3A0E1E] text-sm sm:text-base">
                          शिवश्री पुरुषोत्तम खेडेकर
                        </span>
                      </div>
                    )}
                  </div>

                  <figcaption className="sr-only">
                    युगनायक शिवश्री पुरुषोत्तम सूर्यभान खेडेकर — संस्थापक अध्यक्ष, मराठा सेवा संघ
                  </figcaption>
                </figure>

                {/* Founder Identity & Editorial Summary */}
                <div className="flex-1 text-center md:text-left space-y-2 sm:space-y-4">
                  <div className="inline-flex items-center gap-2 text-[#C2410C] text-xs sm:text-sm font-extrabold">
                    <Award className="w-4 h-4 text-[#EA580C] shrink-0" />
                    <span itemProp="jobTitle">
                      संस्थापक अध्यक्ष, मराठा सेवा संघ
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h1
                      itemProp="name"
                      className="font-serifDevanagari text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#3A0E1E] leading-tight tracking-tight"
                    >
                      युगनायक शिवश्री पुरुषोत्तम सूर्यभान खेडेकर
                    </h1>
                    <p className="text-base sm:text-lg font-extrabold text-[#C2410C]">
                      संपूर्ण जीवनचरित्र, विचार आणि कार्य
                    </p>
                  </div>

                  {/* Clean Unboxed Metadata Strip */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1 text-sm text-[#6B1D3A] font-semibold pt-1">
                    <span className="tabular-nums">जन्म: 5 जानेवारी 1950</span>
                    <span aria-hidden="true">·</span>
                    <span>अंत्री खेडेकर, ता. चिखली, जि. बुलढाणा</span>
                    <span aria-hidden="true">·</span>
                    <span>B.E. Civil, LL.B.</span>
                  </div>

                  <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed max-w-2xl">
                    मराठा-बहुजन समाजाच्या शैक्षणिक, सामाजिक, आर्थिक आणि सांस्कृतिक परिवर्तनासाठी 1990 मध्ये अकोला येथे{' '}
                    <strong className="text-[#3A0E1E]">मराठा सेवा संघाची</strong> स्थापना करून पंचसत्तेची लोकचळवळ उभारणारे प्रबोधनकार, लेखक, विचारवंत आणि संघटक.
                  </p>

                  {/* Organization Reference + Direct Contact Actions */}
                  <div
                    itemProp="worksFor"
                    itemScope
                    itemType="https://schema.org/Organization"
                    className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3"
                  >
                    <meta itemProp="name" content={ORG_DETAILS.name} />
                    <a
                      href={`tel:+91${ORG_DETAILS.founderPresident.phone}`}
                      itemProp="telephone"
                      className="mss-btn-saffron inline-flex items-center gap-2 rounded-xl font-extrabold text-sm px-4 py-2.5"
                    >
                      <Phone className="w-4 h-4 text-[#3A0E1E]" />
                      <span className="tabular-nums">+91 {ORG_DETAILS.founderPresident.phone}</span>
                    </a>
                    <a
                      href={`mailto:${ORG_DETAILS.email}`}
                      itemProp="email"
                      className="inline-flex items-center gap-2 rounded-xl bg-white/95 hover:bg-white text-[#3A0E1E] border border-[#F5CFC7] font-bold text-sm px-4 py-2.5 transition-colors shadow-2xs"
                    >
                      <Mail className="w-4 h-4 text-[#EA580C]" />
                      <span>{ORG_DETAILS.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive In-Page Chapter Jump Bar */}
            <nav
              aria-label="जीवनचरित्र विभाग नेव्हिगेशन"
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

          {/* SECTION 1: वैयक्तिक परिचय, बालपण आणि शिक्षण */}
          <section
            id="founder-bio"
            className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
          >
            <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1">
              <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 01</p>
              <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span>वैयक्तिक परिचय, बालपण आणि शिक्षण</span>
              </h2>
            </div>

            {/* Structured Accession / Bio Definition List */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-1.5 sm:gap-y-4">
              {PERSONAL_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="py-1.5 sm:py-3 border-b border-[#F5CFC7] space-y-0.5 sm:space-y-1"
                >
                  <dt className="text-xs sm:text-sm font-bold text-[#BE185D]">{fact.label}</dt>
                  <dd className="text-[14.5px] sm:text-base font-extrabold text-[#3A0E1E] leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Government Service & Family Background */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-6 pt-1">
              <div className="rounded-xl mss-glossy-blue p-3.5 sm:p-5 space-y-1.5 sm:space-y-2.5">
                <div className="w-9 h-[3.5px] rounded-full bg-gradient-to-r from-[#DB2777] to-[#EA580C]" />
                <h3 className="text-base sm:text-lg font-extrabold text-[#3A0E1E] flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#BE185D] shrink-0" />
                  <span>शासकीय सेवा</span>
                </h3>
                <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                  शिक्षण पूर्ण झाल्यानंतर ते महाराष्ट्र शासनाच्या सार्वजनिक बांधकाम विभागात (PWD) अभियंता म्हणून रुजू झाले. अकोला, अमरावती व विदर्भातील विविध भागांत त्यांनी कार्यकारी अभियंता (Executive Engineer) म्हणून प्रदीर्घ काळ उत्कृष्ट सेवा बजावली. शासकीय सेवेत असतानाच त्यांनी समाजातील शैक्षणिक व वैचारिक मागासलेपण दूर करण्यासाठी चळवळीची बीजे रोवली आणि पुढे स्वेच्छानिवृत्ती स्वीकारून स्वतःला पूर्णवेळ सामाजिक परिवर्तनाच्या कार्याला वाहून घेतले.
                </p>
              </div>

              <div className="rounded-xl mss-glossy-amber p-3.5 sm:p-5 space-y-1.5 sm:space-y-2.5">
                <div className="w-9 h-[3.5px] rounded-full bg-gradient-to-r from-[#EA580C] to-[#FBBF24]" />
                <h3 className="text-base sm:text-lg font-extrabold text-[#3A0E1E] flex items-center gap-2">
                  <HeartHandshake className="w-5 h-5 text-[#C2410C] shrink-0" />
                  <span>कौटुंबिक पार्श्वभूमी</span>
                </h3>
                <ul className="space-y-2 sm:space-y-3 text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                  <li>
                    त्यांच्या पत्नी <strong className="text-[#3A0E1E]">सौ. रेखाताई पुरुषोत्तम खेडेकर</strong> या बुलढाणा जिल्ह्यातील चिखली विधानसभा मतदारसंघातून सलग 3 वेळा आमदार म्हणून निवडून आल्या होत्या.
                  </li>
                  <li>
                    त्यांचे सुपुत्र <strong className="text-[#3A0E1E]">सौरभ खेडेकर</strong> हे देखील संभाजी ब्रिगेड व सामाजिक चळवळीत सक्रिय नेतृत्व करत आहेत.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* SECTION 2: दिनांकवार ऐतिहासिक वाटचाल आणि महत्त्वाचे टप्पे (Timeline) */}
          <section
            id="founder-timeline"
            className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
          >
            <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1">
              <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 02 · 1950 ते 2026</p>
              <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span>दिनांकवार ऐतिहासिक वाटचाल आणि महत्त्वाचे टप्पे</span>
              </h2>
            </div>

            <ol className="divide-y divide-[#F5CFC7]">
              {TIMELINE_MILESTONES.map((item, index) => (
                <li
                  key={item.date}
                  className="py-2.5 sm:py-4 first:pt-1 last:pb-1 grid grid-cols-1 md:grid-cols-[230px_1fr] gap-1 md:gap-6 items-baseline"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#7D4C5D]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm sm:text-base font-extrabold text-[#BE185D] tabular-nums">
                      {item.date}
                    </span>
                  </div>
                  <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                    {item.event}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* SECTION 3: वैचारिक भूमिका आणि तत्त्वज्ञान */}
          <section
            id="founder-ideology"
            className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
          >
            <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1.5">
              <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 03</p>
              <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span>वैचारिक भूमिका आणि तत्त्वज्ञान</span>
              </h2>
              <p className="text-[14.5px] sm:text-base text-[#7D4C5D] leading-relaxed max-w-3xl">
                त्यांची वैचारिक बैठक <strong className="text-[#3A0E1E]">शिव-जिजाऊ विचारधारा</strong> तसेच{' '}
                <strong className="text-[#3A0E1E]">महात्मा फुले, राजर्षी शाहू महाराज, डॉ. बाबासाहेब आंबेडकर आणि डॉ. पंजाबराव देशमुख</strong> यांच्या सत्यशोधकी, समतावादी व विज्ञाननिष्ठ तत्त्वज्ञानावर आधारित आहे.
              </p>
            </div>

            <div className="space-y-2.5 sm:space-y-4">
              {IDEOLOGY_POINTS.map((point, idx) => (
                <div
                  key={point.num}
                  className={`${idx % 2 === 0 ? 'mss-glossy-blue' : 'mss-glossy-amber'} rounded-xl p-3.5 sm:p-5 space-y-1.5 sm:space-y-3`}
                >
                  <div
                    className={`w-9 h-[3.5px] rounded-full ${
                      idx % 2 === 0 ? 'bg-gradient-to-r from-[#DB2777] to-[#EA580C]' : 'bg-gradient-to-r from-[#EA580C] to-[#FBBF24]'
                    }`}
                  />
                  <h3 className="text-base sm:text-lg font-extrabold text-[#3A0E1E] flex items-baseline gap-2.5">
                    <span className="font-mono tabular-nums text-sm font-bold text-[#BE185D]">
                      {point.num}
                    </span>
                    <span>{point.title}</span>
                  </h3>
                  <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                    {point.description}
                  </p>

                  {point.pillars && (
                    <div className="pt-1 grid grid-cols-2 sm:grid-cols-5 gap-1.5 sm:gap-2.5">
                      {point.pillars.map((pillar, pIdx) => (
                        <div
                          key={pillar}
                          className="rounded-lg bg-white border border-[#F5CFC7] px-2 py-1.5 sm:px-3 sm:py-2.5 text-center shadow-2xs"
                        >
                          <span className="block font-mono tabular-nums text-xs font-bold text-[#BE185D]">
                            0{pIdx + 1}
                          </span>
                          <span className="text-xs sm:text-sm font-extrabold text-[#3A0E1E]">
                            {pillar}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {point.quotes && (
                    <div className="pt-1 space-y-2 sm:space-y-3">
                      {point.quotes.map((quote) => (
                        <blockquote
                          key={quote}
                          className="py-2.5 px-3.5 sm:py-3.5 sm:px-5 rounded-xl bg-white border border-[#F5CFC7] font-serifDevanagari text-[14.5px] sm:text-base font-bold text-[#3A0E1E] leading-relaxed shadow-2xs"
                        >
                          {quote}
                        </blockquote>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 4: भाषणे आणि प्रबोधन शैली */}
          <section
            id="founder-speeches"
            className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
          >
            <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1">
              <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 04</p>
              <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-emerald flex items-center justify-center shrink-0">
                  <Mic className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span>भाषणे आणि प्रबोधन शैली</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-5">
              {SPEECH_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`${idx % 2 === 0 ? 'mss-glossy-blue' : 'mss-glossy-emerald'} rounded-xl p-3.5 sm:p-5 space-y-1.5 sm:space-y-2.5`}
                >
                  <div
                    className={`w-9 h-[3.5px] rounded-full ${
                      idx % 2 === 0 ? 'bg-gradient-to-r from-[#DB2777] to-[#EA580C]' : 'bg-gradient-to-r from-[#10945D] to-[#34D399]'
                    }`}
                  />
                  <span className="block font-mono tabular-nums text-xs sm:text-sm font-bold text-[#BE185D]">
                    0{idx + 1}.
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#3A0E1E] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 5: संबंधित राजकीय व सामाजिक घटना */}
          <section
            id="founder-events"
            className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
          >
            <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1">
              <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 05</p>
              <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                  <Landmark className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span>संबंधित राजकीय व सामाजिक घटना</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-5">
              {POLITICAL_SOCIAL_EVENTS.map((ev, idx) => (
                <div
                  key={ev.title}
                  className={`${idx % 2 === 0 ? 'mss-glossy-blue' : 'mss-glossy-amber'} rounded-xl p-3.5 sm:p-5 space-y-1.5 sm:space-y-2`}
                >
                  <div
                    className={`w-9 h-[3.5px] rounded-full ${
                      idx % 2 === 0 ? 'bg-gradient-to-r from-[#DB2777] to-[#EA580C]' : 'bg-gradient-to-r from-[#EA580C] to-[#FBBF24]'
                    }`}
                  />
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#BE185D]">
                      0{idx + 1}.
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#3A0E1E] leading-snug">
                      {ev.title}
                    </h3>
                  </div>
                  <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                    {ev.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 6: पुरुषोत्तम खेडेकर यांची ग्रंथसंपदा */}
          <section
            id="founder-books"
            className="scroll-mt-32 mss-glossy-card rounded-2xl p-3.5 sm:p-8 lg:p-10 space-y-3 sm:space-y-5"
          >
            <div className="border-b border-[#F5CFC7] pb-2.5 sm:pb-4 space-y-1.5">
              <p className="text-xs sm:text-sm font-bold text-[#BE185D] tracking-wide">विभाग 06 · साहित्य व प्रबोधन</p>
              <h2 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] flex items-center gap-2.5">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span>पुरुषोत्तम खेडेकर यांची ग्रंथसंपदा (पुस्तकांची यादी)</span>
              </h2>
              <p className="text-[14.5px] sm:text-base text-[#7D4C5D] leading-relaxed max-w-3xl">
                युगनायक शिवश्री पुरुषोत्तम खेडेकर यांनी इतिहास, समाजकारण, संस्कृती, धर्मचिकित्सा आणि बहुजन प्रबोधन या विषयांवर{' '}
                <strong className="text-[#3A0E1E]">50 हून अधिक पुस्तके व पुस्तिका</strong> लिहिल्या आहेत. यातील बहुतांश ग्रंथ{' '}
                <strong className="text-[#3A0E1E]">‘जिजाऊ प्रकाशन, पुणे’</strong> यांच्यामार्फत प्रकाशित झाले आहेत.
              </p>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-2">
              {BOOKS_CATALOG.map((book, idx) => (
                <li
                  key={book.title}
                  className="flex items-baseline gap-2.5 py-2 px-3 sm:py-2.5 sm:px-3.5 rounded-xl mss-glossy-blue"
                >
                  <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#BE185D] shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <div className="min-w-0">
                    <span className="text-[14.5px] sm:text-base font-extrabold text-[#3A0E1E]">
                      {book.title}
                    </span>
                    {book.note && (
                      <span className="block text-xs sm:text-sm text-[#7D4C5D] mt-0.5">
                        {book.note}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {/* Biography written by other author */}
            <div className="rounded-xl mss-glossy-amber p-3.5 sm:p-5 space-y-1.5">
              <div className="w-9 h-[3.5px] rounded-full bg-gradient-to-r from-[#EA580C] to-[#FBBF24]" />
              <p className="text-xs sm:text-sm font-bold text-[#C2410C]">
                चरित्रग्रंथ (इतर लेखकांनी लिहिलेले)
              </p>
              <h3 className="font-serifDevanagari text-base sm:text-xl font-extrabold text-[#3A0E1E]">
                ‘पोवाडा पुरुषोत्तमाचा’ — लेखक: साहित्यिक दशरथ यादव
              </h3>
              <p className="text-[14.5px] sm:text-base text-[#522434] leading-relaxed">
                प्रसिद्ध साहित्यिक, कवी व पत्रकार दशरथ यादव यांनी शिवश्री पुरुषोत्तम खेडेकर यांच्या जीवनप्रवासावर, संघर्षावर आणि समाजप्रबोधनाच्या कार्यावर आधारित हा चरित्रग्रंथ / पोवाडा लिहिला आहे.
              </p>
            </div>

            {/* Founder Message + Action Footer */}
            <div className="pt-3 sm:pt-5 border-t border-[#F5CFC7] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
              <p className="text-[14.5px] sm:text-base text-[#7D4C5D] font-medium max-w-xl">
                मराठा सेवा संघाच्या 34 कक्षांच्या माध्यमातून महाराष्ट्रभर सामाजिक, शैक्षणिक व सांस्कृतिक कार्य सुरू आहे.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
                <a
                  href="/leadership"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('leadership');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl mss-glossy-blue hover:border-[#DB2777] text-[#3A0E1E] font-bold text-sm px-4 py-2 sm:py-2.5 transition-colors"
                >
                  <Users className="w-4 h-4 text-[#BE185D]" />
                  <span>राज्य कार्यकारिणी पहा</span>
                </a>
                <a
                  href="/membership"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('membership');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl mss-btn-royal-blue font-bold text-sm px-4 py-2 sm:py-2.5"
                >
                  <UserPlus className="w-4 h-4 text-white" />
                  <span>ऑनलाईन सदस्यत्व नोंदणी</span>
                </a>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};

export default FounderProfileTab;
