import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Camera, Film, Newspaper, MapPin, PlayCircle, X } from 'lucide-react';
import { GALLERY_PHOTOS, GALLERY_VIDEOS } from '../data/marathaPortalData';
import { NewsItem, GovOrder } from '../data/mahasanghData';
import { NewsTab } from './NewsTab';
import { MarathaMehraabCrest, MarathaSectionDivider } from './MarathaHeritageMotifs';

interface GalleryTabProps {
  newsList: NewsItem[];
  govOrders?: GovOrder[];
  selectedNews: NewsItem | null;
  setSelectedNews: (news: NewsItem | null) => void;
  onRefreshNews?: () => Promise<void>;
  isRefreshing?: boolean;
  initialSubTab?: 'photos' | 'videos' | 'press';
}

const PHOTO_CATEGORIES = [
  'सर्व',
  'जिजाऊ जन्मोत्सव',
  'अधिवेशने',
  'सामाजिक उपक्रम',
  'प्रबोधन व वारसा',
] as const;

export const GalleryTab: React.FC<GalleryTabProps> = ({
  newsList,
  govOrders,
  selectedNews,
  setSelectedNews,
  onRefreshNews,
  isRefreshing,
  initialSubTab = 'photos',
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'photos' | 'videos' | 'press'>(initialSubTab);
  const [photoCat, setPhotoCat] = useState<string>('सर्व');
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string; caption: string } | null>(
    null
  );

  useEffect(() => {
    setActiveSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    if (selectedNews) {
      setActiveSubTab('press');
    }
  }, [selectedNews]);

  const filteredPhotos = useMemo(() => {
    if (photoCat === 'सर्व') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === photoCat);
  }, [photoCat]);

  return (
    <div className="mss-theme-canvas pt-3 pb-8 sm:pt-5 sm:pb-12 text-[#1E293B]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 mb-4 sm:mb-6">
        <div className="mss-sapphire-showcase rounded-2xl p-4 sm:p-6">
          <MarathaMehraabCrest />
          <span className="text-xs sm:text-sm font-bold text-[#1E40AF] tracking-wide block mt-2.5 mb-1">
            छायाचित्रे, व्याख्याने व प्रसिद्धी दालन
          </span>
          <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#1E293B] leading-tight">
            गॅलरी — फोटो, व्हिडिओ व प्रसिद्धी पत्रके
          </h1>
          <p className="text-[14px] sm:text-base text-[#475569] mt-1.5 max-w-3xl leading-relaxed">
            राज्यस्तरीय अधिवेशने, 12 जानेवारी सिंदखेडराजा जिजाऊ जन्मोत्सव, शांततामय मोर्चे, व्याख्याने आणि वृत्तपत्र प्रसिद्धी पत्रकांचे संकलन.
          </p>

          {/* Interactive Sub-Navigation */}
          <div className="flex flex-wrap gap-2 mt-4 pt-3.5 border-t border-[#FED7AA]/80">
            <button
              type="button"
              onClick={() => setActiveSubTab('photos')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border cursor-pointer transition-colors ${
                activeSubTab === 'photos'
                  ? 'bg-[#EA580C] text-white border-[#C2410C]'
                  : 'bg-white text-[#1E293B] border-[#CBD5E1] hover:bg-[#FFF7ED]'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>फोटो गॅलरी</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSubTab('videos')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border cursor-pointer transition-colors ${
                activeSubTab === 'videos'
                  ? 'bg-[#1E40AF] text-white border-[#1E3A8A]'
                  : 'bg-white text-[#1E293B] border-[#CBD5E1] hover:bg-[#EFF6FF]'
              }`}
            >
              <Film className="w-4 h-4" />
              <span>व्हिडिओ व व्याख्याने</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSubTab('press')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border cursor-pointer transition-colors ${
                activeSubTab === 'press'
                  ? 'bg-[#1E293B] text-white border-[#0F172A]'
                  : 'bg-white text-[#1E293B] border-[#CBD5E1] hover:bg-[#F8FAFC]'
              }`}
            >
              <Newspaper className="w-4 h-4" />
              <span>प्रसिद्धी पत्रके व बातम्या</span>
            </button>
          </div>
        </div>
        <div className="mt-3 sm:mt-4">
          <MarathaSectionDivider />
        </div>
      </div>

      {/* Sub-view 1: Photo Gallery */}
      {activeSubTab === 'photos' && (
        <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {PHOTO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPhotoCat(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-bold border cursor-pointer transition-colors ${
                  photoCat === cat
                    ? 'bg-[#1E40AF] text-white border-[#1E3A8A]'
                    : 'bg-white text-[#334155] border-[#CBD5E1] hover:bg-[#EFF6FF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPhotos.map((item) => (
              <article
                key={item.id}
                onClick={() =>
                  setLightboxImg({ src: item.image, title: item.title, caption: item.caption })
                }
                className="bg-white border border-[#E2E8F0] hover:border-[#EA580C] rounded-xl overflow-hidden cursor-pointer shadow-2xs transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#F8FAFC] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-1.5 flex-1">
                  <div className="flex items-center justify-between text-xs text-[#64748B] font-semibold">
                    <span className="text-[#C2410C] font-bold">{item.category}</span>
                    <span>{item.date}</span>
                  </div>
                  <h2 className="font-serifDevanagari text-[16.5px] font-extrabold text-[#1E293B] leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-[13.5px] text-[#475569] leading-relaxed">{item.caption}</p>
                  <p className="text-xs font-semibold text-[#1E40AF] pt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#EA580C]" />
                    <span>{item.location}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Sub-view 2: Video & Lectures Gallery */}
      {activeSubTab === 'videos' && (
        <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GALLERY_VIDEOS.map((vid) => (
              <article
                key={vid.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 shadow-2xs space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1E40AF] font-bold">{vid.category}</span>
                    <span className="font-mono tabular-nums text-[#64748B]">{vid.duration}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl mss-icon-amber flex items-center justify-center shrink-0">
                      <PlayCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="font-serifDevanagari text-[17px] font-extrabold text-[#1E293B] leading-snug">
                        {vid.title}
                      </h2>
                      <p className="text-xs font-bold text-[#C2410C] mt-0.5">{vid.speaker}</p>
                    </div>
                  </div>
                  <p className="text-[14px] text-[#475569] leading-relaxed">{vid.summary}</p>
                </div>

                <div className="pt-2 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#334155] font-semibold">
                  <span>विषय: {vid.topics.join(' · ')}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Sub-view 3: Press Releases & News Clippings (Existing NewsTab Preserved) */}
      {activeSubTab === 'press' && (
        <NewsTab
          newsList={newsList}
          govOrders={govOrders}
          selectedNews={selectedNews}
          setSelectedNews={setSelectedNews}
          onRefreshNews={onRefreshNews}
          isRefreshing={isRefreshing}
          embedded
        />
      )}

      {/* Lightbox Modal */}
      {lightboxImg &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[130] bg-slate-950/90 flex items-center justify-center p-3 sm:p-6"
            onClick={() => setLightboxImg(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="fixed top-4 right-4 z-[140] bg-[#EA580C] hover:bg-[#C2410C] text-white px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>बंद करा</span>
            </button>
            <div
              className="max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[75vh] object-contain bg-slate-950 block"
              />
              <div className="p-4">
                <h3 className="font-serifDevanagari text-lg font-extrabold text-[#1E293B]">
                  {lightboxImg.title}
                </h3>
                <p className="text-sm text-[#475569] mt-1">{lightboxImg.caption}</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
