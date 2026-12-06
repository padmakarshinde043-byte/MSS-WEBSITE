import React from 'react';
import { Target, CheckCircle2, Clock, Scale, GraduationCap, Users, Megaphone, FileText, Award, ArrowRight, ShieldCheck } from 'lucide-react';
import { CORE_DEMANDS, ACTION_PLAN, MEMBER_BENEFITS } from '../data/mahasanghData';
import { toEnglishDigits } from '../utils/formatters';

interface ObjectivesTabProps {
  setCurrentTab: (tab: string) => void;
}

export const ObjectivesTab: React.FC<ObjectivesTabProps> = ({ setCurrentTab }) => {
  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scale':
        return <Scale className="w-5 h-5 text-amber-700" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-amber-700" />;
      case 'Users':
        return <Users className="w-5 h-5 text-amber-700" />;
      case 'Megaphone':
        return <Megaphone className="w-5 h-5 text-amber-700" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-amber-700" />;
      case 'Award':
        return <Award className="w-5 h-5 text-amber-700" />;
      default:
        return <Target className="w-5 h-5 text-amber-700" />;
    }
  };

  return (
    <div className="bg-slate-50 pt-3 pb-8 sm:pt-4 sm:pb-10 text-slate-800">
      {/* Page Header */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mb-4">
        <div className="border-b border-slate-200 pb-3">
          <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-amber-700">
            ध्येय व कृती आराखडा
          </span>
          <h1 className="font-serifDevanagari text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] mt-1">
            मराठा सेवा संघाची उद्दिष्टे, प्रमुख अभियाने व कृती आराखडा
          </h1>
          <p className="text-base text-slate-700 mt-2 max-w-3xl leading-relaxed">
            शिक्षण सत्ता, अर्थसत्ता, धर्मसत्ता, राजसत्ता व प्रचार-प्रसार माध्यम सत्ता या पंचसूत्रीच्या माध्यमातून समाजाची सर्वांगीण उन्नती साधणे.
          </p>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
        {/* Section 1: Major Campaigns Tracking Cards */}
        <section>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-amber-700" />
              <h2 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
                प्रमुख अभियाने व ध्येय पाठपुरावा
              </h2>
            </div>
            <span className="text-xs sm:text-sm text-slate-600 font-medium">
              एकूण: <strong className="font-mono text-[#0B2545]">{CORE_DEMANDS.length}</strong> प्रमुख अभियाने
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CORE_DEMANDS.map((demand, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-b from-white to-amber-50/30 p-5 sm:p-6 rounded-2xl border border-amber-300/60 shadow-md hover:shadow-xl hover:border-amber-500 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs sm:text-sm font-mono font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200">
                      अभियान #{idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      {demand.status}
                    </span>
                  </div>

                  <h3 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] leading-snug">
                    {demand.title}
                  </h3>

                  <p className="text-base text-slate-700 mt-2 leading-relaxed">
                    {demand.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm text-slate-600">
                  <span>मराठा सेवा संघ महाराष्ट्र राज्य</span>
                  <span className="text-amber-700 font-semibold">निरंतर कार्यरत</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Action Plan (कृती आराखडा) */}
        <section className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-xs">
          <div className="mb-5 pb-3 border-b border-slate-100">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-amber-700">
              टप्प्याटप्प्याने वाटचाल
            </span>
            <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
              मराठा सेवा संघाचा कृती आराखडा
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ACTION_PLAN.map((plan, idx) => (
              <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-xs sm:text-sm font-mono font-bold text-amber-800 block mb-1">
                    टप्पा #{plan.step}
                  </span>
                  <h4 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] mb-2">
                    {plan.phase}
                  </h4>
                  <p className="text-base text-slate-700 leading-relaxed mb-3">
                    {plan.desc}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-200 flex flex-wrap gap-1.5">
                  {plan.badges.map((b, bIdx) => (
                    <span key={bIdx} className="text-xs sm:text-sm bg-white border border-slate-200 text-slate-700 px-2 py-0.5 rounded font-medium">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Member Benefits (सदस्यत्वाचे फायदे) */}
        <section>
          <div className="mb-5 pb-3 border-b border-slate-200">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-amber-700">
              सभासदांना लाभ
            </span>
            <h3 className="font-serifDevanagari text-xl sm:text-2xl font-bold text-[#0B2545]">
              मराठा सेवा संघ सदस्यांना मिळणारे लाभ व सुविधा
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MEMBER_BENEFITS.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-xs hover:border-amber-500 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center mb-2.5">
                  {getBenefitIcon(benefit.icon)}
                </div>
                <h4 className="font-serifDevanagari text-lg sm:text-xl font-bold text-[#0B2545] mb-1.5">
                  {benefit.title}
                </h4>
                <p className="text-base text-slate-700 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
