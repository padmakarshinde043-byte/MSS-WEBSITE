import React, { useState, useMemo } from 'react';
import { BookOpen, MessageSquare, Send, CheckCircle2, User, Clock } from 'lucide-react';
import {
  BLOG_ARTICLES,
  INITIAL_QA_THREADS,
  BlogArticle,
  BlogQaItem,
} from '../data/marathaPortalData';
import { MarathaMehraabCrest, MarathaSectionDivider } from './MarathaHeritageMotifs';

const BLOG_QA_STORAGE_KEY = 'mss_blog_qa_threads_v1';

const ARTICLE_CATEGORIES = [
  'सर्व',
  'विचारधारा',
  'इतिहास',
  'कृषी व अर्थकारण',
  'शिक्षण व युवा',
] as const;

export const BlogTab: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('सर्व');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(BLOG_ARTICLES[0]);

  const [qaList, setQaList] = useState<BlogQaItem[]>(() => {
    try {
      const saved = localStorage.getItem(BLOG_QA_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {}
    return INITIAL_QA_THREADS;
  });

  const [authorName, setAuthorName] = useState('');
  const [district, setDistrict] = useState('');
  const [topic, setTopic] = useState('');
  const [questionOrComment, setQuestionOrComment] = useState('');
  const [submittedNote, setSubmittedNote] = useState(false);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'सर्व') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const handleSubmitQa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !questionOrComment.trim()) return;

    const today = new Date();
    const months = [
      'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून',
      'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर',
    ];
    const dateStr = `${String(today.getDate()).padStart(2, '0')} ${months[today.getMonth()]} ${today.getFullYear()}`;

    const newItem: BlogQaItem = {
      id: `qa-${Date.now()}`,
      authorName: authorName.trim(),
      district: district.trim() || 'महाराष्ट्र',
      topic: topic.trim() || 'वैचारिक चर्चा',
      questionOrComment: questionOrComment.trim(),
      createdAt: dateStr,
    };

    const nextList = [newItem, ...qaList];
    setQaList(nextList);
    try {
      localStorage.setItem(BLOG_QA_STORAGE_KEY, JSON.stringify(nextList));
    } catch {}

    setAuthorName('');
    setDistrict('');
    setTopic('');
    setQuestionOrComment('');
    setSubmittedNote(true);
    window.setTimeout(() => setSubmittedNote(false), 4000);
  };

  return (
    <div className="mss-theme-canvas pt-3 pb-8 sm:pt-5 sm:pb-12 text-[#1E293B]">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 mb-4 sm:mb-6">
        <div className="mss-sapphire-showcase rounded-2xl p-4 sm:p-6">
          <MarathaMehraabCrest />
          <span className="text-xs sm:text-sm font-bold text-[#C2410C] tracking-wide block mt-2.5 mb-1">
            विचारमंथन, इतिहास व समाजप्रबोधन
          </span>
          <h1 className="font-serifDevanagari text-xl sm:text-3xl font-extrabold text-[#1E293B] leading-tight">
            ब्लॉग व लेख — विचारवंतांचे चिंतन आणि वाचक प्रश्नोत्तरे
          </h1>
          <p className="text-[14px] sm:text-base text-[#475569] mt-1.5 max-w-3xl leading-relaxed">
            इतिहासकार, अभ्यासक व कार्यकर्त्यांचे विचारप्रवर्तक लेख वाचा आणि आपल्या प्रतिक्रिया किंवा प्रश्न नोंदवा.
          </p>
        </div>
        <div className="mt-3 sm:mt-4">
          <MarathaSectionDivider />
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-2.5 sm:px-6 space-y-6">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-1.5">
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-[13.5px] font-bold border cursor-pointer transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#EA580C] text-white border-[#C2410C]'
                  : 'bg-white text-[#334155] border-[#CBD5E1] hover:bg-[#FFF7ED]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Split: List + Full Reader Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-3">
            {filteredArticles.map((art) => {
              const isSelected = activeArticle?.id === art.id;
              return (
                <article
                  key={art.id}
                  onClick={() => setActiveArticle(art)}
                  className={`p-4 rounded-xl border cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#FFF7ED] border-[#EA580C] shadow-xs'
                      : 'bg-white border-[#E2E8F0] hover:border-[#1E40AF]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-[#64748B] font-semibold">
                    <span className="text-[#1E40AF] font-bold">{art.category}</span>
                    <span>{art.date}</span>
                  </div>
                  <h2 className="font-serifDevanagari text-[16.5px] font-extrabold text-[#1E293B] mt-1 leading-snug">
                    {art.title}
                  </h2>
                  <p className="text-xs font-bold text-[#C2410C] mt-1">{art.author}</p>
                  <p className="text-[13.5px] text-[#475569] mt-1.5 line-clamp-2 leading-relaxed">
                    {art.excerpt}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            {activeArticle && (
              <article className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-8 shadow-2xs space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#64748B] pb-3 border-b border-[#E2E8F0]">
                  <span className="text-[#1E40AF]">{activeArticle.category}</span>
                  <span>·</span>
                  <span>{activeArticle.date}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#EA580C]" />
                    {activeArticle.readTime}
                  </span>
                </div>

                <h2 className="font-serifDevanagari text-xl sm:text-2xl font-extrabold text-[#1E293B] leading-snug">
                  {activeArticle.title}
                </h2>

                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#C2410C]">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>
                    {activeArticle.author} ({activeArticle.authorRole})
                  </span>
                </div>

                <div className="space-y-4 pt-2 text-[15px] sm:text-[16px] text-[#334155] leading-relaxed max-w-prose">
                  <p className="font-semibold text-[#1E293B]">{activeArticle.excerpt}</p>
                  {activeArticle.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </article>
            )}
          </div>
        </div>

        {/* Reader Comments & Q&A Section */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-7 shadow-2xs space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
            <div className="w-10 h-10 rounded-xl mss-icon-blue flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#1E40AF] block">संवादात्मक चर्चा मंच</span>
              <h2 className="font-serifDevanagari text-lg sm:text-2xl font-extrabold text-[#1E293B]">
                वाचकांच्या प्रतिक्रिया व प्रश्नोत्तरे (Q&amp;A)
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Submit Comment / Question Form */}
            <form
              onSubmit={handleSubmitQa}
              className="lg:col-span-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 space-y-3"
            >
              <h3 className="font-serifDevanagari text-base font-extrabold text-[#1E293B]">
                आपली प्रतिक्रिया किंवा प्रश्न नोंदवा
              </h3>

              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">पूर्ण नाव *</label>
                <input
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="उदा. श्री. संदीप पाटील"
                  className="w-full bg-white border border-[#CBD5E1] focus:border-[#EA580C] rounded-lg px-3 py-2 text-sm text-[#1E293B] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">जिल्हा / गाव</label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="उदा. पुणे"
                    className="w-full bg-white border border-[#CBD5E1] focus:border-[#EA580C] rounded-lg px-3 py-2 text-sm text-[#1E293B] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">विषय</label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="उदा. शिवधर्म / शिक्षण"
                    className="w-full bg-white border border-[#CBD5E1] focus:border-[#EA580C] rounded-lg px-3 py-2 text-sm text-[#1E293B] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  प्रतिक्रिया किंवा प्रश्न *
                </label>
                <textarea
                  required
                  rows={3}
                  value={questionOrComment}
                  onChange={(e) => setQuestionOrComment(e.target.value)}
                  placeholder="लेखाबद्दल आपले विचार किंवा प्रश्न येथे लिहा..."
                  className="w-full bg-white border border-[#CBD5E1] focus:border-[#EA580C] rounded-lg px-3 py-2 text-sm text-[#1E293B] outline-none"
                />
              </div>

              {submittedNote && (
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E40AF] bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-2 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>आपली प्रतिक्रिया यशस्वीरित्या जोडली गेली आहे.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full mss-btn-saffron font-bold text-sm py-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>प्रतिक्रिया सबमिट करा</span>
              </button>
            </form>

            {/* Existing Q&A Threads */}
            <div className="lg:col-span-7 space-y-3">
              {qaList.map((qa) => (
                <div key={qa.id} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-extrabold text-[#1E293B] inline-flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#EA580C]" />
                      {qa.authorName} · {qa.district}
                    </span>
                    <span className="text-[#64748B] font-semibold">
                      {qa.topic} · {qa.createdAt}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#334155] leading-relaxed">{qa.questionOrComment}</p>
                  {qa.officialReply && (
                    <div className="bg-white border border-[#BFDBFE] rounded-lg p-3 text-[13.5px] text-[#1E3A8A]">
                      <strong className="block text-xs text-[#1E40AF] mb-0.5">अधिकृत उत्तर:</strong>
                      {qa.officialReply}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
