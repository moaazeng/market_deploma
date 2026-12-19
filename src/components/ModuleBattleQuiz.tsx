import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  getCachedScenariosForModule,
  loadScenariosForModule,
} from '../data/moduleScenariosLoader';
import type {
  ModuleScenarioQuestion,
  ScenarioOption,
} from '../data/moduleScenariosData';
import {
  ShieldAlert,
  ShieldCheck,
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
  Info,
  X,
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
  const [scenarios, setScenarios] = useState<ModuleScenarioQuestion[]>(
    () => getCachedScenariosForModule(moduleId) || []
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredFlawId, setHoveredFlawId] = useState<string | null>(null);
  const [tappedFlawId, setTappedFlawId] = useState<string | null>(null);
  const flawListRef = useRef<HTMLDivElement | null>(null);

  const [answeredMap, setAnsweredMap] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(BATTLE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    let active = true;
    setCurrentIndex(0);
    setHoveredFlawId(null);
    setTappedFlawId(null);

    const cached = getCachedScenariosForModule(moduleId);
    if (cached && cached.length > 0) {
      setScenarios(cached);
      return;
    }

    loadScenariosForModule(moduleId)
      .then((list) => {
        if (active) setScenarios(list);
      })
      .catch(() => {
        if (active) setScenarios([]);
      });

    return () => {
      active = false;
    };
  }, [moduleId]);

  useEffect(() => {
    setHoveredFlawId(null);
    setTappedFlawId(null);
  }, [currentIndex]);

  // Outside click / touch dismissal for mobile tapped tooltips
  useEffect(() => {
    if (!tappedFlawId) return;
    const handleOutside = (ev: MouseEvent | TouchEvent) => {
      const target = ev.target as Node | null;
      if (flawListRef.current && target && !flawListRef.current.contains(target)) {
        setTappedFlawId(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [tappedFlawId]);

  if (scenarios.length === 0) {
    return null;
  }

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
    setHoveredFlawId(null);
    setTappedFlawId(null);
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

        {/* 6 Scenario Case Tabs & Bookmark Control */}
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
                className="min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                style={{
                  backgroundColor: active ? 'var(--sc-accent)' : 'var(--sc-surface-muted)',
                  borderColor: active ? 'var(--sc-accent)' : 'var(--sc-border)',
                  color: active ? '#FFFFFF' : 'var(--sc-ink)',
                }}
              >
                {isWin ? (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${active ? 'text-amber-200' : 'text-emerald-600'}`}
                  />
                ) : sc.isRealDeal ? (
                  <ShieldCheck
                    className={`w-3.5 h-3.5 ${active ? 'text-amber-200' : 'text-amber-600'}`}
                  />
                ) : null}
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
              className="min-h-[40px] min-w-[40px] p-2 rounded-xl border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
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

      {/* Verified Real-World Deal Provenance Line (if verified real deal) */}
      {currentScenario.isRealDeal && (
        <div
          className="mt-5 px-4 py-2.5 rounded-xl border flex flex-wrap items-center gap-2 text-xs font-bold"
          style={{
            backgroundColor: 'var(--sc-accent-soft)',
            borderColor: 'var(--sc-accent)',
            color: 'var(--sc-ink)',
          }}
        >
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
          <span className="font-black" style={{ color: 'var(--sc-accent)' }}>
            {isAr ? 'صفقة حقيقية موثقة من الواقع' : 'Verified Real-World Deal'}
          </span>
          {(currentScenario.realDealEntityAr || currentScenario.realDealEntityEn) && (
            <>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="font-semibold">
                {isAr ? currentScenario.realDealEntityAr : currentScenario.realDealEntityEn}
              </span>
            </>
          )}
        </div>
      )}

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
              className="w-full p-4 rounded-2xl border text-start flex items-start gap-3.5 transition-all cursor-pointer disabled:cursor-default hover:border-amber-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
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

      {/* Deep Tactical Breakdown: Why the Winner Worked + Why EVERY Other Choice Fails + Interactive Tooltips */}
      <AnimatePresence>
        {isAnswered && correctOption && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22 }}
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
              <div className="flex items-center gap-2 text-xs font-black">
                {selectedOption?.isCorrect ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-700">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>{isAr ? 'قرار إغلاق احترافي صحيح · +15 XP' : 'WINNING CLOSER DECISION · +15 XP'}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-rose-700">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    <span>{isAr ? 'خيار غير أمثل يضعف مركزك التفاوضي' : 'SUBOPTIMAL MOVE · NEGOTIATION LEAK DETECTED'}</span>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetCurrent}
                  className="min-h-[36px] px-2 flex items-center gap-1.5 text-xs font-bold cursor-pointer hover:opacity-80 whitespace-nowrap"
                  style={{ color: 'var(--sc-ink-muted)' }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
                </button>

                {currentIndex < scenarios.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setCurrentIndex(currentIndex + 1)}
                    className="min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-black text-white flex items-center gap-1 cursor-pointer whitespace-nowrap"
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

            {/* 2. Why Others Fail + Animated Psychological Flaw Tooltips (Hover Desktop / Tap Mobile) */}
            <div ref={flawListRef} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black text-rose-700">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 shrink-0" />
                  <span>
                    {isAr
                      ? 'لماذا تفشل الخيارات الأخرى؟ (مرّر أو اضغط للتشريح النفسي)'
                      : 'WHY OTHERS FAIL (Hover or Tap for Psychological Breakdown)'}
                  </span>
                </div>
                <span className="text-[11px] font-medium" style={{ color: 'var(--sc-ink-muted)' }}>
                  {isAr ? 'اضغط للتثبيت على الموبايل' : 'Tap to toggle on touch screens'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {currentScenario.options.map((opt, idx) => {
                  if (opt.isCorrect) return null;
                  const letter = String.fromCharCode(65 + idx);
                  const wasPickedWrong = activeSelectedId === opt.id;
                  const flawTag = isAr ? opt.psychologicalFlawTagAr : opt.psychologicalFlawTagEn;
                  const flawDeep = isAr ? opt.psychologicalFlawDeepAr : opt.psychologicalFlawDeepEn;
                  const isTooltipOpen = hoveredFlawId === opt.id || tappedFlawId === opt.id;

                  return (
                    <div
                      key={opt.id}
                      onMouseEnter={() => {
                        if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
                          setHoveredFlawId(opt.id);
                        }
                      }}
                      onMouseLeave={() => {
                        if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
                          setHoveredFlawId(null);
                        }
                      }}
                      className="relative p-4 rounded-xl border space-y-2 transition-colors"
                      style={{
                        backgroundColor: 'var(--sc-surface)',
                        borderColor: isTooltipOpen
                          ? 'var(--sc-accent)'
                          : wasPickedWrong
                          ? 'rgba(244, 63, 94, 0.55)'
                          : 'var(--sc-border)',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-black">
                          <AlertTriangle
                            className={`w-3.5 h-3.5 shrink-0 ${
                              wasPickedWrong ? 'text-rose-600' : 'text-amber-600'
                            }`}
                          />
                          <span style={{ color: wasPickedWrong ? '#E11D48' : 'var(--sc-ink)' }}>
                            {isAr ? `الخيار (${letter})` : `Option ${letter}`}
                            {wasPickedWrong
                              ? isAr
                                ? ' · اختيارك'
                                : ' · Your Pick'
                              : ''}
                          </span>
                          {flawTag && (
                            <>
                              <span aria-hidden="true" className="text-slate-400">
                                ·
                              </span>
                              <span className="text-amber-700 font-bold">{flawTag}</span>
                            </>
                          )}
                        </div>

                        {flawDeep && (
                          <button
                            type="button"
                            aria-expanded={isTooltipOpen}
                            onClick={() =>
                              setTappedFlawId((prev) => (prev === opt.id ? null : opt.id))
                            }
                            className="min-h-[36px] px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                            style={{
                              backgroundColor: isTooltipOpen
                                ? 'var(--sc-accent)'
                                : 'var(--sc-surface-muted)',
                              borderColor: isTooltipOpen ? 'var(--sc-accent)' : 'var(--sc-border)',
                              color: isTooltipOpen ? '#FFFFFF' : 'var(--sc-accent)',
                            }}
                          >
                            <Info className="w-3.5 h-3.5 shrink-0" />
                            <span>
                              {isTooltipOpen
                                ? isAr
                                  ? 'إخفاء التشريح النفسي'
                                  : 'Hide Psychology'
                                : isAr
                                ? 'التشريح النفسي للفخ'
                                : 'Why This Fails Psychologically'}
                            </span>
                          </button>
                        )}
                      </div>

                      <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                        {isAr ? opt.amateurFlawAr : opt.amateurFlawEn}
                      </p>

                      {/* Animated Psychological Flaw Tooltip Overlay */}
                      <AnimatePresence>
                        {isTooltipOpen && flawDeep && (
                          <motion.div
                            role="tooltip"
                            initial={{ opacity: 0, y: -6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -4, scale: 0.97 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                            className="relative mt-2 p-3.5 rounded-xl border shadow-lg"
                            style={{
                              backgroundColor: 'var(--sc-surface-muted)',
                              borderColor: 'var(--sc-accent)',
                            }}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2 text-xs font-black" style={{ color: 'var(--sc-accent)' }}>
                                <Brain className="w-4 h-4 shrink-0" />
                                <span>
                                  {isAr
                                    ? `فخ نفسي: ${flawTag || 'تحيز إدراكي'}`
                                    : `Cognitive Trap: ${flawTag || 'Behavioral Flaw'}`}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setTappedFlawId(null);
                                  setHoveredFlawId(null);
                                }}
                                className="p-1 rounded-md hover:bg-slate-200/60 cursor-pointer"
                                aria-label={isAr ? 'إغلاق التلميح' : 'Close tooltip'}
                              >
                                <X className="w-3.5 h-3.5" style={{ color: 'var(--sc-ink-muted)' }} />
                              </button>
                            </div>
                            <p
                              className="mt-1.5 text-xs leading-relaxed font-medium"
                              style={{ color: 'var(--sc-ink)' }}
                            >
                              {flawDeep}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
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
