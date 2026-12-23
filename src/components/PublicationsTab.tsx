import React, { useState, useMemo } from 'react';
import { BookOpen, Calendar, Download, FileText, MapPin, Newspaper, Phone, Search, X } from 'lucide-react';
import {
  JIJAI_PRAKASHAN_INFO,
  JIJAI_PRAKASHAN_BOOKS,
  PERIODICALS_CATALOG,
  SHIV_DINDARSHIKA_INFO,
} from '../data/marathaPortalData';
import { MARATHA_SEVA_SANGH_PDF_URL } from '../data/mahasanghData';
import { MarathaMehraabCrest, MarathaSectionDivider } from './MarathaHeritageMotifs';
import marathaMargPubsImg from '../assets/images/maratha_marg_publications_1797994199567.jpg';

export const PublicationsTab: React.FC = () => {
  const [searchBook, setSearchBook] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('सर्व');

  const categories = useMemo(
    () => ['सर्व', ...Array.from(new Set(JIJAI_PRAKASHAN_BOOKS.map((b) => b.category)))],
    []
  );

  const filteredBooks = useMemo(() => {
    const q = searchBook.trim().toLowerCase();
    return JIJAI_PRAKASHAN_BOOKS.filter((book) => {
      const catOk = activeCategory === 'सर्व' || book.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return [book.title, book.author, book.summary, book.category].join(' ').toLowerCase().includes(q);
    });
  }, [searchBook, activeCategory]);

  const handlePrintDindarshikaGuide = () => {
    window.print();
  };

  return (
    <div className="mss-theme-canvas pt-3 pb-8 sm:pt-5 sm:pb-12 text-[#1E293B]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 mb-4 sm:mb-6">
        <div className="mss-sapphire-showcase rounded-2xl p-4 sm:p-6">
          <MarathaMehraabCrest />
          <span className="text-xs sm:text-sm font-bold text-[#1E40AF] tracking-wide block mt-2.5 mb-1">
            प्रचार व प्रसार माध्यम सत्ता · वैचारिक साहित्य दालन
          </span>
          <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#1E293B] leading-tight">
            प्रकाशन व साहित्य — जिजाई प्रकाशन व मराठा मार्ग
          </h1>
          <p className="text-[14px] sm:text-base text-[#475569] mt-1.5 max-w-3xl leading-relaxed">
            जिजाई प्रकाशन (पुणे) द्वारे प्रकाशित पुस्तके, 'मराठा मार्ग' मुखपत्र, 'जिजाऊ संदेश' नियतकालिक आणि 1990 पासून अखंड प्रकाशित होणारी वार्षिक शिव-दिनदर्शिका.
          </p>
        </div>
        <div className="mt-3 sm:mt-4">
          <MarathaSectionDivider />
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 space-y-5 sm:space-y-8">
        {/* 1. नियतकालिके (मराठा मार्ग, जिजाऊ संदेश व ई-दस्तऐवज) */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-2xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 bg-[#F8FAFC] min-h-[220px]">
              <img
                src={marathaMargPubsImg}
                alt="मराठा मार्ग मुखपत्र, जिजाऊ संदेश व शिव-दिनदर्शिका"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover min-h-[220px] block"
              />
            </div>

            <div className="lg:col-span-7 p-4 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
                  <Newspaper className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1E40AF] block">मुखपत्रे व ई-अंक</span>
                  <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                    नियतकालिके — मराठा मार्ग व जिजाऊ संदेश
                  </h2>
                </div>
              </div>

              <div className="space-y-3">
                {PERIODICALS_CATALOG.map((per) => (
                  <div key={per.id} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3.5 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#C2410C]">{per.since}</span>
                      <span className="text-[#64748B] font-semibold">{per.frequency}</span>
                    </div>
                    <h3 className="font-serifDevanagari text-[16.5px] font-extrabold text-[#1E293B]">
                      {per.title}
                    </h3>
                    <p className="text-[13.5px] text-[#475569] leading-relaxed">{per.desc}</p>
                    <p className="text-xs font-semibold text-[#1E40AF] pt-0.5">
                      {per.highlights.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={MARATHA_SEVA_SANGH_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mss-btn-saffron text-xs sm:text-sm font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1.5"
                >
                  <FileText className="w-4 h-4" />
                  <span>मराठा सेवा संघ अधिकृत माहिती पुस्तिका (PDF) पहा</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. जिजाई प्रकाशन पुस्तकांची यादी */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-7 shadow-2xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
            <div className="flex items-start gap-2.5">
              <div className="w-10 h-10 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#C2410C] block">अधिकृत ग्रंथ दालन</span>
                <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                  {JIJAI_PRAKASHAN_INFO.name} — निवडक पुस्तके
                </h2>
                <p className="text-[13.5px] text-[#475569] mt-0.5 max-w-2xl">
                  {JIJAI_PRAKASHAN_INFO.description}
                </p>
              </div>
            </div>

            <div className="relative w-full md:w-64 shrink-0">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchBook}
                onChange={(e) => setSearchBook(e.target.value)}
                placeholder="पुस्तक किंवा लेखक शोधा..."
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#EA580C] rounded-lg pl-9 pr-8 py-2 text-sm text-[#1E293B] outline-none"
              />
              {searchBook && (
                <button
                  type="button"
                  onClick={() => setSearchBook('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#EA580C] text-white border-[#C2410C]'
                    : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:bg-[#FFF7ED]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                className="bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1E40AF] rounded-xl p-4 flex flex-col justify-between gap-2 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#1E40AF]">{book.category}</span>
                    <span className="font-mono tabular-nums text-[#64748B]">{book.pages}</span>
                  </div>
                  <h3 className="font-serifDevanagari text-[16.5px] font-extrabold text-[#1E293B]">
                    {book.title}
                  </h3>
                  <p className="text-xs font-bold text-[#C2410C]">लेखक: {book.author}</p>
                  <p className="text-[13.5px] text-[#475569] leading-relaxed pt-1">{book.summary}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5 text-[13.5px] text-[#1E293B]">
              <p className="font-extrabold flex items-center gap-1.5 text-[#1E3A8A]">
                <MapPin className="w-4 h-4 text-[#EA580C]" />
                <span>{JIJAI_PRAKASHAN_INFO.address}</span>
              </p>
              <p className="font-mono tabular-nums text-xs sm:text-[13px] text-[#334155] flex items-center gap-1.5 allow-copy select-text">
                <Phone className="w-3.5 h-3.5 text-[#1E40AF]" />
                <span>{JIJAI_PRAKASHAN_INFO.phones} · {JIJAI_PRAKASHAN_INFO.email}</span>
              </p>
            </div>
          </div>
        </section>

        {/* 3. वार्षिक शिव-दिनदर्शिका */}
        <section className="mss-glossy-amber rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#C2410C]">
              <Calendar className="w-4 h-4" />
              <span>{SHIV_DINDARSHIKA_INFO.year}</span>
            </div>
            <h2 className="font-serifDevanagari text-lg sm:text-xl font-extrabold text-[#1E293B]">
              {SHIV_DINDARSHIKA_INFO.title}
            </h2>
            <ul className="space-y-1 text-[13.5px] text-[#334155]">
              {SHIV_DINDARSHIKA_INFO.features.map((f) => (
                <li key={f}>· {f}</li>
              ))}
            </ul>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrintDindarshikaGuide}
              className="mss-btn-royal-blue text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>दिनदर्शिका माहिती प्रिंट / सेव्ह करा</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
