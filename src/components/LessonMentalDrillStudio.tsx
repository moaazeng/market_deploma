import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { useMasteryContext } from '../context/MasteryContext';
import {
  getCachedLessonUnitBundle,
  loadLessonUnitBundle,
} from '../data/lessonDrillsLoader';
import type { LessonDrillOption, LessonUnitBundle } from '../data/lessonDrillsTypes';
import {
  AlertTriangle,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Compass,
  Eye,
  HeartHandshake,
  Info,
  RotateCcw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  X,
  XCircle,
  Zap,
} from 'lucide-react';

interface LessonMentalDrillStudioProps {
  unitKey: string;
  lang: Language;
  variant?: 'default' | 'arena';
}

const LESSON_DRILLS_STORAGE_KEY = 'sc_lesson_mental_drills_v1';
const LESSON_HOOKS_STORAGE_KEY = 'sc_lesson_hooks_v1';

export const LessonMentalDrillStudio: React.FC<LessonMentalDrillStudioProps> = ({
  unitKey,
  lang,
  variant = 'default',
}) => {
  const isAr = lang === 'ar';
  const isArena = variant === 'arena';
  const { awardPoints, bookmarkScenario, isBookmarked } = useMasteryContext();

  const [bundle, setBundle] = useState<LessonUnitBundle | null>(() =>
    getCachedLessonUnitBundle(unitKey)
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredFlawId, setHoveredFlawId] = useState<string | null>(null);
  const [tappedFlawId, setTappedFlawId] = useState<string | null>(null);
  const flawListRef = useRef<HTMLDivElement | null>(null);

  const [answeredMap, setAnsweredMap] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(LESSON_DRILLS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  const [committedHooks, setCommittedHooks] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(LESSON_HOOKS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    let active = true;
    setCurrentIndex(0);
    setHoveredFlawId(null);
    setTappedFlawId(null);

    const cached = getCachedLessonUnitBundle(unitKey);
    if (cached) {
      setBundle(cached);
      return;
    }

    setBundle(null);
    loadLessonUnitBundle(unitKey)
      .then((loaded) => {
        if (active) setBundle(loaded);
      })
      .catch(() => {
        if (active) setBundle(null);
      });

    return () => {
      active = false;
    };
  }, [unitKey]);

  useEffect(() => {
    setHoveredFlawId(null);
    setTappedFlawId(null);
  }, [currentIndex]);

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

  if (!bundle || bundle.drills.length === 0) {
    return null;
  }

  const { drills, devotional } = bundle;
  const safeIndex = currentIndex < drills.length ? currentIndex : 0;
  const currentDrill = drills[safeIndex];
  const activeSelectedId = answeredMap[currentDrill.id] || null;
  const isAnswered = Boolean(activeSelectedId);
  const selectedOption = currentDrill.options.find((opt) => opt.id === activeSelectedId);
  const correctOption = currentDrill.options.find((opt) => opt.isCorrect);

  const solvedCount = drills.filter((drill) => {
    const pickedId = answeredMap[drill.id];
    if (!pickedId) return false;
    return Boolean(drill.options.find((o) => o.id === pickedId)?.isCorrect);
  }).length;

  const persistAnswered = (next: Record<string, string>) => {
    setAnsweredMap(next);
    try {
      localStorage.setItem(LESSON_DRILLS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleSelectOption = (opt: LessonDrillOption) => {
    if (isAnswered) return;
    const next = { ...answeredMap, [currentDrill.id]: opt.id };
    persistAnswered(next);

    if (opt.isCorrect) {
      awardPoints(
        10,
        `lesson-drill-${currentDrill.id}`,
        `Solved Mental Rehearsal: ${currentDrill.titleEn}`,
        `حسم التخيل التدريبي: ${currentDrill.titleAr}`,
        false
      );
    }
  };

  const handleResetCurrent = () => {
    const copy = { ...answeredMap };
    delete copy[currentDrill.id];
    persistAnswered(copy);
    setHoveredFlawId(null);
    setTappedFlawId(null);
  };

  const toggleHookCommitment = (hookId: string) => {
    setCommittedHooks((prev) => {
      const next = { ...prev, [hookId]: !prev[hookId] };
      try {
        localStorage.setItem(LESSON_HOOKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const isCurrentBookmarked = isBookmarked ? isBookmarked(currentDrill.id) : false;
  const isHookCommitted = Boolean(committedHooks[devotional.hookId]);

  const tokens = isArena
    ? {
        surface: 'rgba(10, 38, 29, 0.92)',
        surfaceMuted: 'rgba(15, 61, 46, 0.85)',
        border: 'rgba(255, 255, 255, 0.20)',
        accent: '#F59E0B',
        accentSoft: 'rgba(245, 158, 11, 0.14)',
        ink: '#FFFFFF',
        inkBody: '#E2E8F0',
        inkMuted: '#A7F3D0',
        positiveText: '#6EE7B7',
        negativeText: '#FDA4AF',
        tagText: '#FCD34D',
      }
    : {
        surface: 'var(--sc-surface)',
        surfaceMuted: 'var(--sc-surface-muted)',
        border: 'var(--sc-border)',
        accent: 'var(--sc-accent)',
        accentSoft: 'var(--sc-accent-soft)',
        ink: 'var(--sc-ink)',
        inkBody: 'var(--sc-ink-body)',
        inkMuted: 'var(--sc-ink-muted)',
        positiveText: '#047857',
        negativeText: '#BE123C',
        tagText: '#B45309',
      };

  return (
    <section
      aria-label={
        isAr
          ? 'استوديو التخيل التدريبي التطبيقي واليقين القرآني للدرس'
          : 'Lesson Mental Rehearsal & Quranic Reality Studio'
      }
      className="mt-10 rounded-3xl border p-5 sm:p-8 shadow-sm space-y-8"
      style={{
        backgroundColor: tokens.surface,
        borderColor: tokens.border,
      }}
    >
      {/* Part A: Lesson Mental Rehearsal & Real-World Tactical Drills */}
      <div className="space-y-5">
        {/* Header & Case Switcher */}
        <div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b"
          style={{ borderColor: tokens.border }}
        >
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span
                className="inline-flex items-center gap-1.5 font-black uppercase tracking-wider"
                style={{ color: tokens.accent }}
              >
                <Target className="w-4 h-4 shrink-0" />
                <span>
                  {isAr ? 'تدريب التخيل الذهني والصفقات' : 'LESSON MENTAL REHEARSAL'}
                </span>
              </span>
              <span aria-hidden="true" style={{ color: tokens.inkMuted }}>
                ·
              </span>
              <span className="tabular-nums" style={{ color: tokens.inkMuted }}>
                {isAr ? currentDrill.dealContextAr : currentDrill.dealContextEn}
              </span>
              <span aria-hidden="true" style={{ color: tokens.inkMuted }}>
                ·
              </span>
              <span className="font-black tabular-nums" style={{ color: tokens.positiveText }}>
                {isAr
                  ? `المتقن: ${solvedCount}/${drills.length}`
                  : `Solved: ${solvedCount}/${drills.length}`}
              </span>
            </div>

            <h3
              className="text-lg sm:text-xl font-black tracking-tight"
              style={{ color: tokens.ink, textWrap: 'balance' }}
            >
              {isAr ? currentDrill.titleAr : currentDrill.titleEn}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {drills.map((drill, idx) => {
              const active = idx === safeIndex;
              const picked = answeredMap[drill.id];
              const isWin = picked
                ? Boolean(drill.options.find((o) => o.id === picked)?.isCorrect)
                : false;
              return (
                <button
                  key={drill.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  style={{
                    backgroundColor: active ? tokens.accent : tokens.surfaceMuted,
                    borderColor: active ? tokens.accent : tokens.border,
                    color: active ? (isArena ? '#0F172A' : '#FFFFFF') : tokens.ink,
                  }}
                >
                  {isWin ? (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active
                          ? isArena
                            ? 'text-slate-900'
                            : 'text-amber-200'
                          : isArena
                          ? 'text-emerald-300'
                          : 'text-emerald-600'
                      }`}
                    />
                  ) : drill.isRealDeal ? (
                    <ShieldCheck
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active
                          ? isArena
                            ? 'text-slate-900'
                            : 'text-amber-200'
                          : isArena
                          ? 'text-amber-300'
                          : 'text-amber-600'
                      }`}
                    />
                  ) : null}
                  <span>{isAr ? `تمرين ${idx + 1}` : `Case ${idx + 1}`}</span>
                </button>
              );
            })}

            {bookmarkScenario && (
              <button
                type="button"
                onClick={() =>
                  bookmarkScenario({
                    id: currentDrill.id,
                    titleEn: currentDrill.titleEn,
                    titleAr: currentDrill.titleAr,
                    snippet: isAr
                      ? currentDrill.scenarioAr.slice(0, 90)
                      : currentDrill.scenarioEn.slice(0, 90),
                  })
                }
                className="min-h-[40px] min-w-[40px] p-2 rounded-xl border flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                style={{
                  backgroundColor: isCurrentBookmarked ? tokens.accentSoft : tokens.surfaceMuted,
                  borderColor: isCurrentBookmarked ? tokens.accent : tokens.border,
                  color: isCurrentBookmarked ? '#D97706' : tokens.inkMuted,
                }}
                title={isAr ? 'حفظ هذا التمرين في المفضلة' : 'Bookmark this rehearsal drill'}
              >
                <Star
                  className={`w-4 h-4 ${
                    isCurrentBookmarked ? 'fill-amber-400 text-amber-500' : ''
                  }`}
                />
              </button>
            )}
          </div>
        </div>

        {/* Guided Mental Rehearsal Cue */}
        <div
          className="p-4 sm:p-5 rounded-2xl border space-y-1.5"
          style={{
            backgroundColor: tokens.accentSoft,
            borderColor: tokens.border,
          }}
        >
          <div className="flex items-center gap-2 text-xs font-black tracking-wide" style={{ color: tokens.accent }}>
            <Eye className="w-4 h-4 shrink-0" />
            <span>
              {isAr
                ? 'تخيل تدريبي موجّه (عِش المشهد بعقلك قبل الإجابة):'
                : 'GUIDED MENTAL REHEARSAL CUE (Visualize Before Answering):'}
            </span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed font-semibold" style={{ color: tokens.ink }}>
            {isAr ? currentDrill.visualizationCueAr : currentDrill.visualizationCueEn}
          </p>
        </div>

        {/* Verified Real-World Deal Line */}
        {currentDrill.isRealDeal && (
          <div
            className="px-4 py-2.5 rounded-xl border flex flex-wrap items-center gap-2 text-xs font-bold"
            style={{
              backgroundColor: tokens.surfaceMuted,
              borderColor: tokens.accent,
              color: tokens.ink,
            }}
          >
            <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="font-black" style={{ color: tokens.accent }}>
              {isAr ? 'صفقة حقيقية موثقة من الواقع' : 'Verified Real-World Deal'}
            </span>
            {(currentDrill.realDealEntityAr || currentDrill.realDealEntityEn) && (
              <>
                <span aria-hidden="true" style={{ color: tokens.inkMuted }}>
                  ·
                </span>
                <span className="font-semibold">
                  {isAr ? currentDrill.realDealEntityAr : currentDrill.realDealEntityEn}
                </span>
              </>
            )}
          </div>
        )}

        {/* Scenario Briefing */}
        <div
          className="p-4 sm:p-5 rounded-2xl border text-sm sm:text-base leading-relaxed"
          style={{
            backgroundColor: tokens.surfaceMuted,
            borderColor: tokens.border,
            color: tokens.inkBody,
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
              style={{
                backgroundColor: tokens.accentSoft,
                color: tokens.accent,
              }}
            >
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <span
                className="text-xs font-black uppercase tracking-wider block"
                style={{ color: tokens.accent }}
              >
                {isAr ? 'موقف التفاوض الواقعي:' : 'TACTICAL SITUATION BRIEF:'}
              </span>
              <p className="font-semibold text-sm sm:text-[15px]" style={{ color: tokens.ink }}>
                {isAr ? currentDrill.scenarioAr : currentDrill.scenarioEn}
              </p>
            </div>
          </div>
        </div>

        {/* Question Prompt */}
        <div>
          <h4 className="text-sm sm:text-base font-black" style={{ color: tokens.ink }}>
            {isAr ? currentDrill.questionAr : currentDrill.questionEn}
          </h4>
        </div>

        {/* 4 MCQ Tactical Options */}
        <div className="space-y-3">
          {currentDrill.options.map((opt, idx) => {
            const isSelected = activeSelectedId === opt.id;
            let borderStyle = tokens.border;
            let bgStyle = isArena ? 'rgba(255, 255, 255, 0.05)' : tokens.surface;
            let indicatorIcon = null;

            if (isAnswered) {
              if (opt.isCorrect) {
                borderStyle = '#10B981';
                bgStyle = 'rgba(16, 185, 129, 0.12)';
                indicatorIcon = (
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 ${isArena ? 'text-emerald-300' : 'text-emerald-600'}`}
                  />
                );
              } else if (isSelected && !opt.isCorrect) {
                borderStyle = '#F43F5E';
                bgStyle = 'rgba(244, 63, 94, 0.12)';
                indicatorIcon = (
                  <XCircle
                    className={`w-5 h-5 shrink-0 ${isArena ? 'text-rose-300' : 'text-rose-600'}`}
                  />
                );
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(opt)}
                className="w-full p-4 rounded-2xl border text-start flex items-start gap-3.5 transition-all cursor-pointer disabled:cursor-default hover:border-amber-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                style={{
                  borderColor: isSelected && !isAnswered ? tokens.accent : borderStyle,
                  backgroundColor: bgStyle,
                }}
              >
                <span
                  className="w-7 h-7 rounded-lg border text-xs font-black flex items-center justify-center shrink-0 mt-0.5 tabular-nums"
                  style={{
                    borderColor: isAnswered && opt.isCorrect ? '#10B981' : tokens.border,
                    backgroundColor:
                      isAnswered && opt.isCorrect
                        ? '#10B981'
                        : isSelected
                        ? tokens.accent
                        : tokens.surfaceMuted,
                    color:
                      (isAnswered && opt.isCorrect) || isSelected
                        ? isArena && isSelected && !(isAnswered && opt.isCorrect)
                          ? '#0F172A'
                          : '#FFFFFF'
                        : tokens.ink,
                  }}
                >
                  {String.fromCharCode(65 + idx)}
                </span>

                <span
                  className="flex-1 text-xs sm:text-sm font-semibold leading-relaxed"
                  style={{ color: tokens.ink }}
                >
                  {isAr ? opt.textAr : opt.textEn}
                </span>

                {indicatorIcon}
              </button>
            );
          })}
        </div>

        {/* Tactical Feedback + Why Others Fail Animated Tooltips */}
        <AnimatePresence>
          {isAnswered && correctOption && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22 }}
              className="p-5 sm:p-6 rounded-2xl border space-y-5 shadow-sm"
              style={{
                backgroundColor: tokens.surfaceMuted,
                borderColor: selectedOption?.isCorrect ? '#10B981' : '#F43F5E',
              }}
            >
              {/* Outcome Header */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b"
                style={{ borderColor: tokens.border }}
              >
                <div className="flex items-center gap-2 text-xs font-black tabular-nums">
                  {selectedOption?.isCorrect ? (
                    <span className="inline-flex items-center gap-1.5" style={{ color: tokens.positiveText }}>
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>
                        {isAr ? 'حسم عقلي وتكتيكي متقن · +10 XP' : 'WINNING CLOSER INSTINCT · +10 XP'}
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5" style={{ color: tokens.negativeText }}>
                      <XCircle className="w-4 h-4 shrink-0" />
                      <span>
                        {isAr ? 'تسريب في السيطرة التفاوضية — راجع التشريح' : 'FRAME LEAK DETECTED — STUDY BREAKDOWN'}
                      </span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetCurrent}
                    className="min-h-[40px] px-2.5 flex items-center gap-1.5 text-xs font-bold cursor-pointer hover:opacity-80 whitespace-nowrap shrink-0"
                    style={{ color: tokens.inkMuted }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إعادة التخيل' : 'Retry'}</span>
                  </button>

                  {safeIndex < drills.length - 1 && (
                    <button
                      type="button"
                      onClick={() => setCurrentIndex(safeIndex + 1)}
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                      style={{
                        backgroundColor: tokens.accent,
                        color: isArena ? '#0F172A' : '#FFFFFF',
                      }}
                    >
                      <span>{isAr ? 'التمرين التالي' : 'Next Case'}</span>
                      {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                    </button>
                  )}
                </div>
              </div>

              {/* Why Option X Actually Worked */}
              <div
                className="p-4 rounded-xl border space-y-2"
                style={{
                  backgroundColor: tokens.surface,
                  borderColor: 'rgba(16, 185, 129, 0.45)',
                }}
              >
                <div className="flex items-center gap-2 text-xs font-black" style={{ color: tokens.positiveText }}>
                  <Zap className="w-4 h-4 shrink-0" />
                  <span>
                    {isAr
                      ? `لماذا نجح الخيار (${String.fromCharCode(
                          65 + currentDrill.options.findIndex((o) => o.isCorrect)
                        )}) فعلياً في الصفقة؟`
                      : `WHY OPTION ${String.fromCharCode(
                          65 + currentDrill.options.findIndex((o) => o.isCorrect)
                        )} ACTUALLY WORKED:`}
                  </span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed font-medium" style={{ color: tokens.inkBody }}>
                  {isAr ? correctOption.winnerRationaleAr : correctOption.winnerRationaleEn}
                </p>
              </div>

              {/* Why Others Fail + Interactive Tooltips */}
              <div ref={flawListRef} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black" style={{ color: tokens.negativeText }}>
                  <div className="flex items-center gap-2">
                    <Scale className="w-4 h-4 shrink-0" />
                    <span>
                      {isAr
                        ? 'لماذا تفشل الخيارات الأخرى؟ (مرّر أو اضغط للتشريح النفسي)'
                        : 'WHY OTHERS FAIL (Hover or Tap for Psychological Flaw)'}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium" style={{ color: tokens.inkMuted }}>
                    {isAr ? 'اضغط للتثبيت على الموبايل' : 'Tap to toggle on mobile'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {currentDrill.options.map((opt, idx) => {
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
                          backgroundColor: tokens.surface,
                          borderColor: isTooltipOpen
                            ? tokens.accent
                            : wasPickedWrong
                            ? 'rgba(244, 63, 94, 0.55)'
                            : tokens.border,
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-black">
                            <AlertTriangle
                              className={`w-3.5 h-3.5 shrink-0 ${
                                wasPickedWrong ? 'text-rose-500' : 'text-amber-500'
                              }`}
                            />
                            <span style={{ color: wasPickedWrong ? tokens.negativeText : tokens.ink }}>
                              {isAr ? `الخيار (${letter})` : `Option ${letter}`}
                              {wasPickedWrong
                                ? isAr
                                  ? ' · اختيارك'
                                  : ' · Your Pick'
                                : ''}
                            </span>
                            {flawTag && (
                              <>
                                <span aria-hidden="true" style={{ color: tokens.inkMuted }}>
                                  ·
                                </span>
                                <span className="font-bold" style={{ color: tokens.tagText }}>
                                  {flawTag}
                                </span>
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
                              className="min-h-[40px] px-3 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                              style={{
                                backgroundColor: isTooltipOpen ? tokens.accent : tokens.surfaceMuted,
                                borderColor: isTooltipOpen ? tokens.accent : tokens.border,
                                color: isTooltipOpen
                                  ? isArena
                                    ? '#0F172A'
                                    : '#FFFFFF'
                                  : tokens.accent,
                              }}
                            >
                              <Info className="w-3.5 h-3.5 shrink-0" />
                              <span>
                                {isTooltipOpen
                                  ? isAr
                                    ? 'إخفاء التشريح النفسي'
                                    : 'Hide Psychology'
                                  : isAr
                                  ? 'لماذا يفشل نفسياً؟'
                                  : 'Why This Fails Psychologically'}
                              </span>
                            </button>
                          )}
                        </div>

                        <p className="text-xs leading-relaxed" style={{ color: tokens.inkBody }}>
                          {isAr ? opt.amateurFlawAr : opt.amateurFlawEn}
                        </p>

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
                                backgroundColor: tokens.surfaceMuted,
                                borderColor: tokens.accent,
                              }}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2 text-xs font-black" style={{ color: tokens.accent }}>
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
                                  className="p-1.5 rounded-md hover:bg-slate-200/20 cursor-pointer shrink-0"
                                  aria-label={isAr ? 'إغلاق التلميح' : 'Close tooltip'}
                                >
                                  <X className="w-3.5 h-3.5" style={{ color: tokens.inkMuted }} />
                                </button>
                              </div>
                              <p
                                className="mt-1.5 text-xs leading-relaxed font-medium"
                                style={{ color: tokens.ink }}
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

              {/* Sovereign Operating Law */}
              <div
                className="p-3.5 rounded-xl border flex items-start gap-3"
                style={{
                  backgroundColor: tokens.accentSoft,
                  borderColor: tokens.border,
                }}
              >
                <Brain className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tokens.accent }} />
                <div className="text-xs sm:text-sm">
                  <span className="font-black" style={{ color: tokens.accent }}>
                    {isAr ? 'القاعدة السيادية الحاكمة: ' : 'SOVEREIGN OPERATING LAW: '}
                  </span>
                  <span className="font-semibold" style={{ color: tokens.ink }}>
                    {isAr ? correctOption.principleAr : correctOption.principleEn}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Divider between Mental Drills & Quranic Lesson Anchor */}
      <div className="border-t" style={{ borderColor: tokens.border }} />

      {/* Part B: 4-Part Quranic & Sahaba Lesson Devotional Block */}
      <div className="space-y-6">
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b"
          style={{ borderColor: tokens.border }}
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 font-black" style={{ color: tokens.accent }}>
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'واقعيات الدرس' : 'LESSON QURANIC ANCHOR'}</span>
              </span>
              <span aria-hidden="true" style={{ color: tokens.inkMuted }}>
                ·
              </span>
              <span style={{ color: tokens.inkMuted }}>
                {isAr ? devotional.kickerAr : devotional.kickerEn}
              </span>
            </div>
            <h3
              className="text-lg sm:text-xl font-black tracking-tight"
              style={{ color: tokens.ink, textWrap: 'balance' }}
            >
              {isAr ? devotional.titleAr : devotional.titleEn}
            </h3>
          </div>
        </div>

        {/* 1) Quranic Ayah & Reference */}
        <div
          className="rounded-2xl border px-5 py-4 text-center space-y-1.5"
          style={{
            backgroundColor: tokens.accentSoft,
            borderColor: tokens.border,
          }}
        >
          <p className="text-base sm:text-lg font-black leading-relaxed" style={{ color: tokens.ink }}>
            {isAr ? devotional.quranVerseAr : devotional.quranVerseEn}
          </p>
          <p className="text-xs font-bold" style={{ color: tokens.accent }}>
            {isAr ? devotional.quranRefAr : devotional.quranRefEn}
          </p>
        </div>

        {/* 2) Immutable Reality Law & What Allah Wants Here */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            className="rounded-2xl border p-4 space-y-2"
            style={{
              backgroundColor: tokens.surfaceMuted,
              borderColor: tokens.border,
            }}
          >
            <h4 className="text-xs font-black tracking-wide" style={{ color: tokens.accent }}>
              {isAr
                ? 'قانون الواقع القرآني الثابت في هذا الدرس:'
                : 'Immutable Quranic Law of Reality Here:'}
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed font-medium" style={{ color: tokens.inkBody }}>
              {isAr ? devotional.realityLawAr : devotional.realityLawEn}
            </p>
          </div>

          <div
            className="rounded-2xl border p-4 space-y-2"
            style={{
              backgroundColor: tokens.surfaceMuted,
              borderColor: tokens.border,
            }}
          >
            <h4 className="text-xs font-black tracking-wide" style={{ color: tokens.positiveText }}>
              {isAr
                ? 'ماذا يريد الله منك في هذا الموقف تحديداً؟'
                : 'What Allah Asks of You in This Exact Situation:'}
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed font-medium" style={{ color: tokens.inkBody }}>
              {isAr ? devotional.whatAllahWantsAr : devotional.whatAllahWantsEn}
            </p>
          </div>
        </div>

        {/* 3) 2026 Sahaba Mindset */}
        <div
          className="rounded-2xl border p-4 sm:p-5 space-y-2"
          style={{
            backgroundColor: tokens.surfaceMuted,
            borderColor: tokens.border,
          }}
        >
          <div className="flex items-center gap-2 text-xs font-black" style={{ color: tokens.positiveText }}>
            <Compass className="w-4 h-4 shrink-0" />
            <span>
              {isAr
                ? `عقلية الصحابة لو أداروا هذا الدرس اليوم في 2026 · ${devotional.companionNameAr}`
                : `2026 Sahaba Operating Mindset · ${devotional.companionNameEn}`}
            </span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed font-medium" style={{ color: tokens.inkBody }}>
            {isAr ? devotional.companion2026Ar : devotional.companion2026En}
          </p>
        </div>

        {/* 4) Du'a Prayer & Interactive Action Hook */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div
            className="lg:col-span-5 rounded-2xl border p-4 space-y-2 flex flex-col justify-between"
            style={{
              backgroundColor: tokens.surfaceMuted,
              borderColor: tokens.border,
            }}
          >
            <div className="flex items-center gap-2 text-xs font-black" style={{ color: tokens.accent }}>
              <HeartHandshake className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'دعاء الثبات والفتح قبل التنفيذ:' : 'Prophetic Du’a & Alignment:'}</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed font-bold" style={{ color: tokens.ink }}>
              {isAr ? devotional.duaPrayerAr : devotional.duaPrayerEn}
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.16 }}
            onClick={() => toggleHookCommitment(devotional.hookId)}
            aria-pressed={isHookCommitted}
            className="lg:col-span-7 text-start rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            style={{
              backgroundColor: isHookCommitted ? 'rgba(16, 185, 129, 0.11)' : tokens.surfaceMuted,
              borderColor: isHookCommitted ? '#10B981' : tokens.border,
            }}
          >
            <div className="space-y-1.5">
              <div className="flex items-start justify-between gap-3">
                <span
                  className="text-xs font-black flex items-center gap-1.5"
                  style={{ color: isHookCommitted ? tokens.positiveText : tokens.accent }}
                >
                  <Zap className="w-4 h-4 shrink-0" />
                  <span>
                    {isAr
                      ? `هوك التطبيق العملي: ${devotional.hookHeadlineAr}`
                      : `Execution Hook: ${devotional.hookHeadlineEn}`}
                  </span>
                </span>
                {isHookCommitted ? (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isArena ? 'text-emerald-300' : 'text-emerald-600'
                    }`}
                  />
                ) : (
                  <Circle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tokens.inkMuted }} />
                )}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed font-medium" style={{ color: tokens.inkBody }}>
                {isAr ? devotional.hookActionAr : devotional.hookActionEn}
              </p>
            </div>

            <span
              className="text-[11px] font-bold pt-2 border-t w-full block"
              style={{
                borderColor: tokens.border,
                color: isHookCommitted ? tokens.positiveText : tokens.inkMuted,
              }}
            >
              {isHookCommitted
                ? isAr
                  ? 'تم تثبيت العهد الميداني لهذا الدرس'
                  : 'Committed Active Field Pact'
                : isAr
                ? 'اضغط لتثبيت التعهد بتنفيذ هذا الواجب اليوم'
                : 'Tap to commit executing this micro-habit today'}
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
