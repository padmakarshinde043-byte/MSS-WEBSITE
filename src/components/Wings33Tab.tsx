import React, { useState, useMemo, useEffect } from 'react';
import { Layers, Search, Shield, Users, Phone, X, ArrowRight } from 'lucide-react';
import { WINGS_DETAILED_LIST, WingDetailItem } from '../data/marathaPortalData';
import { SambhajiBrigadeTab } from './SambhajiBrigadeTab';
import { JijauBrigadeTab } from './JijauBrigadeTab';
import { MarathaMehraabCrest } from './MarathaHeritageMotifs';

interface Wings33TabProps {
  setCurrentTab: (tab: string) => void;
  initialSubView?: 'all_wings' | 'sambhaji_brigade' | 'jijau_brigade';
}

const WING_CATEGORIES = [
  'सर्व',
  'युवा व महिला',
  'शिक्षण व साहित्य',
  'कृषी, उद्योग व सहकार',
  'न्याय, आरोग्य व समाजसेवा',
] as const;

export const Wings33Tab: React.FC<Wings33TabProps> = ({
  setCurrentTab,
  initialSubView = 'all_wings',
}) => {
  const [activeSubView, setActiveSubView] = useState<'all_wings' | 'sambhaji_brigade' | 'jijau_brigade'>(
    initialSubView
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('सर्व');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setActiveSubView(initialSubView);
  }, [initialSubView]);

  const filteredWings: WingDetailItem[] = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WINGS_DETAILED_LIST.filter((wing) => {
      const catMatch = selectedCategory === 'सर्व' || wing.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return [wing.name, wing.mission, wing.stateHeadTitle, wing.category]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="mss-theme-canvas pt-3 pb-8 sm:pt-5 sm:pb-12 text-[#1E293B]">
      {/* Top 33 Wings Banner + Prominent Sambhaji Brigade & Jijau Brigade Switcher Tiles */}
      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 mb-4 sm:mb-6 space-y-3 sm:space-y-4">
        <div className="mss-sapphire-showcase rounded-2xl p-4 sm:p-6">
          <MarathaMehraabCrest />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pt-2.5">
            <div>
              <span className="text-xs sm:text-sm font-bold text-[#1E40AF] tracking-wide block mb-1">
                संघटनात्मक विस्तार · 33 विशेष कक्ष
              </span>
              <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#1E293B] leading-tight">
                मराठा सेवा संघाचे 33 कक्ष (Wings)
              </h1>
              <p className="text-[13.5px] sm:text-[15.5px] text-[#475569] mt-1 max-w-2xl leading-relaxed">
                युवा, महिला, विद्यार्थी, शिक्षण, कृषी, उद्योजकता, न्यायदान व आरोग्य क्षेत्रात कार्यरत असलेल्या सर्व कक्षांची माहिती आणि प्रमुख ब्रिगेड्स.
              </p>
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#C2410C] font-mono tabular-nums shrink-0">
              एकूण सक्रिय कक्ष: 33 / 34
            </div>
          </div>

          {/* CRITICAL: Prominent Top 2 Brigade Tabs + All 33 Wings Tab */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 mt-4 pt-4 border-t border-[#FED7AA]/80">
            <button
              type="button"
              onClick={() => setActiveSubView('sambhaji_brigade')}
              className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                activeSubView === 'sambhaji_brigade'
                  ? 'bg-[#EA580C] text-white border-[#C2410C] shadow-sm'
                  : 'bg-white hover:bg-[#FFF7ED] text-[#1E293B] border-[#E2E8F0] hover:border-[#EA580C]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    activeSubView === 'sambhaji_brigade' ? 'bg-white/20 text-white' : 'mss-icon-amber'
                  }`}
                >
                  <Shield className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span
                    className={`block text-[11px] font-bold ${
                      activeSubView === 'sambhaji_brigade' ? 'text-orange-100' : 'text-[#C2410C]'
                    }`}
                  >
                    प्रमुख युवा कक्ष
                  </span>
                  <span className="font-serifDevanagari text-[16px] font-extrabold block truncate">
                    संभाजी ब्रिगेड
                  </span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setActiveSubView('jijau_brigade')}
              className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                activeSubView === 'jijau_brigade'
                  ? 'bg-[#1E40AF] text-white border-[#1E3A8A] shadow-sm'
                  : 'bg-white hover:bg-[#EFF6FF] text-[#1E293B] border-[#E2E8F0] hover:border-[#1E40AF]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    activeSubView === 'jijau_brigade' ? 'bg-white/20 text-white' : 'mss-icon-blue'
                  }`}
                >
                  <Users className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span
                    className={`block text-[11px] font-bold ${
                      activeSubView === 'jijau_brigade' ? 'text-blue-100' : 'text-[#1E40AF]'
                    }`}
                  >
                    प्रमुख महिला कक्ष
                  </span>
                  <span className="font-serifDevanagari text-[16px] font-extrabold block truncate">
                    जिजाऊ ब्रिगेड
                  </span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setActiveSubView('all_wings')}
              className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                activeSubView === 'all_wings'
                  ? 'bg-[#1E293B] text-white border-[#0F172A] shadow-sm'
                  : 'bg-white hover:bg-[#F8FAFC] text-[#1E293B] border-[#E2E8F0] hover:border-[#475569]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    activeSubView === 'all_wings' ? 'bg-white/20 text-white' : 'mss-icon-emerald'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span
                    className={`block text-[11px] font-bold ${
                      activeSubView === 'all_wings' ? 'text-slate-200' : 'text-[#475569]'
                    }`}
                  >
                    संपूर्ण यादी व कार्य
                  </span>
                  <span className="font-serifDevanagari text-[16px] font-extrabold block truncate">
                    सर्व 33 कक्ष पहा
                  </span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Inline Full Page Content Based on Selected Top Tile */}
      {activeSubView === 'sambhaji_brigade' && (
        <SambhajiBrigadeTab setCurrentTab={setCurrentTab} />
      )}

      {activeSubView === 'jijau_brigade' && (
        <JijauBrigadeTab setCurrentTab={setCurrentTab} />
      )}

      {activeSubView === 'all_wings' && (
        <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 space-y-4">
          {/* Search & Category Filter Bar */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-3.5 sm:p-5 shadow-2xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {WING_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#1E40AF] text-white border-[#1E3A8A]'
                          : 'bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#334155] border-[#E2E8F0]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="कक्ष किंवा कार्यानुसार शोधा..."
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#EA580C] rounded-lg pl-9 pr-8 py-2 text-sm text-[#1E293B] outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="शोध साफ करा"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1E293B] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Grid of All 33/34 Wings Cards */}
          {filteredWings.length === 0 ? (
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center text-[#475569] font-semibold">
              दिलेल्या शोधानुसार कोणताही कक्ष आढळला नाही.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {filteredWings.map((wing) => {
                const isSambhaji = wing.num === 2;
                const isJijau = wing.num === 1;
                return (
                  <article
                    key={wing.num}
                    className="bg-white border border-[#E2E8F0] hover:border-[#EA580C] rounded-xl p-4 flex flex-col justify-between gap-3 shadow-2xs transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[#1E40AF]">{wing.category}</span>
                        <span className="font-mono tabular-nums font-extrabold text-[#C2410C]">
                          कक्ष {String(wing.num).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="font-serifDevanagari text-[16.5px] sm:text-[17.5px] font-extrabold text-[#1E293B] leading-snug">
                        {wing.name}
                      </h3>

                      <p className="text-[13.5px] text-[#475569] leading-relaxed">
                        {wing.mission}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-[#E2E8F0] space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#334155] font-semibold truncate">
                          {wing.stateHeadTitle}
                        </span>
                        <span className="font-mono tabular-nums font-bold text-[#1E293B] inline-flex items-center gap-1 shrink-0 allow-copy select-text">
                          <Phone className="w-3 h-3 text-[#EA580C]" />
                          {wing.stateHeadContact}
                        </span>
                      </div>

                      {(isSambhaji || isJijau) && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveSubView(isSambhaji ? 'sambhaji_brigade' : 'jijau_brigade');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="w-full py-1.5 rounded-lg text-xs font-bold bg-[#FFF7ED] hover:bg-[#EA580C] text-[#C2410C] hover:text-white border border-[#FED7AA] transition-colors cursor-pointer"
                        >
                          संपूर्ण विशेष पान पहा →
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
