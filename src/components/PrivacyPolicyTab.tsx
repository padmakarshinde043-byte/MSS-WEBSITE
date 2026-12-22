import React from 'react';
import { ShieldCheck, Lock, Copyright, Mail, AlertCircle } from 'lucide-react';
import { MarathaMehraabCrest } from './MarathaHeritageMotifs';

export const PrivacyPolicyTab: React.FC = () => {
  return (
    <div className="mss-theme-canvas py-3 sm:py-10 text-[#3A0E1E]">
      <div className="max-w-[1040px] mx-auto px-2 sm:px-6 space-y-3 sm:space-y-6 animate-fadeIn">
        {/* Title Header */}
        <div className="mss-sapphire-showcase rounded-2xl p-3.5 sm:p-8 space-y-2 sm:space-y-3 relative overflow-hidden">
          <MarathaMehraabCrest />
          <div className="flex items-center gap-3 sm:gap-3.5 pt-1">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#C2410C]">
                अधिकृत धोरण व कायदेशीर माहिती
              </span>
              <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E]">
                Privacy &amp; Copyright Policy
              </h1>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#6B1D3A] font-semibold pt-2 border-t border-[#F5CFC7]">
            शेवटचे अद्यतन: 19 नोव्हेंबर 2026
          </p>
        </div>

        <div className="mss-glossy-card rounded-2xl p-3.5 sm:p-8 space-y-4 sm:space-y-6 text-[#522434] text-[14.5px] sm:text-base leading-snug sm:leading-relaxed">
          <p className="font-medium text-[#3A0E1E]">
            मराठा सेवा संघ महाराष्ट्र राज्य (<a href="https://marathasewasangh.org" className="text-[#BE185D] underline font-bold">https://marathasewasangh.org</a>) या अधिकृत पोर्टल आणि मोबाईल ॲपवर आपले स्वागत आहे. आपल्या वैयक्तिक माहितीच्या सुरक्षिततेचा आणि डिजिटल साहित्याच्या अधिकारांचा आम्ही पूर्ण आदर करतो.
          </p>

          {/* Part 1: Privacy Policy */}
          <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-[#F5CFC7]">
            <div className="flex items-center gap-2.5 text-[#3A0E1E]">
              <span className="w-8 h-8 rounded-lg mss-icon-blue flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4" />
              </span>
              <h2 className="font-serifDevanagari text-lg sm:text-xl font-extrabold">
                भाग 1: गोपनीयता धोरण (Privacy Policy)
              </h2>
            </div>

            <div className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-4">
              <div className="space-y-1">
                <h3 className="font-bold text-[#3A0E1E] text-[15px] sm:text-base">1. आम्ही कोणती माहिती संकलित करतो?</h3>
                <p className="text-[#522434]">
                  मराठा सेवा संघ महाराष्ट्र राज्यचे अधिकृत सभासदत्व नोंदणी (Membership Registration) करताना आम्ही सदस्यांचे नाव, पदनाम / कक्ष, कार्यक्षेत्र / गाव, जिल्हा, तालुका, मोबाईल क्रमांक आणि ईमेल आयडी ही माहिती संकलित करतो.
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-[#3A0E1E] text-[15px] sm:text-base">2. माहितीचा वापर कशासाठी केला जातो?</h3>
                <ul className="list-disc list-inside space-y-1 text-[#522434] pl-1 sm:pl-2">
                  <li>सदस्यांची अधिकृत नोंदणी पूर्ण करण्यासाठी आणि डिजिटल ओळखपत्र (ID Card) तयार करण्यासाठी.</li>
                  <li>अधिवेशने, बैठका, सामाजिक उपक्रम आणि संघटनेच्या अधिकृत बातम्या सदस्यांपर्यंत पोहोचवण्यासाठी.</li>
                  <li>संघटनात्मक कामकाज आणि सामाजिक उपक्रमांच्या समन्वयासाठी.</li>
                </ul>
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-[#3A0E1E] text-[15px] sm:text-base">3. माहितीची सुरक्षा आणि गोपनीयता</h3>
                <p className="text-[#522434]">
                  सदस्यांची वैयक्तिक माहिती पूर्णपणे सुरक्षित ठेवली जाते. आम्ही कोणत्याही बाह्य संस्थेला, जाहिरातदारांना किंवा त्रयस्थ पक्षाला (Third Party) सदस्यांचा डेटा विकत नाही किंवा शेअर करत नाही.
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-[#3A0E1E] text-[15px] sm:text-base">4. माहिती अद्ययावत करणे किंवा हटवणे</h3>
                <p className="text-[#522434]">
                  जर तुम्हाला तुमच्या प्रोफाईलमधील माहितीमध्ये बदल करायचा असेल किंवा तुमची नोंदणी रद्द करून डेटा काढून टाकायचा असेल, तर तुम्ही आमच्या अधिकृत ईमेलवर संपर्क साधू शकता.
                </p>
              </div>
            </div>
          </div>

          {/* Part 2: Copyright Policy */}
          <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-[#F5CFC7]">
            <div className="flex items-center gap-2.5 text-[#3A0E1E]">
              <span className="w-8 h-8 rounded-lg mss-icon-amber flex items-center justify-center shrink-0">
                <Copyright className="w-4 h-4" />
              </span>
              <h2 className="font-serifDevanagari text-lg sm:text-xl font-extrabold">
                भाग 2: कॉपीराइट धोरण (Copyright Policy)
              </h2>
            </div>

            <p className="text-[#522434]">
              या संकेतस्थळावरील सर्व मजकूर, लोगो, छायाचित्रे आणि डिजिटल साहित्य हे 'मराठा सेवा संघ महाराष्ट्र राज्य' यांच्या मालकीचे असून ते कॉपीराइट कायद्यानुसार संरक्षित आहे.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1">
              <div className="mss-glossy-blue p-3 sm:p-4 rounded-xl space-y-1">
                <span className="font-extrabold block text-xs sm:text-sm uppercase tracking-wider text-[#BE185D]">● वापराची मर्यादा</span>
                <p className="text-xs sm:text-sm text-[#522434]">
                  या संकेतस्थळावरील माहिती केवळ मराठा सेवा संघाचे सभासद, पदाधिकारी, कार्यकर्ते आणि सामाजिक व शैक्षणिक संदर्भासाठी माहितीच्या उद्देशाने वापरता येईल.
                </p>
              </div>

              <div className="mss-glossy-amber p-3 sm:p-4 rounded-xl space-y-1">
                <span className="font-extrabold block text-xs sm:text-sm uppercase tracking-wider text-[#C2410C]">● पुनर्वापर मनाई</span>
                <p className="text-xs sm:text-sm text-[#522434]">
                  मराठा सेवा संघाच्या पूर्वपरवानगीशिवाय या संकेतस्थळावरील कोणताही मजकूर, लोगो किंवा डेटा व्यावसायिक कारणांसाठी कॉपी करणे, विकृत करणे अथवा पुनरुत्पादित करण्यास सक्त मनाई आहे.
                </p>
              </div>

              <div className="mss-glossy-emerald p-3 sm:p-4 rounded-xl space-y-1">
                <span className="font-extrabold block text-xs sm:text-sm uppercase tracking-wider text-[#065F46]">● अधिकृतता</span>
                <p className="text-xs sm:text-sm text-[#522434]">
                  संकेतस्थळावर प्रसिद्ध करण्यात आलेली माहिती ही मराठा सेवा संघ महाराष्ट्र राज्य या नोंदणीकृत सामाजिक संघटनेच्या अधिकृत उपक्रमांची माहिती आहे.
                </p>
              </div>
            </div>
          </div>

          {/* Part 3: Non-Government Disclaimer */}
          <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-[#F5CFC7]">
            <div className="flex items-center gap-2.5 text-[#3A0E1E]">
              <span className="w-8 h-8 rounded-lg mss-icon-blue flex items-center justify-center shrink-0">
                <AlertCircle className="w-4 h-4" />
              </span>
              <h2 className="font-serifDevanagari text-lg sm:text-xl font-extrabold">
                भाग 3: अस्वीकरण (Non-Government Disclaimer)
              </h2>
            </div>

            <div className="mss-glossy-blue rounded-xl p-3 sm:p-5 space-y-2 sm:space-y-3 text-[#3A0E1E] text-sm sm:text-base leading-snug sm:leading-relaxed">
              <p>
                <strong>शासकीय संलग्नता नसल्याचे स्पष्ट अस्वीकरण:</strong> हे ॲप व संकेतस्थळ (<strong>marathasewasangh.org</strong>) कोणत्याही सरकारी संस्थेचे, मंत्रालयाचे किंवा महाराष्ट्र शासनाचे अधिकृत ॲप नाही आणि आम्ही कोणत्याही सरकारी संस्थेचे प्रतिनिधित्व करत नाही. हे केवळ <strong>मराठा सेवा संघ महाराष्ट्र राज्य</strong> (नोंदणी क्र. महाराष्ट्र - 3038 - अकोला दि. 31/08/1990 | एफ-2238, अकोला दि. 20/11/1990) या नोंदणीकृत सामाजिक संघटनेचे सदस्यांच्या माहिती, संवाद आणि संदर्भासाठी तयार केलेले स्वतंत्र व्यासपीठ आहे.
              </p>
              <p className="text-[#522434]">
                <strong>Non-Government Affiliation Disclaimer (English):</strong> This application and website do <strong>NOT</strong> represent any government entity and are not affiliated with, authorized by, or endorsed by the Government of Maharashtra or any government department. This is an independent platform of the registered social organization &ldquo;Maratha Seva Sangh Maharashtra Rajya&rdquo; (Reg. No. Maharashtra - 3038 - Akola | F-2238, Akola).
              </p>
            </div>
          </div>

          {/* Part 4: Contact Us */}
          <div className="space-y-2.5 sm:space-y-4 pt-3 sm:pt-4 border-t border-[#F5CFC7]">
            <div className="flex items-center gap-2.5 text-[#3A0E1E]">
              <span className="w-8 h-8 rounded-lg mss-icon-emerald flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <h2 className="font-serifDevanagari text-lg sm:text-xl font-extrabold">
                भाग 4: संपर्क साधा (Contact Us)
              </h2>
            </div>

            <p className="text-[#522434]">
              गोपनीयता किंवा कॉपीराइट धोरणाबाबत काही प्रश्न असल्यास खालील पत्त्यावर संपर्क साधावा:
            </p>

            <div className="mss-glossy-blue rounded-xl p-3 sm:p-5 text-[#3A0E1E] space-y-2 text-sm sm:text-base font-semibold">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[#BE185D] font-bold">संस्था:</span>
                <span>मराठा सेवा संघ महाराष्ट्र राज्य</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[#BE185D] font-bold">नोंदणी क्र.:</span>
                <span>महाराष्ट्र - 3038 - अकोला दि. 31/08/1990 | एफ-2238, अकोला दि. 20/11/1990</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[#BE185D] font-bold">कार्यालय:</span>
                <span>मराठा सेवा संघ मध्यवर्ती कार्यालय, अकोला (महाराष्ट्र)</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[#BE185D] font-bold">ईमेल:</span>
                <a href="mailto:contact@marathasewasangh.org" className="text-[#BE185D] underline font-bold">contact@marathasewasangh.org</a>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[#BE185D] font-bold">वेबसाइट:</span>
                <a href="https://marathasewasangh.org" className="text-[#BE185D] underline font-bold">https://marathasewasangh.org</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
