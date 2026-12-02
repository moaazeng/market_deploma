import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, CurriculumTopic } from '../types';
import { curriculumModules } from '../data/curriculumData';
import { TiltGlassCard, WordReveal, StaggerItem } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  CheckCircle2,
  ChevronRight,
  Award,
  Sparkles,
  Flame,
  Lightbulb,
  GraduationCap
} from 'lucide-react';

interface CurriculumViewProps {
  lang: Language;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [selectedModuleIndex, setSelectedModuleIndex] = useState(0);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    curriculumModules[0].topics[0].id
  );
  const [activeWhiteboardStep, setActiveWhiteboardStep] = useState<number>(0);

  const currentModule = curriculumModules[selectedModuleIndex];
  const currentTopic: CurriculumTopic =
    currentModule.topics.find((t) => t.id === selectedTopicId) || currentModule.topics[0];

  const lineSteps = [
    {
      code: 'X',
      titleEn: 'Open (X)',
      titleAr: 'البداية (Open)',
      subEn: 'First 4 Sec',
      subAr: 'أول 4 ثوانٍ',
      color: 'border-emerald-600 text-emerald-700',
      labelColor: 'text-emerald-800',
      size: 'w-10 h-10 text-sm font-black',
      tipEn: 'Win the first 4 seconds: Sharp as a tack, enthusiastic as hell, and an expert authority in your field.',
      tipAr: 'احسم أول 4 ثوانٍ فوراً: حاد الذهن كالدبوس، مشتعل الحماس بصدق، وخبير متمكن في مجالك.'
    },
    {
      code: '1',
      titleEn: 'Discovery',
      titleAr: 'جمع المعلومات',
      subEn: 'Active Listening',
      subAr: 'إنصات فعال',
      color: 'border-blue-500 text-blue-700',
      labelColor: 'text-slate-800',
      size: 'w-8 h-8 text-xs font-bold',
      tipEn: 'Ask strategic big-picture questions before precision pain questions. Never pitch before diagnosing.',
      tipAr: 'اسأل أسئلة استراتيجية كبرى ثم أسئلة ألم دقيقة. إياك أن تعرض الحل قبل تشخيص الجرح.'
    },
    {
      code: '2',
      titleEn: 'Transition',
      titleAr: 'جملة الانتقال',
      subEn: 'Based on...',
      subAr: 'بناءً على ما قلت',
      color: 'border-amber-500 text-amber-700',
      labelColor: 'text-amber-800',
      size: 'w-8 h-8 text-xs font-bold',
      tipEn: 'Bridge seamlessly: "Based on everything you just shared, this fits you like a glove—let me show you why."',
      tipAr: 'اربط بسلاسة: "بناءً على كل ما ذكرته لي الآن، هذا الحل مفصل على مقاسك تماماً.. دعني أوضح لك السبب."'
    },
    {
      code: '3',
      titleEn: 'Framing Pitch',
      titleAr: 'عرض التأطير',
      subEn: 'House Frame',
      subAr: 'هيكل المنزل',
      color: 'border-amber-600 text-amber-800',
      labelColor: 'text-slate-800',
      size: 'w-8 h-8 text-xs font-bold',
      tipEn: 'Present the core frame first—don’t bury the buyer in premature technical weeds inside the main presentation.',
      tipAr: 'قدم الهيكل الجوهري للعرض بوضوح وإثارة قبل الغرق في التفاصيل التقنية الفرعية.'
    },
    {
      code: '4',
      titleEn: 'First Ask',
      titleAr: 'طلب التوقيع',
      subEn: 'Pull Handle',
      subAr: 'سحب مقبض القفل',
      color: 'border-blue-600 text-blue-700',
      labelColor: 'text-slate-800',
      size: 'w-8 h-8 text-xs font-bold',
      tipEn: 'The First Ask rarely closes the deal—it extracts the hidden objection so your Looping Engine can engage.',
      tipAr: 'الطلب الأول نادراً ما يغلق الصفقة؛ وظيفته الحقيقية إخراج الاعتراض الخفي لتبدأ ماكينة الصد والتكرار.'
    },
    {
      code: '↻',
      titleEn: 'Looping Engine',
      titleAr: 'الصد والتكرار (Loop)',
      subEn: 'Elevate 3 Tens',
      subAr: 'رفع عناصر الـ 10',
      color: 'border-indigo-600 text-indigo-700',
      labelColor: 'text-indigo-800',
      size: 'w-9 h-9 text-xs font-bold',
      tipEn: 'Acknowledge -> Ask permission -> Re-sell Product, You, & Company until all Three 10s hit rock-solid certainty.',
      tipAr: 'احتوِ الاعتراض ← اطلب الإذن ← أعد بيع الفكرة ثم شخصك ثم شركتك حتى تصل الثلاث عشرات إلى 10/10.'
    },
    {
      code: 'X',
      titleEn: 'Close (X)',
      titleAr: 'الإغلاق (Close)',
      subEn: 'Safe Opens',
      subAr: 'فتح الخزنة',
      color: 'border-blue-700 bg-blue-600 text-white',
      labelColor: 'text-blue-800',
      size: 'w-10 h-10 text-sm font-black',
      tipEn: 'Lower the Action Threshold, amplify Cost of Inaction, and finish with the Reasonable Man close: "Sound fair enough?"',
      tipAr: 'اخفض حاجز التردد، ضخم تكلفة التأخير، واختم بنبرة الرجل العاقل المنصف: "أليس هذا عين الإنصاف؟"'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Interactive Straight Line Whiteboard Visualizer */}
      <TiltGlassCard
        maxTilt={1.5}
        glowColor="rgba(14, 165, 233, 0.12)"
        className="bg-white/90 border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
              <WordReveal
                text={
                  isAr
                    ? 'لوحة الخط المستقيم التفاعلية (The Straight Line Whiteboard)'
                    : 'The Straight Line Interactive Whiteboard'
                }
              />
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              {isAr
                ? 'من نقطة الافتتاح (Open) إلى نقطة الإغلاق (Close) بين الحدود العليا والسفلى — اضغط على أي محطة'
                : 'A proactive journey from Open (X) to Close (X) strictly within boundary lines — click any stage'}
            </p>
          </div>

          <div className="text-xs font-mono text-slate-600 shrink-0 bg-sky-50 border border-sky-200 px-3 py-1.5 rounded-xl">
            <span>{isAr ? 'القاعدة الذهبية: ' : 'Axiom: '}</span>
            <span className="font-bold text-blue-700">
              {isAr ? 'كل بيعة هي نفس البيعة' : 'Every Sale Is The Same'}
            </span>
          </div>
        </div>

        {/* Visual Line Diagram with Animated Progress Beam */}
        <div className="relative py-7 px-4 bg-gradient-to-br from-sky-50/90 via-white to-amber-50/70 border border-sky-200/80 rounded-xl overflow-x-auto">
          {/* Upper Boundary Line */}
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mb-2 border-b border-dashed border-slate-300 pb-1">
            <span>
              {isAr
                ? 'الحد الأعلى (منع التشتت والثرثرة الخارجة عن الهدف)'
                : 'UPPER BOUNDARY: Eliminates non-productive rambling'}
            </span>
            <span className="text-amber-700 font-semibold">{isAr ? 'حدود التحكم' : 'Boundary Zone'}</span>
          </div>

          {/* The Actual Straight Line */}
          <div className="relative flex items-center justify-between min-w-[700px] my-6">
            {/* Track base */}
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-blue-600 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${((activeWhiteboardStep + 0.2) / (lineSteps.length - 0.8)) * 100}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {lineSteps.map((step, idx) => {
              const isSelected = activeWhiteboardStep === idx;
              const isPassed = idx <= activeWhiteboardStep;
              return (
                <motion.button
                  key={idx}
                  type="button"
                  whileHover={{ y: -3, scale: 1.07 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveWhiteboardStep(idx)}
                  className="relative z-10 flex flex-col items-center cursor-pointer group focus:outline-none"
                >
                  <div
                    className={`${step.size} rounded-full border-2 flex items-center justify-center shadow-sm transition-all ${
                      idx === lineSteps.length - 1
                        ? step.color
                        : isSelected
                        ? 'bg-amber-400 border-amber-500 text-slate-950 ring-4 ring-amber-200/70'
                        : isPassed
                        ? `bg-white ${step.color}`
                        : 'bg-white border-slate-300 text-slate-500'
                    }`}
                  >
                    {step.code}
                  </div>
                  <span
                    className={`text-[10px] sm:text-[11px] font-bold mt-2 text-center max-w-[90px] ${
                      isSelected ? 'text-blue-700' : step.labelColor
                    }`}
                  >
                    {isAr ? step.titleAr : step.titleEn}
                  </span>
                  <span className="text-[9px] text-slate-500">
                    {isAr ? step.subAr : step.subEn}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Stage Coaching Micro-Banner */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWhiteboardStep}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="mt-2 mb-3 bg-white/95 border border-blue-200 rounded-xl px-4 py-2.5 flex items-center justify-between gap-3 text-xs shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded-md bg-blue-600 text-white font-mono font-bold text-[10px] shrink-0">
                  {isAr
                    ? lineSteps[activeWhiteboardStep].titleAr
                    : lineSteps[activeWhiteboardStep].titleEn}
                </span>
                <span className="text-slate-800 font-medium">
                  {isAr
                    ? lineSteps[activeWhiteboardStep].tipAr
                    : lineSteps[activeWhiteboardStep].tipEn}
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400 shrink-0 tabular-nums">
                {activeWhiteboardStep + 1} / {lineSteps.length}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Lower Boundary Line */}
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mt-2 border-t border-dashed border-slate-300 pt-1">
            <span>
              {isAr
                ? 'الحد الأدنى (منع الغرق في الاعتراضات الزائفة قبل موعدها)'
                : 'LOWER BOUNDARY: Prevents premature objections before presenting value'}
            </span>
            <span className="text-emerald-700 font-semibold">{isAr ? 'مسار اليقين' : 'Certainty Path'}</span>
          </div>
        </div>
      </TiltGlassCard>

      {/* Main Study Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl p-4 shadow-sm">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
              {isAr ? 'وحدات المنهج الاستراتيجي (5 وحدات شاملة)' : 'Curriculum Modules (5 Core Pillars)'}
            </h3>

            <div className="space-y-2">
              {curriculumModules.map((mod, idx) => {
                const isSelected = idx === selectedModuleIndex;
                return (
                  <div
                    key={mod.id}
                    className={`rounded-xl overflow-hidden border transition-all ${
                      isSelected ? 'border-blue-300 bg-sky-50/60 shadow-xs' : 'border-slate-200 bg-slate-50/40'
                    }`}
                  >
                    <button
                      onClick={() => {
                        setSelectedModuleIndex(idx);
                        setSelectedTopicId(mod.topics[0].id);
                      }}
                      className={`w-full p-3 text-left rtl:text-right flex items-center justify-between transition-all cursor-pointer ${
                        isSelected ? 'bg-blue-50/90 text-slate-900' : 'hover:bg-slate-100/70 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-6 h-6 rounded-full text-xs flex items-center justify-center font-black tabular-nums shrink-0 transition-colors ${
                            isSelected ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {mod.number}
                        </span>
                        <div>
                          <p className="text-xs font-bold leading-tight text-slate-900">
                            {isAr ? mod.titleAr : mod.title}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                            {isAr ? mod.taglineAr : mod.tagline}
                          </p>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 text-slate-400 transition-transform shrink-0 ${
                          isSelected ? 'rotate-90 text-blue-600' : 'rtl:rotate-180'
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden bg-white border-t border-blue-200/70"
                        >
                          <div className="p-2 space-y-1">
                            {mod.topics.map((topic) => {
                              const isTopicSelected = topic.id === selectedTopicId;
                              return (
                                <button
                                  key={topic.id}
                                  onClick={() => setSelectedTopicId(topic.id)}
                                  className={`w-full text-left rtl:text-right px-3 py-2 rounded-lg text-xs transition-all flex items-center justify-between cursor-pointer ${
                                    isTopicSelected
                                      ? 'bg-gradient-to-r from-amber-100/90 to-amber-50 text-slate-900 font-bold border border-amber-300'
                                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                                  }`}
                                >
                                  <span className="line-clamp-1">{isAr ? topic.titleAr : topic.title}</span>
                                  {isTopicSelected && (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0 ml-2 rtl:mr-2" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <TiltGlassCard
            maxTilt={3}
            glowColor="rgba(16, 185, 129, 0.14)"
            className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-4 text-xs space-y-2.5"
          >
            <div className="flex items-center gap-2 text-emerald-800 font-black">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>{isAr ? 'معايير الإتقان المعرفي 100%' : '100% Knowledge Mastery Standard'}</span>
            </div>
            <ul className="space-y-1.5 text-emerald-950 text-[11px] font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{isAr ? 'تغطية كاملة للتفريغ الحرفي بنسبة 100%' : '100% verbatim transcript fidelity integrated'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{isAr ? 'أفضل 3 عمالقة في العالم لكل مبدأ' : 'Top 3 World Masters synthesized per topic'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{isAr ? 'تطبيق عملي مباشر لاجتياز أي انترفيو' : 'Direct interview defense drills per concept'}</span>
              </li>
            </ul>
          </TiltGlassCard>
        </div>

        {/* Right Deep Dive Engine */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTopic.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-blue-700 mb-2">
                  <span className="font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {isAr ? `الوحدة ${currentModule.number} · موضوع تفصيلي` : `MODULE ${currentModule.number} · DEEP DIVE`}
                  </span>
                  {currentTopic.videoTimestamp && (
                    <span className="text-slate-500 font-mono tabular-nums">{currentTopic.videoTimestamp}</span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-3">
                  <WordReveal text={isAr ? currentTopic.titleAr : currentTopic.title} />
                </h3>

                <p className="text-sm text-slate-800 leading-relaxed mb-5 bg-gradient-to-r from-sky-50/90 to-emerald-50/40 p-4 rounded-xl border border-sky-200/80 font-medium">
                  {isAr ? currentTopic.summaryAr : currentTopic.summary}
                </p>

                <div className="space-y-3 text-xs text-slate-700 leading-relaxed border-t border-slate-100 pt-4">
                  <h4 className="font-bold text-amber-800 flex items-center gap-2 text-xs uppercase tracking-wider">
                    <Flame className="w-3.5 h-3.5 text-amber-600" />
                    <span>
                      {isAr ? 'التفكيك الاستراتيجي والتشريح النفسي:' : 'Strategic Deconstruction & Psychological Analysis:'}
                    </span>
                  </h4>
                  <div className="whitespace-pre-line text-slate-700 leading-relaxed text-[13px]">
                    {isAr ? currentTopic.deepExplanationAr : currentTopic.deepExplanation}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(isAr ? currentTopic.keyInsightsAr : currentTopic.keyInsights).map((insight, idx) => (
                    <StaggerItem key={idx} index={idx}>
                      <div className="h-full bg-gradient-to-br from-slate-50 to-sky-50/40 border border-slate-200 hover:border-blue-300 transition-colors p-3 rounded-xl text-xs text-slate-800 flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-gradient-to-br from-blue-600 to-sky-500 text-white flex items-center justify-center shrink-0 font-bold text-[10px] mt-0.5 tabular-nums shadow-xs">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{insight}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </div>
              </div>

              {/* THE TOP 3 WORLD MASTERS WITH 3D TILT GLASS */}
              <div className="bg-gradient-to-br from-amber-50/85 via-white/95 to-sky-50/80 border border-amber-200 rounded-2xl p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-b border-amber-200/80 pb-3">
                  <div>
                    <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-600" />
                      <span>
                        {isAr
                          ? 'أفضل 3 عمالقة في العالم في هذه النقطة بالتحديد'
                          : 'The Top 3 World Masters on This Specific Principle'}
                      </span>
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {isAr
                        ? 'رؤى موثقة، اقتباسات حصرية، وتطبيقات عملية من كبار علماء وممارسي التفاوض عالمياً'
                        : 'Empirical synthesis, direct quotes, and battle-tested execution drills from global legends'}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-amber-800">
                    {isAr ? '3 أساطير معتمدين' : '3 Verified Legends'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentTopic.top3Masters.map((master, mIdx) => (
                    <StaggerItem key={mIdx} index={mIdx} className="h-full">
                      <TiltGlassCard
                        maxTilt={4.5}
                        glowColor={
                          mIdx === 0
                            ? 'rgba(37, 99, 235, 0.14)'
                            : mIdx === 1
                            ? 'rgba(245, 158, 11, 0.16)'
                            : 'rgba(16, 185, 129, 0.15)'
                        }
                        className="h-full bg-white/95 border border-slate-200 rounded-xl p-4 shadow-xs hover:border-blue-300"
                      >
                        <div className="h-full flex flex-col justify-between">
                          <div className="space-y-3">
                            <div className="border-b border-slate-100 pb-2.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-wider">
                                  {isAr ? `المرجع #${mIdx + 1}` : `LEGEND #${mIdx + 1}`}
                                </span>
                                <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                              </div>
                              <h5 className="text-sm font-black text-slate-900 mt-1">
                                {isAr ? master.nameAr : master.name}
                              </h5>
                              <p className="text-[11px] text-emerald-700 font-semibold">
                                {isAr ? master.roleAr : master.role}
                              </p>
                              <p className="text-[10px] text-slate-500 italic">
                                {isAr ? master.sourceWorkAr : master.sourceWork}
                              </p>
                            </div>

                            <div className="bg-amber-50/85 border border-amber-200 p-2.5 rounded-lg">
                              <p className="text-[11px] text-amber-950 italic font-medium leading-relaxed">
                                "{isAr ? master.quoteAr : master.quote}"
                              </p>
                            </div>

                            <div className="space-y-1">
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                                {isAr ? 'التحليل الاستراتيجي:' : 'Methodological Synthesis:'}
                              </span>
                              <p className="text-[11px] text-slate-700 leading-relaxed">
                                {isAr ? master.synthesisAr : master.synthesis}
                              </p>
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-slate-100 bg-emerald-50/70 -mx-4 -mb-4 p-3 rounded-b-xl">
                            <span className="text-[10px] font-mono text-emerald-800 uppercase font-bold flex items-center gap-1 mb-1">
                              <Sparkles className="w-3 h-3 text-emerald-600" />
                              {isAr ? 'التمرين العملي الفوري:' : 'Actionable Drill:'}
                            </span>
                            <p className="text-[11px] text-slate-800 font-medium leading-normal">
                              {isAr ? master.actionableDrillAr : master.actionableDrill}
                            </p>
                          </div>
                        </div>
                      </TiltGlassCard>
                    </StaggerItem>
                  ))}
                </div>
              </div>

              {/* Pre-Interview Application Box */}
              <TiltGlassCard
                maxTilt={2}
                glowColor="rgba(16, 185, 129, 0.14)"
                className="bg-gradient-to-r from-emerald-50/90 via-white to-sky-50/70 border border-emerald-200 rounded-2xl p-5 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-emerald-200 flex items-center justify-center shrink-0 shadow-xs">
                    <Lightbulb className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-black text-emerald-900 uppercase tracking-wider">
                      {isAr
                        ? 'كيف تطبق هذا المبدأ في الانترفيو القادم فوراً؟'
                        : 'How to Deploy This in Your Upcoming High-Stakes Interview:'}
                    </h4>
                    <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                      {isAr ? currentTopic.interviewApplicationAr : currentTopic.interviewApplication}
                    </p>
                  </div>
                </div>
              </TiltGlassCard>

              <LessonMentalDrillStudio unitKey={currentTopic.id} lang={lang} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
