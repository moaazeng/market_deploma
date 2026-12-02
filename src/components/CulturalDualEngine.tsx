import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { culturalDealComparisons, egyptianCulturalTenets } from '../data/culturalSalesData';
import { TiltGlassCard, WordReveal, StaggerItem } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  Globe2,
  Handshake,
  HeartHandshake,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface CulturalDualEngineProps {
  lang: Language;
}

export const CulturalDualEngine: React.FC<CulturalDualEngineProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(0);

  const currentScenario = culturalDealComparisons[selectedScenarioIndex];

  return (
    <div className="space-y-8">
      {/* Bright Hero Banner */}
      <TiltGlassCard
        maxTilt={2}
        glowColor="rgba(245, 158, 11, 0.15)"
        className="bg-gradient-to-br from-white/95 via-amber-50/75 to-sky-50/90 border border-amber-200 rounded-2xl p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-800 mb-1">
              <Globe2 className="w-4 h-4 text-amber-600" />
              <span>{isAr ? 'منظومة إدارة المبيعات العابرة للثقافات' : 'CROSS-CULTURAL SALES MANAGEMENT FRAMEWORK'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              <WordReveal
                text={
                  isAr
                    ? 'قسم السوق الدولي ضد خصوصية الثقافة المصرية والعربية'
                    : 'International Enterprise vs. Egyptian Cultural Sales Mastery'
                }
              />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
              {isAr
                ? 'كيف تبهر مجالس إدارات الشركات العالمية في نيويورك ولندن، وفي نفس الوقت تملك مفاتيح قلوب كبار رجال الأعمال في مصر والخليج عبر الأصول وشراء الخاطر والكلمة شرف.'
                : 'How to command executive respect in London and New York with data precision, while simultaneously winning the hearts and vaults of Middle Eastern tycoons through Al-Osool, honor, and relational respect.'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-3.5 py-2 rounded-xl bg-white/95 border border-blue-200 text-center shadow-xs">
              <span className="block text-xs font-black text-blue-700 font-mono">GLOBAL B2B</span>
              <span className="text-[10px] text-slate-500 font-medium">{isAr ? 'عقود · حوكمة · عائد' : 'Data & Governance'}</span>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-white/95 border border-amber-200 text-center shadow-xs">
              <span className="block text-xs font-black text-amber-700 font-mono">EGYPTIAN SOUL</span>
              <span className="text-[10px] text-slate-500 font-medium">{isAr ? 'أصول · واجب · رجولة' : 'Al-Osool & Honor'}</span>
            </div>
          </div>
        </div>
      </TiltGlassCard>

      {/* Scenario Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {culturalDealComparisons.map((scen, idx) => {
          const isActive = idx === selectedScenarioIndex;
          return (
            <button
              key={scen.id}
              onClick={() => setSelectedScenarioIndex(idx)}
              className={`p-3.5 rounded-xl border text-left rtl:text-right transition-all flex items-center justify-between ${
                isActive
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800'
              }`}
            >
              <div>
                <span className={`text-[10px] font-mono block mb-0.5 ${isActive ? 'text-sky-100' : 'text-slate-500'}`}>
                  {isAr ? `سيناريو المقارنة #${idx + 1}` : `SCENARIO #${idx + 1}`}
                </span>
                <span className="text-xs font-bold block">
                  {isAr ? scen.scenarioNameAr : scen.scenarioName}
                </span>
              </div>
              <Handshake className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
            </button>
          );
        })}
      </div>

      {/* Side-by-Side Dual Matrix View */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScenario.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
        <div className="bg-white border border-blue-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-blue-100 pb-3">
            <div className="flex items-center gap-2.5">
              <Globe2 className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="text-base font-black text-slate-900">
                  {isAr ? 'المنهجية الدولية (Global Enterprise)' : 'Global Enterprise B2B Framework'}
                </h3>
                <p className="text-[11px] text-blue-700 font-medium">
                  {isAr ? 'الشركات متعددة الجنسيات · نيويورك · لندن · سنغافورة' : 'Fortune 500 · Cross-Border Procurement · US/EU Standards'}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono font-bold text-blue-700">LOW CONTEXT</span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">
              {isAr ? 'العقلية الحاكمة:' : 'Dominant Mindset:'}
            </span>
            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              {isAr ? currentScenario.internationalApproach.mindsetAr : currentScenario.internationalApproach.mindset}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-blue-700 uppercase font-bold">
              {isAr ? 'الافتتاحية والحديث الأولي:' : 'Opening Line & Framing:'}
            </span>
            <div className="bg-sky-50/70 p-3.5 rounded-xl border border-sky-200 font-mono text-xs text-blue-950">
              "{isAr ? currentScenario.internationalApproach.openingLineAr : currentScenario.internationalApproach.openingLine}"
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-amber-800 uppercase font-bold">
              {isAr ? 'معالجة الاعتراضات والتفاوض:' : 'Objection & Price Negotiation:'}
            </span>
            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              {isAr ? currentScenario.internationalApproach.objectionHandlingAr : currentScenario.internationalApproach.objectionHandling}
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-3.5 rounded-xl text-xs text-blue-950 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block text-blue-900">{isAr ? 'القاعدة الذهبية الصارمة:' : 'The Golden Rule:'}</span>
              <span>{isAr ? currentScenario.internationalApproach.criticalRuleAr : currentScenario.internationalApproach.criticalRule}</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-amber-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-amber-100 pb-3">
            <div className="flex items-center gap-2.5">
              <HeartHandshake className="w-5 h-5 text-amber-600" />
              <div>
                <h3 className="text-base font-black text-slate-900">
                  {isAr ? 'المنهجية المصرية والعربية (الأصول)' : 'Egyptian & MENA Cultural Framework'}
                </h3>
                <p className="text-[11px] text-amber-800 font-medium">
                  {isAr ? 'الأصول والواجب · كبار العائلات · كلمة شرف · شراء الخاطر' : 'High-Context Relational Trust · Family Governance · Honor'}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono font-bold text-amber-800">HIGH CONTEXT</span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">
              {isAr ? 'العقلية الحاكمة في السوق المصري:' : 'Dominant Mindset in Egypt:'}
            </span>
            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              {isAr ? currentScenario.egyptianApproach.mindsetAr : currentScenario.egyptianApproach.mindset}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-amber-800 uppercase font-bold">
              {isAr ? 'صيغة الكلام المصري الأصيل (الافتتاحية):' : 'Authentic Egyptian Opening Script:'}
            </span>
            <div className="bg-amber-50/80 p-3.5 rounded-xl border border-amber-200 font-sans text-xs text-amber-950 leading-relaxed font-semibold">
              "{isAr ? currentScenario.egyptianApproach.openingLineAr : currentScenario.egyptianApproach.openingLine}"
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-emerald-800 uppercase font-bold">
              {isAr ? 'التعامل مع الفصال وشراء الخاطر:' : 'Haggling & Emotional Victory (شراء الخاطر):'}
            </span>
            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              {isAr ? currentScenario.egyptianApproach.objectionHandlingAr : currentScenario.egyptianApproach.objectionHandling}
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl text-xs text-amber-950 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block text-amber-900">{isAr ? 'قاعدة الأصول والواجب المصرية:' : 'The Sacred Egyptian Rule:'}</span>
              <span>{isAr ? currentScenario.egyptianApproach.criticalRuleAr : currentScenario.egyptianApproach.criticalRule}</span>
            </div>
          </div>
        </div>
        </motion.div>
      </AnimatePresence>

      {/* Egyptian Cultural Tenets */}
      <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-amber-600" />
          <h3 className="text-base sm:text-lg font-black text-slate-900">
            {isAr ? 'ركائز الأصول والذكاء العاطفي في البيئة المصرية' : 'The 4 Pillars of Egyptian High-Stakes Emotional Intelligence'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {egyptianCulturalTenets.map((tenet, tIdx) => (
            <StaggerItem key={tIdx} index={tIdx} className="h-full">
              <TiltGlassCard
                maxTilt={4}
                glowColor="rgba(245, 158, 11, 0.14)"
                className="h-full bg-slate-50/90 p-4 rounded-xl border border-slate-200 space-y-2"
              >
                <h4 className="text-xs font-bold text-amber-900 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-[10px] font-mono font-black">
                    {tIdx + 1}
                  </span>
                  <span>{isAr ? tenet.title : tenet.titleEn}</span>
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">{tenet.description}</p>
              </TiltGlassCard>
            </StaggerItem>
          ))}
        </div>
      </div>

      <LessonMentalDrillStudio unitKey="view-cultural" lang={lang} />
    </div>
  );
};
