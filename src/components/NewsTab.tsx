import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { X, Search, FileText, RefreshCw, ChevronRight, Megaphone, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { NewsItem, GovOrder, INITIAL_NEWS } from '../data/mahasanghData';
import { toEnglishDigits } from '../utils/formatters';
import { sortNewsDescending } from '../firebase';
import { optimizeCloudinaryImageUrl } from '../utils/imageOptimize';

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
    <div className="bg-[#FDFBF7] pt-2 pb-4 sm:pt-5 sm:pb-12 text-[#0F172A]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 mb-2.5 sm:mb-5">
        <div className="border-b border-[#E7E5E4] pb-2.5 sm:pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2.5 sm:gap-4">
          <div>
            <span className="text-[11px] sm:text-sm uppercase tracking-widest font-bold text-[#B45309]">
              संघटना प्रसिद्धी दालन
            </span>
            <h1 className="font-serifDevanagari text-xl sm:text-3xl md:text-4xl font-extrabold text-[#0F172A] mt-0.5 sm:mt-1">
              बातम्या व घडामोडी
            </h1>
            <p className="text-xs sm:text-base text-[#475569] mt-1 sm:mt-2 max-w-2xl leading-snug sm:leading-relaxed">
              मराठा सेवा संघ महाराष्ट्र राज्यच्या राज्यातील बैठका, अधिवेशने, जिजाऊ जन्मोत्सव सोहळा व संघटनात्मक घडामोडी.
            </p>
          </div>

          {/* Search Box & Refresh Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="बातमी किंवा शब्द शोधा..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs sm:text-sm pl-9 pr-3 py-1.5 sm:py-2 bg-white border border-[#E7E5E4] rounded-lg focus:outline-none focus:border-[#D97706] text-[#0F172A] placeholder:text-[#64748B] shadow-2xs"
              />
            </div>
            {onRefreshNews && (
              <button
                onClick={onRefreshNews}
                disabled={isRefreshing}
                className="p-1.5 sm:p-2 bg-white border border-[#E7E5E4] hover:bg-[#FDFBF7] text-[#0F172A] rounded-lg text-xs font-medium transition-colors disabled:opacity-50 shadow-2xs"
                title="ताजी माहिती लोड करा"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#B45309]' : ''}`} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1240px] mx-auto px-2 sm:px-6 space-y-3 sm:space-y-8">
        <section className="bg-white p-2.5 sm:p-7 rounded-xl sm:rounded-2xl border border-[#E7E5E4] shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4 pb-2.5 sm:pb-4 border-b border-[#E7E5E4]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#B45309] mb-0.5 sm:mb-1">
                <Megaphone className="w-3.5 h-3.5 text-[#B45309]" />
                <span>अधिकृत प्रसिद्धी</span>
              </div>
              <h2 className="font-serifDevanagari text-lg sm:text-2xl font-black text-[#0F172A] tracking-tight">
                संघटना बातम्या व घडामोडी
              </h2>
              <p className="text-xs sm:text-base text-[#475569] mt-0.5 sm:mt-1">
                मराठा सेवा संघ महाराष्ट्र राज्यच्या अधिकृत घोषणा, मेळावे, बैठका व राज्यस्तरीय संघटनात्मक घडामोडी.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 p-1 bg-[#FDFBF7] border border-[#E7E5E4] rounded-xl shrink-0">
              {section1Categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSec1Category(cat)}
                  className={`text-[11.5px] sm:text-sm font-bold px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg transition-all cursor-pointer ${
                    sec1Category === cat
                      ? 'bg-[#F97316] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2.5 sm:mt-5">
            {section1Items.length === 0 ? (
              <div className="p-4 sm:p-6 text-center text-[#475569] bg-[#FDFBF7] rounded-xl border border-dashed border-[#E7E5E4] text-sm sm:text-base">
                या वर्गात सध्या कोणतीही बातमी उपलब्ध नाही.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
                {section1Items.map((news, index) => {
                  const imgUrl = news.imageUrl || news.image;
                  const isPhotoOnly = !news.content || news.content.trim() === '';
                  return (
                    <article
                      key={news.id ? `${news.id}-${index}` : `news-s1-${index}`}
                      onClick={() => setSelectedNews(news)}
                      className="bg-white hover:bg-white rounded-xl border border-[#E7E5E4] hover:border-[#D97706] shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between overflow-hidden group"
                    >
                      <div>
                        {imgUrl && (
                          <div className="w-full h-36 sm:h-44 bg-[#0F172A]/5 relative overflow-hidden border-b border-[#E7E5E4]">
                            <img
                              src={optimizeCloudinaryImageUrl(imgUrl, 640)}
                              alt={news.title}
                              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                              loading="lazy"
                              decoding="async"
                            />
                            <div className="absolute top-2 right-2 bg-[#0F172A]/80 backdrop-blur-xs text-[#FDFBF7] text-[11px] font-bold px-2 py-0.5 rounded flex items-center gap-1 shadow-sm">
                              <ImageIcon className="w-3 h-3 text-[#B45309]" />
                              <span>छायाचित्र</span>
                            </div>
                          </div>
                        )}

                        <div className="p-2.5 sm:p-5">
                          <div className="flex items-center justify-between text-xs sm:text-sm text-[#475569] mb-1.5 sm:mb-2">
                            <span className="font-bold text-[#B45309] bg-[#FEF3C7]/60 border border-[#FDE68A] px-2 py-0.5 rounded">
                              {news.category}
                            </span>
                            <span className="font-mono text-[#475569]">{toEnglishDigits(news.date)}</span>
                          </div>

                          <h3 className="font-serifDevanagari text-base sm:text-xl font-bold text-[#0F172A] group-hover:text-[#B45309] transition-colors line-clamp-2 leading-snug">
                            {toEnglishDigits(news.title)}
                          </h3>

                          {news.summary && (
                            <p className="text-[13.5px] sm:text-base text-[#334155] mt-1 sm:mt-2 line-clamp-3 leading-snug sm:leading-relaxed">
                              {toEnglishDigits(news.summary)}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="px-2.5 py-2 sm:px-4 sm:py-2.5 bg-[#FDFBF7] group-hover:bg-[#FEF3C7]/60 border-t border-[#E7E5E4] flex items-center justify-between text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#B45309] transition-colors">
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
          className="mhs-modal-enter fixed inset-0 z-[120] bg-[#241003]/75 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] max-h-[90dvh] flex flex-col overflow-hidden relative border border-[#E7E5E4]">
            <div className="p-4 sm:p-5 bg-[#0F172A] text-white flex items-center justify-between shrink-0 shadow-md border-b border-[#D97706]/40">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-5 h-5 text-[#B45309] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#F6E3C5] truncate">
                  {selectedNews.category} · {toEnglishDigits(selectedNews.date)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="text-white bg-white/15 hover:bg-[#F97316] p-1.5 rounded-full transition-colors cursor-pointer shrink-0 ml-2"
                title="बंद करा"
                aria-label="बंद करा"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div ref={modalBodyRef} className="p-4 sm:p-6 overflow-y-auto overscroll-contain space-y-4 flex-1 bg-white">
              {(selectedNews.imageUrl || selectedNews.image) && (
                <div className="rounded-xl overflow-hidden border border-[#E7E5E4] bg-[#FDFBF7] shadow-xs">
                  <img
                    src={optimizeCloudinaryImageUrl(selectedNews.imageUrl || selectedNews.image, 1100)}
                    alt={selectedNews.title}
                    className="w-full max-h-[440px] object-contain mx-auto bg-[#FDFBF7]/60"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-2.5 bg-[#FDFBF7] border-t border-[#E7E5E4] flex items-center justify-between text-xs sm:text-sm text-[#0F172A]">
                    <span className="font-semibold text-[#475569] flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5 text-[#B45309]" />
                      <span>अधिकृत छायाचित्र</span>
                    </span>
                    <a
                      href={selectedNews.imageUrl || selectedNews.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B45309] hover:text-[#0F172A] font-bold underline flex items-center gap-1 text-xs sm:text-sm"
                    >
                      <span>मोठ्या आकारात पहा</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}

              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0F172A] leading-snug">
                {toEnglishDigits(selectedNews.title)}
              </h2>

              {selectedNews.summary && (
                <div className="p-3 bg-[#FEF3C7]/60 border border-[#FDE68A] rounded-lg text-sm sm:text-base font-semibold text-[#0F172A] leading-relaxed">
                  {toEnglishDigits(selectedNews.summary)}
                </div>
              )}

              {selectedNews.content && (
                <div className="text-base text-[#0F172A] leading-relaxed space-y-3 whitespace-pre-line font-normal">
                  {toEnglishDigits(selectedNews.content)}
                </div>
              )}
            </div>

            <div className="p-3.5 sm:p-4 bg-[#FDFBF7] border-t border-[#E7E5E4] flex items-center justify-between shrink-0">
              <span className="text-[11px] text-[#475569] font-mono truncate mr-2">
                {selectedNews.id}
              </span>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="bg-[#0F172A] hover:bg-[#F97316] text-white text-xs sm:text-sm font-bold px-5 py-2 rounded-lg shrink-0 cursor-pointer transition-colors"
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
