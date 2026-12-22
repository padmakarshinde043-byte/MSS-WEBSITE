import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { X, Search, FileText, RefreshCw, ChevronRight, Megaphone, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { NewsItem, GovOrder, INITIAL_NEWS } from '../data/mahasanghData';
import { toEnglishDigits } from '../utils/formatters';
import { sortNewsDescending } from '../firebase';
import { optimizeCloudinaryImageUrl } from '../utils/imageOptimize';
import { MarathaMehraabCrest } from './MarathaHeritageMotifs';

interface NewsTabProps {
  mode?: 'news';
  newsList: NewsItem[];
  govOrders?: GovOrder[];
  selectedNews: NewsItem | null;
  setSelectedNews: (news: NewsItem | null) => void;
  onRefreshNews?: () => Promise<void>;
  isRefreshing?: boolean;
}

export const NewsTab: React.FC<NewsTabProps> = ({
  newsList,
  selectedNews,
  setSelectedNews,
  onRefreshNews,
  isRefreshing,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const modalBodyRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!selectedNews) return;
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedNews(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedNews, setSelectedNews]);

  const section1Categories = ['सर्व', 'अधिकृत घोषणा', 'अधिकृत वृत्त', 'संघटना घडामोडी', 'संघटना वृत्त', 'अभिनंदन', 'टॅगलाईन फोटो'];
  const [sec1Category, setSec1Category] = useState('सर्व');

  const safeNewsList = useMemo(() => {
    const raw = newsList && newsList.length > 0 ? newsList : INITIAL_NEWS;
    return sortNewsDescending(raw);
  }, [newsList]);

  const section1Items = safeNewsList.filter((item) => {
    if (!item) return false;
    if (item.category === 'शासन निर्णय') return false;

    const matchesCat = sec1Category === 'सर्व' || item.category === sec1Category;
    const term = (searchTerm || '').trim().toLowerCase();
    if (!term) return matchesCat;

    const title = (item.title || '').toLowerCase();
    const summary = (item.summary || '').toLowerCase();
    const content = (item.content || '').toLowerCase();
    return matchesCat && (title.includes(term) || summary.includes(term) || content.includes(term));
  });

  return (
    <div className="mss-theme-canvas pt-2.5 pb-5 sm:pt-5 sm:pb-12 text-[#3A0E1E]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 mb-3 sm:mb-6">
        <div className="mss-sapphire-showcase rounded-2xl p-3.5 sm:p-6 relative overflow-hidden">
          <MarathaMehraabCrest />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 pt-2">
            <div>
              <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#C2410C]">
                संघटना प्रसिद्धी दालन
              </span>
              <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#3A0E1E] mt-0.5 sm:mt-1">
                बातम्या व घडामोडी
              </h1>
              <p className="text-xs sm:text-base text-[#6B1D3A] mt-1 sm:mt-2 max-w-2xl leading-snug sm:leading-relaxed">
                मराठा सेवा संघ महाराष्ट्र राज्यच्या राज्यातील बैठका, अधिवेशने, जिजाऊ जन्मोत्सव सोहळा व संघटनात्मक घडामोडी.
              </p>
            </div>

            {/* Search Box & Refresh Button */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-[#BE185D] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="बातमी किंवा शब्द शोधा..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-sm pl-9 pr-3 py-2 bg-white border border-[#F5CFC7] rounded-xl focus:outline-none focus:border-[#EA580C] text-[#3A0E1E] placeholder:text-[#7D4C5D] shadow-xs"
                />
              </div>
              {onRefreshNews && (
                <button
                  onClick={onRefreshNews}
                  disabled={isRefreshing}
                  className="p-2.5 bg-white border border-[#F5CFC7] hover:bg-[#FFF7F2] text-[#3A0E1E] rounded-xl text-xs font-semibold transition-colors disabled:opacity-50 shadow-xs cursor-pointer"
                  title="ताजी माहिती लोड करा"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#BE185D]' : 'text-[#BE185D]'}`} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 space-y-3 sm:space-y-8">
        <section className="mss-glossy-card p-3 sm:p-7 rounded-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4 pb-3 sm:pb-4 border-b border-[#F5CFC7]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#BE185D] mb-1">
                <Megaphone className="w-3.5 h-3.5 text-[#BE185D]" />
                <span>अधिकृत प्रसिद्धी</span>
              </div>
              <h2 className="font-serifDevanagari text-lg sm:text-2xl font-black text-[#3A0E1E] tracking-tight">
                संघटना बातम्या व घडामोडी
              </h2>
              <p className="text-xs sm:text-base text-[#7D4C5D] mt-0.5 sm:mt-1">
                मराठा सेवा संघ महाराष्ट्र राज्यच्या अधिकृत घोषणा, मेळावे, बैठका व राज्यस्तरीय संघटनात्मक घडामोडी.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFF7F2] border border-[#F5CFC7] rounded-xl shrink-0">
              {section1Categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSec1Category(cat)}
                  className={`text-xs sm:text-sm font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    sec1Category === cat
                      ? 'bg-gradient-to-b from-[#FED7AA] to-[#FB923C] text-[#3A0E1E] shadow-xs'
                      : 'text-[#6B1D3A] hover:text-[#3A0E1E] hover:bg-white/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 sm:mt-5">
            {section1Items.length === 0 ? (
              <div className="p-5 sm:p-6 text-center text-[#7D4C5D] mss-glossy-blue rounded-xl border border-dashed border-[#F5CFC7] text-sm sm:text-base">
                या वर्गात सध्या कोणतीही बातमी उपलब्ध नाही.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
                {section1Items.map((news, index) => {
                  const imgUrl = news.imageUrl || news.image;
                  const isPhotoOnly = !news.content || news.content.trim() === '';
                  return (
                    <article
                      key={news.id ? `${news.id}-${index}` : `news-s1-${index}`}
                      onClick={() => setSelectedNews(news)}
                      className="mss-glossy-card hover:border-[#DB2777] rounded-2xl transition-all cursor-pointer flex flex-col justify-between overflow-hidden group"
                    >
                      <div>
                        {imgUrl && (
                          <div className="w-full h-36 sm:h-44 bg-[#FFF7F2] relative overflow-hidden border-b border-[#F5CFC7]">
                            <img
                              src={optimizeCloudinaryImageUrl(imgUrl, 640)}
                              alt={news.title}
                              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                              loading="lazy"
                              decoding="async"
                            />
                            <div className="absolute top-2 right-2 bg-white/95 text-[#3A0E1E] text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-[#F5CFC7] flex items-center gap-1 shadow-sm">
                              <ImageIcon className="w-3 h-3 text-[#EA580C]" />
                              <span>छायाचित्र</span>
                            </div>
                          </div>
                        )}

                        <div className="p-3 sm:p-5">
                          <div className="w-9 h-[3.5px] rounded-full bg-gradient-to-r from-[#DB2777] to-[#EA580C] mb-2" />
                          <div className="flex items-center justify-between text-xs sm:text-sm text-[#7D4C5D] mb-1.5 sm:mb-2">
                            <span className="font-bold text-[#BE185D] bg-[#FDF2F8] border border-[#F9A8D4] px-2.5 py-0.5 rounded-md">
                              {news.category}
                            </span>
                            <span className="font-mono text-[#7D4C5D] font-semibold">{toEnglishDigits(news.date)}</span>
                          </div>

                          <h3 className="font-serifDevanagari text-[17px] sm:text-xl font-extrabold text-[#3A0E1E] group-hover:text-[#BE185D] transition-colors line-clamp-2 leading-snug">
                            {toEnglishDigits(news.title)}
                          </h3>

                          {news.summary && (
                            <p className="text-[14.5px] sm:text-base text-[#522434] mt-1.5 sm:mt-2 line-clamp-3 leading-snug sm:leading-relaxed">
                              {toEnglishDigits(news.summary)}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="px-3 py-2.5 sm:px-4 sm:py-3 bg-[#FFF7F2] group-hover:bg-[#FCE7F3] border-t border-[#F5CFC7] flex items-center justify-between text-xs sm:text-sm font-extrabold text-[#3A0E1E] group-hover:text-[#BE185D] transition-colors">
                        <span>{isPhotoOnly ? 'छायाचित्र पहा' : 'सविस्तर वाचा'}</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Read News / View Photo Modal */}
      {selectedNews && typeof document !== 'undefined' && createPortal(
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedNews(null);
          }}
          className="mhs-modal-enter fixed inset-0 z-[120] bg-[#3A0E1E]/80 flex items-center justify-center p-2.5 sm:p-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] max-h-[90dvh] flex flex-col overflow-hidden relative border border-[#F5CFC7]">
            <div className="p-4 sm:p-5 mss-sapphire-showcase border-0 border-b border-[#F5CFC7] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-5 h-5 text-[#EA580C] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-[#3A0E1E] truncate">
                  {selectedNews.category} · {toEnglishDigits(selectedNews.date)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="text-[#3A0E1E] bg-white/85 hover:bg-[#EA580C] hover:text-white border border-[#F5CFC7] p-1.5 rounded-full transition-colors cursor-pointer shrink-0 ml-2"
                title="बंद करा"
                aria-label="बंद करा"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div ref={modalBodyRef} className="p-4 sm:p-6 overflow-y-auto overscroll-contain space-y-4 flex-1 bg-white">
              {(selectedNews.imageUrl || selectedNews.image) && (
                <div className="rounded-xl overflow-hidden border border-[#F5CFC7] bg-[#FFF7F2] shadow-xs">
                  <img
                    src={optimizeCloudinaryImageUrl(selectedNews.imageUrl || selectedNews.image, 1100)}
                    alt={selectedNews.title}
                    className="w-full max-h-[440px] object-contain mx-auto bg-[#FFF7F2]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-2.5 bg-[#FFF7F2] border-t border-[#F5CFC7] flex items-center justify-between text-xs sm:text-sm text-[#3A0E1E]">
                    <span className="font-semibold text-[#7D4C5D] flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5 text-[#BE185D]" />
                      <span>अधिकृत छायाचित्र</span>
                    </span>
                    <a
                      href={selectedNews.imageUrl || selectedNews.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#BE185D] hover:text-[#3A0E1E] font-bold underline flex items-center gap-1 text-xs sm:text-sm"
                    >
                      <span>मोठ्या आकारात पहा</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}

              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#3A0E1E] leading-snug">
                {toEnglishDigits(selectedNews.title)}
              </h2>

              {selectedNews.summary && (
                <div className="p-3 mss-glossy-amber rounded-xl text-[15px] sm:text-base font-semibold text-[#3A0E1E] leading-relaxed">
                  {toEnglishDigits(selectedNews.summary)}
                </div>
              )}

              {selectedNews.content && (
                <div className="text-base text-[#522434] leading-relaxed space-y-3 whitespace-pre-line font-normal">
                  {toEnglishDigits(selectedNews.content)}
                </div>
              )}
            </div>

            <div className="p-3.5 sm:p-4 bg-[#FFF7F2] border-t border-[#F5CFC7] flex items-center justify-between shrink-0">
              <span className="text-xs text-[#7D4C5D] font-mono truncate mr-2">
                {selectedNews.id}
              </span>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="mss-btn-royal-blue text-xs sm:text-sm font-bold px-5 py-2 rounded-xl shrink-0 cursor-pointer"
              >
                बंद करा
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
