import React, { useState, useRef, useMemo } from 'react';
import {
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  Globe,
  Paperclip,
  X,
  Image as ImageIcon,
  RefreshCw,
  Building2,
  Search,
  Mail,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { ORG_DETAILS, MAHARASHTRA_DISTRICTS } from '../data/mahasanghData';
import { REGIONAL_OFFICES } from '../data/marathaPortalData';
import { STATIC_OFFICE_BEARER_GROUPS } from '../data/officeBearersDirectory';
import { uploadCompressedPhotoToCloudinaryOrFallback } from '../utils/cloudinary';
import { MarathaMehraabCrest, MarathaSectionDivider } from './MarathaHeritageMotifs';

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
  const [districtSearch, setDistrictSearch] = useState('');
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const districtContacts = useMemo(() => {
    const grp = STATIC_OFFICE_BEARER_GROUPS.find((g) => g.id === 'district_presidents');
    const list = grp ? grp.members : [];
    const q = districtSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter((m) =>
      [m.name, m.region || '', m.phone].join(' ').toLowerCase().includes(q)
    );
  }, [districtSearch]);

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
        createdAt: new Date().toISOString(),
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
    <div className="mss-theme-canvas pt-2.5 pb-6 sm:pt-5 sm:pb-12 text-[#1E293B]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 mb-3 sm:mb-6">
        <div className="mss-sapphire-showcase rounded-2xl p-3.5 sm:p-6 relative overflow-hidden">
          <MarathaMehraabCrest />
          <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#C2410C] block mt-2">
            थेट संवाद व मार्गदर्शन
          </span>
          <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#1E293B] mt-0.5 sm:mt-1">
            संपर्क व कार्यालय निर्देशिका
          </h1>
          <p className="text-xs sm:text-base text-[#475569] mt-1 sm:mt-2 max-w-2xl leading-relaxed">
            मध्यवर्ती राज्य कार्यालय (अकोला), विभागीय संपर्क केंद्रे, जिल्हानिहाय पदाधिकारी संपर्क, हेल्पलाईन व थेट निवेदन फॉर्म.
          </p>
        </div>
        <div className="mt-3 sm:mt-4">
          <MarathaSectionDivider />
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 space-y-5 sm:space-y-8">
        {/* Top Two Columns: HQ Details & Direct Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-6 items-start">
          {/* Left Column: Official Administrative Headquarters + Helpline + Map */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-5">
            <div className="mss-sapphire-showcase p-3.5 sm:p-6 rounded-2xl space-y-3 sm:space-y-4">
              <span className="text-xs sm:text-sm tracking-wide font-extrabold text-[#C2410C] block">
                मध्यवर्ती प्रशासकीय कार्यालय
              </span>
              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#1E293B] leading-tight">
                मराठा सेवा संघ महाराष्ट्र राज्य
              </h2>

              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-[#334155] pt-2.5 sm:pt-3 border-t border-[#E2E8F0]">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <div className="w-9 h-9 rounded-xl mss-icon-amber flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-[#1E293B] block text-sm sm:text-base mb-0.5">मुख्य कार्यालय पत्ता:</strong>
                    <span className="text-[#334155]">{ORG_DETAILS.officeAddress}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:gap-3">
                  <div className="w-9 h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-[#1E293B] block text-sm sm:text-base mb-0.5">अधिकृत ई-मेल व हेल्पलाईन:</strong>
                    <a
                      href="mailto:contact@marathasewasangh.org"
                      className="text-[#1E40AF] hover:text-[#EA580C] font-mono font-bold text-sm break-all"
                    >
                      contact@marathasewasangh.org
                    </a>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      सोमवार ते शनिवार · सकाळी 10:00 ते सायंकाळी 06:00
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <strong className="text-[#1E293B] text-base sm:text-lg font-extrabold leading-snug">
                      तक्रार निवारण व समन्वय कक्ष:
                    </strong>
                  </div>
                  <div className="flex flex-col gap-2">
                    {ORG_DETAILS.directContacts.map((contact, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-2.5 sm:px-3.5 sm:py-3 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#EA580C] transition-colors flex items-center justify-between gap-2 sm:gap-3 shadow-2xs"
                      >
                        <div className="min-w-0">
                          <span className="text-[#1E293B] text-[15px] sm:text-base font-bold block leading-snug font-serifDevanagari">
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

            {/* Interactive Location Map for Akola Central Office */}
            <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-2xs">
              <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-extrabold text-[#1E3A8A] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#EA580C]" />
                  <span>अकोला मध्यवर्ती कार्यालय नकाशा</span>
                </span>
                <a
                  href="https://www.openstreetmap.org/?mlat=20.7096&mlon=77.0029#map=15/20.7096/77.0029"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#1E40AF] hover:text-[#EA580C] inline-flex items-center gap-1"
                >
                  <span>मोठा नकाशा</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="aspect-[16/10] w-full bg-[#F8FAFC]">
                <iframe
                  title="मराठा सेवा संघ मध्यवर्ती कार्यालय अकोला नकाशा"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=76.985%2C20.695%2C77.025%2C20.725&layer=mapnik&marker=20.7096%2C77.0029"
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message / Suggestion Form */}
          <div className="lg:col-span-7 mss-glossy-card p-3.5 sm:p-7 rounded-2xl">
            <div className="w-10 h-[3.5px] rounded-full bg-gradient-to-r from-[#EA580C] to-[#1E40AF] mb-2.5" />
            <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#1E293B] mb-1">
              आपला संदेश किंवा प्रश्न पाठवा
            </h2>
            <p className="text-sm sm:text-base text-[#475569] mb-3.5 sm:mb-5 leading-relaxed">
              मराठा सेवा संघाच्या कामकाजाबाबत सूचना, सामाजिक उपक्रम, सदस्यत्व किंवा मार्गदर्शनासाठी खालील फॉर्म भरा. मध्यवर्ती कार्यालयाकडून लवकरच संपर्क केला जाईल.
            </p>

            {submitted ? (
              <div className="p-4 sm:p-5 mss-glossy-emerald rounded-xl text-center space-y-2.5">
                <CheckCircle2 className="w-10 h-10 text-[#059669] mx-auto" />
                <h3 className="font-serifDevanagari text-lg sm:text-xl font-extrabold text-[#1E293B]">
                  आपला संदेश यशस्वीपणे पाठवण्यात आला आहे!
                </h3>
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-md mx-auto">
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
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl font-semibold text-sm">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="font-bold text-[#1E293B] block mb-1">
                      आपले पूर्ण नाव <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="उदा. श्री. संतोष पाटील"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:outline-none focus:border-[#EA580C] text-[#1E293B] text-sm sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-[#1E293B] block mb-1">
                      मोबाईल नंबर <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="10 अंकी मोबाईल"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:outline-none focus:border-[#EA580C] text-[#1E293B] font-mono text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="font-bold text-[#1E293B] block mb-1">
                      ई-मेल पत्ता <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="example@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:outline-none focus:border-[#EA580C] text-[#1E293B] font-mono text-sm sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-[#1E293B] block mb-1">
                      आपला जिल्हा <span className="text-[#EA580C]">*</span>
                    </label>
                    <select
                      required
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:outline-none focus:border-[#EA580C] font-medium text-[#1E293B] text-sm sm:text-base"
                    >
                      <option value="">जिल्हा निवडा *</option>
                      {MAHARASHTRA_DISTRICTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-[#1E293B] block mb-1">
                    विषय <span className="text-[#EA580C]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="उदा. सभासदत्व, कक्ष सहभाग, किंवा संघटनात्मक सूचना"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:outline-none focus:border-[#EA580C] text-[#1E293B] text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#1E293B] block mb-1">
                    आपला संदेश किंवा अडचण <span className="text-[#EA580C]">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="आपला सविस्तर संदेश येथे टाईप करा..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:outline-none focus:border-[#EA580C] text-[#1E293B] resize-none text-sm sm:text-base"
                  />
                </div>

                {/* Photo Attachment (Max 3 MB) */}
                <div>
                  <label className="font-bold text-[#1E293B] flex items-center gap-1.5 mb-1">
                    <Paperclip className="w-4 h-4 text-[#1E40AF]" />
                    <span>फोटो जोडा (ऐच्छिक, कमाल 3 MB)</span>
                  </label>
                  <div className="p-3 bg-[#F8FAFC] border border-dashed border-[#93C5FD] rounded-xl space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                      <input
                        ref={photoInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        disabled={isUploadingPhoto}
                        className="w-full text-xs sm:text-sm text-[#334155] file:mr-3 file:py-1.5 file:px-3.5 file:rounded-lg file:border-0 file:text-xs sm:file:text-sm file:font-bold file:bg-[#1E40AF] file:text-white hover:file:bg-[#1E3A8A] cursor-pointer"
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      निवेदन, कागदपत्र किंवा संबंधित फोटो (3 MB पेक्षा कमी आकाराचा) येथे जोडू शकता.
                    </p>

                    {isUploadingPhoto && (
                      <div className="flex items-center gap-2 text-xs font-bold text-[#1E293B] bg-white border border-[#E2E8F0] rounded-lg px-3 py-2">
                        <RefreshCw className="w-4 h-4 animate-spin text-[#1E40AF]" />
                        <span>फोटो तयार होत आहे...</span>
                      </div>
                    )}

                    {photoError && (
                      <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 rounded-lg font-bold text-xs sm:text-sm">
                        {photoError}
                      </div>
                    )}

                    {photo && !isUploadingPhoto && (
                      <div className="flex items-center justify-between gap-3 bg-white p-2.5 rounded-xl border border-[#E2E8F0]">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={photo}
                            alt="जोडलेला फोटो"
                            className="w-14 h-14 rounded-lg object-cover border border-[#E2E8F0] shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-xs sm:text-sm font-bold text-[#1E293B]">
                              <ImageIcon className="w-3.5 h-3.5 shrink-0 text-[#1E40AF]" />
                              <span>फोटो जोडला गेला</span>
                            </div>
                            <p className="text-xs text-[#64748B] truncate">{photoName || 'फोटो संलग्न'}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleClearPhoto}
                          className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-red-700 hover:text-white bg-red-50 hover:bg-red-600 px-2.5 py-1.5 rounded-lg border border-red-200 cursor-pointer transition-colors"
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

        {/* Regional Centers (विभागीय व प्रादेशिक कार्यालये) */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-7 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
            <div className="w-10 h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#C2410C] block">राज्यभर कार्यरत केंद्रे</span>
              <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                प्रमुख प्रादेशिक व विभागीय कार्यालये
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {REGIONAL_OFFICES.map((office) => (
              <div key={office.title} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 space-y-2">
                <h3 className="font-serifDevanagari text-[16px] font-extrabold text-[#1E293B]">
                  {office.title}
                </h3>
                <p className="text-xs font-bold text-[#1E40AF]">{office.role}</p>
                <p className="text-[13px] text-[#475569] leading-snug flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#EA580C] shrink-0 mt-0.5" />
                  <span>{office.address}</span>
                </p>
                <p className="text-xs text-[#64748B] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                  <span>{office.hours}</span>
                </p>
                <p className="font-mono tabular-nums text-xs sm:text-[13px] font-extrabold text-[#C2410C] flex items-center gap-1.5 pt-1 allow-copy select-text">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>{office.phone}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* District Contact Locator (जिल्हानिहाय संपर्क केंद्र शोध) */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-7 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
            <div>
              <span className="text-xs font-bold text-[#1E40AF] block">जिल्हानिहाय संपर्क</span>
              <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                जिल्हाध्यक्ष व जिल्हा संपर्क केंद्र शोध
              </h2>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={districtSearch}
                onChange={(e) => setDistrictSearch(e.target.value)}
                placeholder="जिल्हा, शहर किंवा नाव शोधा..."
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#EA580C] rounded-xl pl-9 pr-8 py-2 text-sm text-[#1E293B] outline-none"
              />
              {districtSearch && (
                <button
                  type="button"
                  onClick={() => setDistrictSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
            {districtContacts.map((m) => (
              <div
                key={`${m.srNo}-${m.region}`}
                className="bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#EA580C] rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-xs font-bold text-[#C2410C] block">{m.region}</span>
                  <span className="font-serifDevanagari text-[15px] font-extrabold text-[#1E293B] block truncate">
                    {m.name}
                  </span>
                </div>
                <a
                  href={`tel:${m.phone}`}
                  className="shrink-0 font-mono tabular-nums text-xs sm:text-[13px] font-bold px-2.5 py-1.5 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#1E40AF] text-[#1E40AF] inline-flex items-center gap-1 allow-copy select-text"
                >
                  <Phone className="w-3 h-3" />
                  <span>{m.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Website Information Manager */}
        <div className="pt-1">
          <div className="mss-glossy-blue text-[#1E293B] rounded-2xl p-3.5 sm:p-7 relative overflow-hidden">
            <div className="w-12 h-[3.5px] rounded-full bg-gradient-to-r from-[#EA580C] via-[#1E40AF] to-[#F59E0B] mb-3" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-center">
              <div className="lg:col-span-7 space-y-1.5 sm:space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[#1E40AF] text-xs sm:text-sm font-bold">
                  <span className="w-7 h-7 rounded-lg mss-icon-blue flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </span>
                  <span>Website Information Manager · संकेतस्थळ कक्ष</span>
                </div>

                <h3 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#1E293B] tracking-tight">
                  संकेतस्थळ माहिती व्यवस्थापक
                </h3>

                <p className="text-sm sm:text-base text-[#334155] leading-relaxed font-normal">
                  संकेतस्थळावरील सामग्री, दुवे किंवा माहिती अद्ययावत किंवा अचूकतेबाबत काही सूचना अथवा तक्रारी असल्यास खालील तपशीलावर संपर्क साधावा.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="mss-glossy-card rounded-xl p-3 sm:p-5 space-y-2 sm:space-y-3">
                  <div className="space-y-2 text-sm sm:text-base">
                    <div className="flex items-start gap-2">
                      <span className="text-[#64748B] font-semibold min-w-[70px]">नाव :</span>
                      <div className="flex-1">
                        <strong className="text-[#1E293B] font-extrabold text-[17px] sm:text-lg block leading-snug">
                          शिवश्री पुरुषोत्तम संदीपान जाधव
                        </strong>
                        <span className="text-[#1E40AF] font-bold text-sm block mt-0.5 font-sans">
                          मराठा सेवा संघ - माहिती तंत्रज्ञान कक्ष
                        </span>
                      </div>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-[#64748B] font-semibold min-w-[70px]">पद :</span>
                      <span className="text-[#1E293B] font-bold">संकेतस्थळ माहिती व्यवस्थापक</span>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-[#64748B] font-semibold min-w-[70px]">विभाग :</span>
                      <span className="text-[#334155] font-medium">माहिती तंत्रज्ञान विभाग</span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-[#E2E8F0] flex items-center gap-2 flex-wrap">
                    <span className="text-[#64748B] text-sm sm:text-base font-semibold">संपर्क ईमेल :</span>
                    <a
                      href="mailto:contact@marathasewasangh.org"
                      className="text-[#1E40AF] hover:text-[#C2410C] font-mono font-bold text-base sm:text-lg tracking-wide break-all transition-colors"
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
