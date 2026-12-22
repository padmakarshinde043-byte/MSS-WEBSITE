import React, { useState, useRef } from 'react';
import { MapPin, Phone, Send, CheckCircle2, Globe, Paperclip, X, Image as ImageIcon, RefreshCw } from 'lucide-react';
import { ORG_DETAILS, MAHARASHTRA_DISTRICTS } from '../data/mahasanghData';
import { uploadCompressedPhotoToCloudinaryOrFallback } from '../utils/cloudinary';
import { MarathaMehraabCrest } from './MarathaHeritageMotifs';

const MAX_CONTACT_PHOTO_BYTES = 3 * 1024 * 1024;

interface ContactTabProps {
  onSaveContact?: (contact: {
    id: string;
    name: string;
    phone: string;
    email?: string;
    district?: string;
    subject?: string;
    message: string;
    photo?: string;
    createdAt: string;
  }) => void;
}

export const ContactTab: React.FC<ContactTabProps> = ({ onSaveContact }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [photo, setPhoto] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setPhotoError('कृपया फक्त फोटो फाईल (JPG, PNG, WEBP) निवडा.');
      if (photoInputRef.current) photoInputRef.current.value = '';
      return;
    }

    if (file.size > MAX_CONTACT_PHOTO_BYTES) {
      setPhotoError('कृपया 3 MB पेक्षा कमी आकाराचा फोटो जोडा');
      setPhoto('');
      setPhotoName('');
      if (photoInputRef.current) photoInputRef.current.value = '';
      return;
    }

    setIsUploadingPhoto(true);
    try {
      const res = await uploadCompressedPhotoToCloudinaryOrFallback(file, 1000, 1000, 0.8);
      setPhoto(res.urlOrBase64);
      setPhotoName(`${file.name} (${res.sizeKb} KB)`);
    } catch (err: any) {
      setPhotoError(err?.message || 'फोटो जोडताना अडचण आली. कृपया दुसरा फोटो निवडा.');
      if (photoInputRef.current) photoInputRef.current.value = '';
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  const handleClearPhoto = () => {
    setPhoto('');
    setPhotoName('');
    setPhotoError('');
    if (photoInputRef.current) photoInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (
      !name.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !district.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      setFormError('कृपया नाव, मोबाईल नंबर, ई-मेल पत्ता, जिल्हा, विषय आणि आपला संदेश हे सर्व आवश्यक तपशील भरा.');
      return;
    }

    if (isUploadingPhoto) {
      setFormError('कृपया फोटो अपलोड पूर्ण होईपर्यंत थोडा वेळ थांबा.');
      return;
    }

    if (onSaveContact) {
      onSaveContact({
        id: `contact-${Date.now()}`,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        district: district.trim(),
        subject: subject.trim(),
        message: message.trim(),
        photo: photo || undefined,
        createdAt: new Date().toISOString()
      });
    }

    setSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setDistrict('');
    setSubject('');
    setMessage('');
    setPhoto('');
    setPhotoName('');
    setPhotoError('');
    if (photoInputRef.current) photoInputRef.current.value = '';
  };

  return (
    <div className="mss-theme-canvas pt-2.5 pb-5 sm:pt-5 sm:pb-12 text-[#3A0E1E]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 mb-3 sm:mb-6">
        <div className="mss-sapphire-showcase rounded-2xl p-3.5 sm:p-6 relative overflow-hidden">
          <MarathaMehraabCrest />
          <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#C2410C] block mt-2">
            थेट संवाद व मार्गदर्शन
          </span>
          <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] mt-0.5 sm:mt-1">
            मराठा सेवा संघ संपर्क व मार्गदर्शन दालन
          </h1>
          <p className="text-xs sm:text-base text-[#6B1D3A] mt-1 sm:mt-2 max-w-2xl leading-relaxed">
            मराठा सेवा संघ महाराष्ट्र राज्यच्या कार्यकर्त्यांच्या, सदस्यांच्या अडीअडचणी व संघटनात्मक मार्गदर्शनासाठी मध्यवर्ती कार्यालयाशी थेट संपर्क साधा.
          </p>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-2 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-6 items-start">
          {/* Left Column: Official Administrative Headquarters Information */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-5">
            <div className="mss-sapphire-showcase p-3.5 sm:p-7 rounded-2xl space-y-3 sm:space-y-4">
              <span className="text-xs sm:text-sm tracking-wide font-extrabold text-[#C2410C] block">
                मध्यवर्ती प्रशासकीय कार्यालय
              </span>
              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#3A0E1E] leading-tight">
                मराठा सेवा संघ महाराष्ट्र राज्य
              </h2>

              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-[#6B1D3A] pt-2.5 sm:pt-3 border-t border-[#F5CFC7]">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <div className="w-9 h-9 rounded-xl mss-icon-amber flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-[#3A0E1E] block text-sm sm:text-base mb-0.5">मुख्य कार्यालय पत्ता:</strong>
                    <span className="text-[#522434]">{ORG_DETAILS.officeAddress}</span>
                  </div>
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <strong className="text-[#3A0E1E] text-base sm:text-lg font-extrabold leading-snug">
                      तक्रार निवारण व समन्वय कक्ष:
                    </strong>
                  </div>
                  <div className="flex flex-col gap-2">
                    {ORG_DETAILS.directContacts.map((contact, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-2.5 sm:px-3.5 sm:py-3 rounded-xl bg-white/95 border border-[#F5CFC7] hover:border-[#EA580C] transition-colors flex items-center justify-between gap-2 sm:gap-3 shadow-2xs"
                      >
                        <div className="min-w-0">
                          <span className="text-[#3A0E1E] text-[15px] sm:text-base font-bold block leading-snug font-serifDevanagari">
                            {contact.name}
                          </span>
                          <span className="text-xs sm:text-sm text-[#C2410C] font-semibold block mt-0.5">
                            {contact.designation}
                          </span>
                        </div>
                        <a
                          href={`tel:${contact.phone}`}
                          className="shrink-0 inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg mss-btn-saffron font-mono text-xs sm:text-sm font-extrabold whitespace-nowrap"
                        >
                          <Phone className="w-3.5 h-3.5 shrink-0" />
                          <span>{contact.phone}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message / Suggestion Form */}
          <div className="lg:col-span-7 mss-glossy-card p-3.5 sm:p-7 rounded-2xl">
            <div className="w-10 h-[3.5px] rounded-full bg-gradient-to-r from-[#DB2777] to-[#EA580C] mb-2.5" />
            <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#3A0E1E] mb-1">
              आपला संदेश किंवा प्रश्न पाठवा
            </h2>
            <p className="text-sm sm:text-base text-[#7D4C5D] mb-3.5 sm:mb-5 leading-relaxed">
              मराठा सेवा संघाच्या कामकाजाबाबत सूचना, सामाजिक उपक्रम, सदस्यत्व किंवा मार्गदर्शनासाठी खालील फॉर्म भरा. मध्यवर्ती कार्यालयाकडून लवकरच संपर्क केला जाईल.
            </p>

            {submitted ? (
              <div className="p-4 sm:p-5 mss-glossy-emerald rounded-xl text-center space-y-2.5">
                <CheckCircle2 className="w-10 h-10 text-[#10945D] mx-auto" />
                <h3 className="font-serifDevanagari text-lg sm:text-xl font-extrabold text-[#3A0E1E]">
                  आपला संदेश यशस्वीपणे पाठवण्यात आला आहे!
                </h3>
                <p className="text-sm sm:text-base text-[#522434] leading-relaxed max-w-md mx-auto">
                  आपल्या संदेशाची नोंद घेण्यात आली असून मराठा सेवा संघ महाराष्ट्र राज्य कार्यालयाकडून लवकरच आपल्याशी संपर्क साधला जाईल. धन्यवाद!
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mss-btn-royal-blue font-bold text-sm px-5 py-2.5 rounded-xl mt-1.5 cursor-pointer"
                >
                  आणखी एक संदेश पाठवा
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 text-sm sm:text-base">
                {formError && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl font-semibold text-sm">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="font-bold text-[#3A0E1E] block mb-1">
                      आपले पूर्ण नाव <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="उदा. श्री. संतोष पाटील"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-2.5 bg-[#FFFBF9] border border-[#F5CFC7] rounded-xl focus:outline-none focus:border-[#DB2777] text-[#3A0E1E] text-sm sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-[#3A0E1E] block mb-1">
                      मोबाईल नंबर <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="10 अंकी मोबाईल"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-2.5 bg-[#FFFBF9] border border-[#F5CFC7] rounded-xl focus:outline-none focus:border-[#DB2777] text-[#3A0E1E] font-mono text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="font-bold text-[#3A0E1E] block mb-1">
                      ई-मेल पत्ता <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="example@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-2.5 bg-[#FFFBF9] border border-[#F5CFC7] rounded-xl focus:outline-none focus:border-[#DB2777] text-[#3A0E1E] font-mono text-sm sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-[#3A0E1E] block mb-1">
                      आपला जिल्हा <span className="text-[#EA580C]">*</span>
                    </label>
                    <select
                      required
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full p-2.5 bg-[#FFFBF9] border border-[#F5CFC7] rounded-xl focus:outline-none focus:border-[#DB2777] font-medium text-[#3A0E1E] text-sm sm:text-base"
                    >
                      <option value="">जिल्हा निवडा *</option>
                      {MAHARASHTRA_DISTRICTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-[#3A0E1E] block mb-1">
                    विषय <span className="text-[#EA580C]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="उदा. सभासदत्व, कक्ष सहभाग, किंवा संघटनात्मक सूचना"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full p-2.5 bg-[#FFFBF9] border border-[#F5CFC7] rounded-xl focus:outline-none focus:border-[#DB2777] text-[#3A0E1E] text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#3A0E1E] block mb-1">
                    आपला संदेश किंवा अडचण <span className="text-[#EA580C]">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="आपला सविस्तर संदेश येथे टाईप करा..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-2.5 bg-[#FFFBF9] border border-[#F5CFC7] rounded-xl focus:outline-none focus:border-[#DB2777] text-[#3A0E1E] resize-none text-sm sm:text-base"
                  />
                </div>

                {/* Photo Attachment (Max 3 MB) */}
                <div>
                  <label className="font-bold text-[#3A0E1E] flex items-center gap-1.5 mb-1">
                    <Paperclip className="w-4 h-4 text-[#BE185D]" />
                    <span>फोटो जोडा (ऐच्छिक, कमाल 3 MB)</span>
                  </label>
                  <div className="p-3 bg-[#FFFBF9] border border-dashed border-[#F9A8D4] rounded-xl space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                      <input
                        ref={photoInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        disabled={isUploadingPhoto}
                        className="w-full text-xs sm:text-sm text-[#522434] file:mr-3 file:py-1.5 file:px-3.5 file:rounded-lg file:border-0 file:text-xs sm:file:text-sm file:font-bold file:bg-[#BE185D] file:text-[#FEF3C7] hover:file:bg-[#9D174D] cursor-pointer"
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-[#7D4C5D]">
                      निवेदन, कागदपत्र किंवा संबंधित फोटो (3 MB पेक्षा कमी आकाराचा) येथे जोडू शकता.
                    </p>

                    {isUploadingPhoto && (
                      <div className="flex items-center gap-2 text-xs font-bold text-[#3A0E1E] bg-white border border-[#F5CFC7] rounded-lg px-3 py-2">
                        <RefreshCw className="w-4 h-4 animate-spin text-[#BE185D]" />
                        <span>फोटो तयार होत आहे...</span>
                      </div>
                    )}

                    {photoError && (
                      <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg font-bold text-xs sm:text-sm">
                        {photoError}
                      </div>
                    )}

                    {photo && !isUploadingPhoto && (
                      <div className="flex items-center justify-between gap-3 bg-white p-2.5 rounded-xl border border-[#F5CFC7]">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={photo}
                            alt="जोडलेला फोटो"
                            className="w-14 h-14 rounded-lg object-cover border border-[#F5CFC7] shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-xs sm:text-sm font-bold text-[#3A0E1E]">
                              <ImageIcon className="w-3.5 h-3.5 shrink-0 text-[#BE185D]" />
                              <span>फोटो जोडला गेला</span>
                            </div>
                            <p className="text-xs text-[#7D4C5D] truncate">{photoName || 'फोटो संलग्न'}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleClearPhoto}
                          className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-rose-700 hover:text-white bg-rose-50 hover:bg-rose-600 px-2.5 py-1.5 rounded-lg border border-rose-200 cursor-pointer transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>काढा</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isUploadingPhoto}
                  className="mss-btn-royal-blue disabled:opacity-60 font-bold px-6 py-2.5 rounded-xl text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#FDE68A]" />
                  <span>संदेश पाठवा</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Website Information Manager */}
        <div className="mt-4 sm:mt-8 pt-3 sm:pt-6 border-t border-[#F5CFC7]">
          <div className="mss-glossy-blue text-[#3A0E1E] rounded-2xl p-3.5 sm:p-7 relative overflow-hidden">
            <div className="w-12 h-[3.5px] rounded-full bg-gradient-to-r from-[#DB2777] via-[#EA580C] to-[#FBBF24] mb-3" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-center">
              <div className="lg:col-span-7 space-y-1.5 sm:space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[#BE185D] text-xs sm:text-sm font-bold">
                  <span className="w-7 h-7 rounded-lg mss-icon-blue flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </span>
                  <span>Website Information Manager · संकेतस्थळ कक्ष</span>
                </div>

                <h3 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#3A0E1E] tracking-tight">
                  संकेतस्थळ माहिती व्यवस्थापक
                </h3>

                <p className="text-sm sm:text-base text-[#522434] leading-relaxed font-normal">
                  संकेतस्थळावरील सामग्री, दुवे किंवा माहिती अद्ययावत किंवा अचूकतेबाबत काही सूचना अथवा तक्रारी असल्यास खालील तपशीलावर संपर्क साधावा.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="mss-glossy-card rounded-xl p-3 sm:p-5 space-y-2 sm:space-y-3">
                  <div className="space-y-2 text-sm sm:text-base">
                    <div className="flex items-start gap-2">
                      <span className="text-[#7D4C5D] font-semibold min-w-[70px]">नाव :</span>
                      <div className="flex-1">
                        <strong className="text-[#3A0E1E] font-extrabold text-[17px] sm:text-lg block leading-snug">
                          शिवश्री पुरुषोत्तम संदीपान जाधव
                        </strong>
                        <span className="text-[#BE185D] font-bold text-sm block mt-0.5 font-sans">
                          मराठा सेवा संघ - माहिती तंत्रज्ञान कक्ष
                        </span>
                      </div>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-[#7D4C5D] font-semibold min-w-[70px]">पद :</span>
                      <span className="text-[#3A0E1E] font-bold">संकेतस्थळ माहिती व्यवस्थापक</span>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-[#7D4C5D] font-semibold min-w-[70px]">विभाग :</span>
                      <span className="text-[#522434] font-medium">माहिती तंत्रज्ञान विभाग</span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-[#F5CFC7] flex items-center gap-2 flex-wrap">
                    <span className="text-[#7D4C5D] text-sm sm:text-base font-semibold">संपर्क ईमेल :</span>
                    <a
                      href="mailto:contact@marathasewasangh.org"
                      className="text-[#BE185D] hover:text-[#C2410C] font-mono font-bold text-base sm:text-lg tracking-wide break-all transition-colors"
                    >
                      contact@marathasewasangh.org
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
