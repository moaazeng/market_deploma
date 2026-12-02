import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Language, Flashcard } from '../types';
import { flashcardsData } from '../data/flashcardsData';
import { TiltGlassCard, WordReveal, AnimatedCounter } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  Layers,
  RotateCw,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Lightbulb
} from 'lucide-react';

interface RevisionCardsProps {
  lang: Language;
}

export const RevisionCards: React.FC<RevisionCardsProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sovereign_closer_mastered_cards');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const categories = [
    { id: 'all', labelEn: 'All Revision Cards', labelAr: 'كل كروت المراجعة' },
    { id: 'straight-line', labelEn: 'Straight Line Essentials', labelAr: 'أسس الخط المستقيم' },
    { id: 'tonality', labelEn: '10 Tonalities', labelAr: 'نبرات الصوت العشر' },
    { id: 'psychology', labelEn: 'Buying Psychology', labelAr: 'سيكولوجية الشراء' },
    { id: 'marketing-growth', labelEn: 'Brand & Offer Science', labelAr: 'علم البراند والعروض' },
    { id: 'enterprise-closer', labelEn: 'SPIN, Sandler, JOLT & Voss', labelAr: 'إغلاق الشركات الكبرى' },
    { id: 'egyptian-market', labelEn: 'Egyptian Market', labelAr: 'أصول السوق المصري' },
    { id: 'interview-defense', labelEn: 'Interview Defense', labelAr: 'تكتيكات الانترفيو' }
  ];

  const filteredCards = flashcardsData.filter((card) => {
    if (selectedCategory === 'all') return true;
    return card.category === selectedCategory;
  });

  const currentCard: Flashcard = filteredCards[activeCardIndex] || filteredCards[0];
  const isCurrentMastered = masteredIds.includes(currentCard?.id);

  const toggleMastery = (cardId: string) => {
    const adding = !masteredIds.includes(cardId);
    const updated = adding
      ? [...masteredIds, cardId]
      : masteredIds.filter((id) => id !== cardId);
    setMasteredIds(updated);
    try {
      localStorage.setItem('sovereign_closer_mastered_cards', JSON.stringify(updated));
    } catch {
      // ignore
    }

    if (adding && (updated.length % 5 === 0 || updated.length === flashcardsData.length)) {
      try {
        confetti({
          particleCount: updated.length === flashcardsData.length ? 110 : 50,
          spread: 65,
          origin: { y: 0.62 }
        });
      } catch {
        // ignore confetti restriction
      }
    }
  };

  const handleNext = () => {
    setIsFlipped(false);
    setActiveCardIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setActiveCardIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const masteryPercent = Math.round((masteredIds.length / flashcardsData.length) * 100);

  return (
    <div className="space-y-8">
      {/* Bright Top Banner */}
      <TiltGlassCard
        maxTilt={2}
        glowColor="rgba(245, 158, 11, 0.16)"
        className="bg-gradient-to-br from-white/95 via-amber-50/75 to-sky-50/90 border border-amber-200 rounded-2xl p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-800 mb-1">
              <Layers className="w-4 h-4 text-amber-600" />
              <span>{isAr ? 'كروت المراجعة الذكية عالية الكثافة' : 'HIGH-YIELD PRE-INTERVIEW REVISION FLASHCARDS'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              <WordReveal
                text={
                  isAr
                    ? 'كروت المراجعة المركزة لأهم النقاط قبل الدخول'
                    : 'Rapid Recall Cards: Essential Formulas & Scenarios'
                }
              />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              {isAr
                ? 'اضغط على الكارت لقلبه بانسيابية 3D ومراجعة الإجابة الذهبية، والنصيحة الاحترافية، واقتباس العمالقة في ثوانٍ معدودة.'
                : 'Tap any card for a crisp 3D spring flip to reveal golden answers, executive pro tips, and master quotes.'}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/95 border border-emerald-200 px-4 py-2.5 rounded-xl shrink-0 shadow-xs">
            <div>
              <span className="text-[10px] text-slate-500 block font-mono uppercase">
                {isAr ? 'نسبة الإتقان:' : 'Mastered:'}
              </span>
              <span className="text-sm font-black text-emerald-700 font-mono tabular-nums">
                <AnimatedCounter value={masteredIds.length} /> / {flashcardsData.length}
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-sky-100 border border-emerald-200 text-emerald-800 flex items-center justify-center font-black text-xs font-mono tabular-nums">
              <AnimatedCounter value={masteryPercent} suffix="%" />
            </div>
          </div>
        </div>
      </TiltGlassCard>

      {/* Interactive Category Filter Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <motion.button
            key={cat.id}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setSelectedCategory(cat.id);
              setActiveCardIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-gradient-to-r from-blue-600 to-sky-600 text-white border-blue-600 shadow-xs'
                : 'bg-white/90 border-slate-200 text-slate-700 hover:bg-sky-50/70'
            }`}
          >
            {isAr ? cat.labelAr : cat.labelEn}
          </motion.button>
        ))}
      </div>

      {/* Interactive 3D Spring Flashcard Viewer */}
      {filteredCards.length > 0 && currentCard && (
        <div className="max-w-2xl mx-auto space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCard.id}
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -8 }}
              transition={{ duration: 0.2 }}
              className="perspective-1200"
            >
              <motion.div
                onClick={() => setIsFlipped(!isFlipped)}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                className="relative grid grid-cols-1 cursor-pointer preserve-3d min-h-[360px]"
              >
                {/* FRONT FACE (QUESTION) */}
                <div
                  className="col-start-1 row-start-1 backface-hidden rounded-2xl border border-amber-300/90 bg-gradient-to-br from-white via-amber-50/50 to-sky-50/50 p-6 sm:p-8 flex flex-col justify-between shadow-sm liquid-glass-light"
                >
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                    <span className="text-[11px] font-mono font-bold text-blue-700 uppercase">
                      {isAr ? currentCard.categoryTitleAr : currentCard.categoryTitle}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                        {activeCardIndex + 1} / {filteredCards.length}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleMastery(currentCard.id);
                        }}
                        className={`p-1.5 rounded-lg border text-xs transition-all cursor-pointer ${
                          isCurrentMastered
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : 'bg-white text-slate-400 border-slate-200 hover:text-emerald-600'
                        }`}
                        title={isAr ? 'تحديد كتم الإتقان' : 'Toggle Mastered'}
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="my-auto py-8 space-y-4">
                    <span className="text-[10px] font-mono text-amber-800 uppercase tracking-widest font-bold block">
                      {isAr ? 'السؤال الاستراتيجي / التحدي:' : 'STRATEGIC CHALLENGE / QUESTION:'}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                      {isAr ? currentCard.questionAr : currentCard.question}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-mono mt-6">
                      <RotateCw className="w-3.5 h-3.5 text-amber-600" />
                      <span>
                        {isAr ? 'اضغط على الكارت لكشف الإجابة والسر التكتيكي' : 'Click anywhere on card to flip and reveal answer'}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-slate-200/80 pt-3 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>{isAr ? 'المفاوض السيادي' : 'SOVEREIGN CLOSER'}</span>
                    <span className="text-blue-700 font-bold">
                      {isAr ? 'الوجه الأمامي (السؤال)' : 'FRONT (QUESTION)'}
                    </span>
                  </div>
                </div>

                {/* BACK FACE (GOLDEN ANSWER) */}
                <div
                  className="col-start-1 row-start-1 backface-hidden rotate-y-180 rounded-2xl border border-emerald-300/90 bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/90 p-6 sm:p-8 flex flex-col justify-between shadow-sm liquid-glass-light"
                >
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                    <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase">
                      {isAr ? currentCard.categoryTitleAr : currentCard.categoryTitle}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                        {activeCardIndex + 1} / {filteredCards.length}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleMastery(currentCard.id);
                        }}
                        className={`p-1.5 rounded-lg border text-xs transition-all cursor-pointer ${
                          isCurrentMastered
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : 'bg-white text-slate-400 border-slate-200 hover:text-emerald-600'
                        }`}
                        title={isAr ? 'تحديد كتم الإتقان' : 'Toggle Mastered'}
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="my-auto py-5 space-y-4">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono text-emerald-800 uppercase tracking-widest font-bold block">
                        {isAr ? 'الإجابة الجوهرية المعتمدة:' : 'CORE GOLDEN ANSWER:'}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-900 font-semibold leading-relaxed">
                        {isAr ? currentCard.coreAnswerAr : currentCard.coreAnswer}
                      </p>
                    </div>

                    <div className="bg-amber-50/90 p-3.5 rounded-xl border border-amber-200 space-y-1">
                      <span className="text-[10px] font-mono text-amber-800 uppercase font-bold flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                        {isAr ? 'نصيحة الانترفيو الاحترافية:' : 'Executive Pro Tip:'}
                      </span>
                      <p className="text-xs text-slate-800 leading-normal">
                        {isAr ? currentCard.proTipAr : currentCard.proTip}
                      </p>
                    </div>

                    <div className="bg-sky-50/90 p-3 rounded-xl border border-sky-200 text-xs text-blue-950 italic">
                      "{isAr ? currentCard.worldMasterPerspectiveAr : currentCard.worldMasterPerspective}"
                    </div>
                  </div>

                  <div className="border-t border-slate-200/80 pt-3 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>{isAr ? 'المفاوض السيادي' : 'SOVEREIGN CLOSER'}</span>
                    <span className="text-emerald-700 font-bold">
                      {isAr ? 'الوجه الخلفي (الحل)' : 'BACK (ANSWER)'}
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between pt-2">
            <motion.button
              whileHover={{ x: isAr ? 2 : -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={handlePrev}
              className="px-4 py-2 rounded-xl bg-white/95 hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              <span>{isAr ? 'الكارت السابق' : 'Previous'}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-slate-950 text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              <RotateCw className={`w-3.5 h-3.5 transition-transform duration-300 ${isFlipped ? 'rotate-180' : ''}`} />
              <span>{isAr ? 'اقلب الكارت' : 'Flip Card'}</span>
            </motion.button>

            <motion.button
              whileHover={{ x: isAr ? -2 : 2 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleNext}
              className="px-4 py-2 rounded-xl bg-white/95 hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              <span>{isAr ? 'الكارت التالي' : 'Next'}</span>
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </motion.button>
          </div>
        </div>
      )}

      <LessonMentalDrillStudio unitKey="view-cards" lang={lang} />
    </div>
  );
};
