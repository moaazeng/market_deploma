import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  getScenariosForModule,
  ModuleScenarioQuestion,
  ScenarioOption,
} from '../data/moduleScenariosData';
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Star,
  Zap,
  Target,
  Scale,
  Brain,
  AlertTriangle,
} from 'lucide-react';

interface ModuleBattleQuizProps {
  moduleId: string;
  lang: 'en' | 'ar';
  onAwardPoints: (
    delta: number,
    key: string,
    reasonEn: string,
    reasonAr: string,
    allowRepeat?: boolean
  ) => void;
  onBookmarkScenario?: (scenario: {
    id: string;
    titleEn: string;
    titleAr: string;
    snippet?: string;
  }) => void;
  isBookmarked?: (id: string) => boolean;
}

const BATTLE_STORAGE_KEY = 'sc_battle_scenarios_answers_v1';

export const ModuleBattleQuiz: React.FC<ModuleBattleQuizProps> = ({
  moduleId,
  lang,
  onAwardPoints,
  onBookmarkScenario,
  isBookmarked,
}) => {
  const isAr = lang === 'ar';
  const scenarios: ModuleScenarioQuestion[] = getScenariosForModule(moduleId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answeredMap, setAnsweredMap] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(BATTLE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    setCurrentIndex(0);
  }, [moduleId]);

  const currentScenario = scenarios[currentIndex] || scenarios[0];
  const activeSelectedId = answeredMap[currentScenario.id] || null;
  const isAnswered = Boolean(activeSelectedId);
  const selectedOption = currentScenario.options.find((opt) => opt.id === activeSelectedId);
  const correctOption = currentScenario.options.find((opt) => opt.isCorrect);

  const solvedInModuleCount = scenarios.filter((sc) => {
    const pickedId = answeredMap[sc.id];
    if (!pickedId) return false;
    const pickedOpt = sc.options.find((o) => o.id === pickedId);
    return Boolean(pickedOpt?.isCorrect);
  }).length;

  const saveAnsweredMap = (next: Record<string, string>) => {
    setAnsweredMap(next);
    try {
      localStorage.setItem(BATTLE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleSelectOption = (opt: ScenarioOption) => {
    if (isAnswered) return;
    const next = { ...answeredMap, [currentScenario.id]: opt.id };
    saveAnsweredMap(next);

    if (opt.isCorrect) {
      onAwardPoints(
        15,
        `battle-${currentScenario.id}`,
        `Won Battle Scenario: ${currentScenario.titleEn}`,
        `حسم سيناريو المعركة: ${currentScenario.titleAr}`,
        false
      );
    }
  };

  const handleResetCurrent = () => {
    const copy = { ...answeredMap };
    delete copy[currentScenario.id];
    saveAnsweredMap(copy);
  };

  const isCurrentFavorite = isBookmarked ? isBookmarked(currentScenario.id) : false;

  return (
    <section
      aria-label={isAr ? 'اختبار السيناريوهات الميدانية الحقيقية' : 'Real-World Battle Scenario Test'}
      className="mt-14 pt-8 rounded-3xl border p-6 sm:p-9 shadow-sm"
      style={{
        backgroundColor: 'var(--sc-surface)',
        borderColor: 'var(--sc-border)',
      }}
    >
      {/* Top Banner & Scenario Switcher */}
      <div
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b"
        style={{ borderColor: 'var(--sc-border)' }}
      >
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span
              className="inline-flex items-center gap-1.5 font-black uppercase tracking-wider"
              style={{ color: 'var(--sc-accent)' }}
            >
              <Target className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'تطبيق عملي ميداني 100%' : '100% REAL BUSINESS BATTLE TEST'}</span>
            </span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span className="tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
              {isAr ? currentScenario.dealContextAr : currentScenario.dealContextEn}
            </span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span className="font-black tabular-nums text-emerald-700">
              {isAr
                ? `إتقان القسم: ${solvedInModuleCount}/${scenarios.length}`
                : `Module Mastery: ${solvedInModuleCount}/${scenarios.length}`}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-black tracking-tight" style={{ color: 'var(--sc-ink)' }}>
            {isAr ? currentScenario.titleAr : currentScenario.titleEn}
          </h3>
        </div>

        {/* Scenario Tabs & Bookmark Control */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {scenarios.map((sc, idx) => {
            const active = idx === currentIndex;
            const picked = answeredMap[sc.id];
            const isWin = picked ? sc.options.find((o) => o.id === picked)?.isCorrect : false;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className="px-3 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: active ? 'var(--sc-accent)' : 'var(--sc-surface-muted)',
                  borderColor: active ? 'var(--sc-accent)' : 'var(--sc-border)',
                  color: active ? '#FFFFFF' : 'var(--sc-ink)',
                }}
              >
                {isWin && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${active ? 'text-amber-200' : 'text-emerald-600'}`}
                  />
                )}
                <span>{isAr ? `موقف ${idx + 1}` : `Case ${idx + 1}`}</span>
              </button>
            );
          })}

          {onBookmarkScenario && (
            <button
              type="button"
              onClick={() =>
                onBookmarkScenario({
                  id: currentScenario.id,
                  titleEn: currentScenario.titleEn,
                  titleAr: currentScenario.titleAr,
                  snippet: isAr
                    ? currentScenario.scenarioAr.slice(0, 90)
                    : currentScenario.scenarioEn.slice(0, 90),
                })
              }
              className="p-2 rounded-xl border transition-colors cursor-pointer"
              style={{
                backgroundColor: isCurrentFavorite ? 'var(--sc-accent-soft)' : 'var(--sc-surface-muted)',
                borderColor: isCurrentFavorite ? 'var(--sc-accent)' : 'var(--sc-border)',
                color: isCurrentFavorite ? '#D97706' : 'var(--sc-ink-muted)',
              }}
              title={isAr ? 'حفظ هذا الموقف في المفضلة' : 'Bookmark this scenario'}
            >
              <Star className={`w-4 h-4 ${isCurrentFavorite ? 'fill-amber-400 text-amber-500' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Real Business Scenario Briefing */}
      <div
        className="my-6 p-5 rounded-2xl border text-sm sm:text-base leading-relaxed"
        style={{
          backgroundColor: 'var(--sc-surface-muted)',
          borderColor: 'var(--sc-border)',
          color: 'var(--sc-ink-body)',
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
            style={{
              backgroundColor: 'var(--sc-accent-soft)',
              color: 'var(--sc-accent)',
            }}
          >
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-wider block" style={{ color: 'var(--sc-accent)' }}>
              {isAr ? 'الموقف الواقعي داخل الصفقة:' : 'REAL-WORLD DEAL SITUATION:'}
            </span>
            <p className="font-semibold" style={{ color: 'var(--sc-ink)' }}>
              {isAr ? currentScenario.scenarioAr : currentScenario.scenarioEn}
            </p>
          </div>
        </div>
      </div>

      {/* Question Prompt */}
      <div className="mb-4">
        <h4 className="text-sm sm:text-base font-black" style={{ color: 'var(--sc-ink)' }}>
          {isAr ? currentScenario.questionAr : currentScenario.questionEn}
        </h4>
      </div>

      {/* 4 MCQ Tactical Options */}
      <div className="space-y-3">
        {currentScenario.options.map((opt, idx) => {
          const isSelected = activeSelectedId === opt.id;
          let borderStyle = 'var(--sc-border)';
          let bgStyle = 'var(--sc-surface)';
          let indicatorIcon = null;

          if (isAnswered) {
            if (opt.isCorrect) {
              borderStyle = '#10B981';
              bgStyle = 'rgba(16, 185, 129, 0.09)';
              indicatorIcon = <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />;
            } else if (isSelected && !opt.isCorrect) {
              borderStyle = '#F43F5E';
              bgStyle = 'rgba(244, 63, 94, 0.09)';
              indicatorIcon = <XCircle className="w-5 h-5 text-rose-600 shrink-0" />;
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={isAnswered}
              onClick={() => handleSelectOption(opt)}
              className="w-full p-4 rounded-2xl border text-start flex items-start gap-3.5 transition-all cursor-pointer disabled:cursor-default hover:border-amber-500/60"
              style={{
                borderColor: isSelected && !isAnswered ? 'var(--sc-accent)' : borderStyle,
                backgroundColor: bgStyle,
              }}
            >
              <span
                className="w-7 h-7 rounded-lg border text-xs font-black flex items-center justify-center shrink-0 mt-0.5 tabular-nums"
                style={{
                  borderColor: isAnswered && opt.isCorrect ? '#10B981' : 'var(--sc-border)',
                  backgroundColor:
                    isAnswered && opt.isCorrect
                      ? '#10B981'
                      : isSelected
                      ? 'var(--sc-accent)'
                      : 'var(--sc-surface-muted)',
                  color: (isAnswered && opt.isCorrect) || isSelected ? '#FFFFFF' : 'var(--sc-ink)',
                }}
              >
                {String.fromCharCode(65 + idx)}
              </span>

              <span className="flex-1 text-xs sm:text-sm font-semibold leading-relaxed" style={{ color: 'var(--sc-ink)' }}>
                {isAr ? opt.textAr : opt.textEn}
              </span>

              {indicatorIcon}
            </button>
          );
        })}
      </div>

      {/* Deep Tactical Breakdown: Why the Winner Worked + Why EVERY Other Choice Fails */}
      <AnimatePresence>
        {isAnswered && correctOption && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mt-6 p-5 sm:p-6 rounded-2xl border space-y-5 shadow-sm"
            style={{
              backgroundColor: 'var(--sc-surface-muted)',
              borderColor: selectedOption?.isCorrect ? '#10B981' : '#F43F5E',
            }}
          >
            {/* Outcome Header & Actions */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b"
              style={{ borderColor: 'var(--sc-border)' }}
            >
              <div className="flex items-center gap-2">
                {selectedOption?.isCorrect ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-xl">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>{isAr ? 'قرار إغلاق احترافي صحيح (+15 XP)' : 'WINNING CLOSER DECISION (+15 XP)'}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-rose-700 bg-rose-100 px-3 py-1 rounded-xl">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    <span>{isAr ? 'خيار غير أمثل يضعف مركزك التفاوضي' : 'SUBOPTIMAL MOVE — NEGOTIATION LEAK DETECTED'}</span>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetCurrent}
                  className="flex items-center gap-1.5 text-xs font-bold cursor-pointer hover:opacity-80"
                  style={{ color: 'var(--sc-ink-muted)' }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
                </button>

                {currentIndex < scenarios.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setCurrentIndex(currentIndex + 1)}
                    className="px-3 py-1.5 rounded-xl text-xs font-black text-white flex items-center gap-1 cursor-pointer"
                    style={{ backgroundColor: 'var(--sc-accent)' }}
                  >
                    <span>{isAr ? 'الموقف التالي' : 'Next Case'}</span>
                    {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>
            </div>

            {/* 1. Why the Winner Closed in Real Business */}
            <div
              className="p-4 rounded-xl border space-y-2"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'rgba(16, 185, 129, 0.45)',
              }}
            >
              <div className="flex items-center gap-2 text-xs font-black text-emerald-700">
                <Zap className="w-4 h-4 shrink-0" />
                <span>
                  {isAr
                    ? `لماذا نجح الخيار (${String.fromCharCode(
                        65 + currentScenario.options.findIndex((o) => o.isCorrect)
                      )}) فعلياً في أرض الواقع؟`
                    : `WHY OPTION ${String.fromCharCode(
                        65 + currentScenario.options.findIndex((o) => o.isCorrect)
                      )} ACTUALLY WORKED IN REAL BUSINESS:`}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed font-medium" style={{ color: 'var(--sc-ink-body)' }}>
                {isAr ? correctOption.winnerRationaleAr : correctOption.winnerRationaleEn}
              </p>
            </div>

            {/* 2. Exhaustive Breakdown: Why EVERY Other Option Fails / Won't Work Best */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-black text-rose-700">
                <Scale className="w-4 h-4 shrink-0" />
                <span>
                  {isAr
                    ? 'لماذا تفشل الخيارات الأخرى ولا تحقق أفضل نتيجة؟'
                    : 'WHY ALL OTHER CHOICES FAIL OR UNDERPERFORM:'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {currentScenario.options.map((opt, idx) => {
                  if (opt.isCorrect) return null;
                  const letter = String.fromCharCode(65 + idx);
                  const wasPickedWrong = activeSelectedId === opt.id;
                  return (
                    <div
                      key={opt.id}
                      className="p-3.5 rounded-xl border space-y-1"
                      style={{
                        backgroundColor: 'var(--sc-surface)',
                        borderColor: wasPickedWrong ? 'rgba(244, 63, 94, 0.55)' : 'var(--sc-border)',
                      }}
                    >
                      <div className="flex items-center gap-2 text-xs font-black">
                        <AlertTriangle
                          className={`w-3.5 h-3.5 shrink-0 ${
                            wasPickedWrong ? 'text-rose-600' : 'text-amber-600'
                          }`}
                        />
                        <span style={{ color: wasPickedWrong ? '#E11D48' : 'var(--sc-ink)' }}>
                          {isAr ? `الخيار (${letter})` : `Option ${letter}`}
                          {wasPickedWrong
                            ? isAr
                              ? ' · (اختيارك)'
                              : ' · (Your Pick)'
                            : ''}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                        {isAr ? opt.amateurFlawAr : opt.amateurFlawEn}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Sovereign Psychological Law */}
            <div
              className="p-3.5 rounded-xl border flex items-start gap-3"
              style={{
                backgroundColor: 'var(--sc-accent-soft)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <Brain className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--sc-accent)' }} />
              <div className="text-xs sm:text-sm">
                <span className="font-black" style={{ color: 'var(--sc-accent)' }}>
                  {isAr ? 'القاعدة السيادية الحاكمة: ' : 'SOVEREIGN OPERATING LAW: '}
                </span>
                <span className="font-semibold" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? correctOption.principleAr : correctOption.principleEn}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
