import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DIAGNOSTIC_QUESTIONS,
  PillarKey,
  SM2_FLASHCARDS,
  SMART_PILLARS,
} from '../data/smartStudyOsData';

export const SMART_STUDY_STORAGE_KEY = 'sc_smart_study_os_v1';

/** 0=Again, 1=Hard, 2=Good, 3=Easy */
export type Sm2Quality = 0 | 1 | 2 | 3;

export interface Sm2CardRecord {
  cardId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  dueDate: string; // YYYY-MM-DD local date
  lapses: number;
  lastReviewed?: string;
}

export interface FeynmanEntry {
  id: string;
  conceptId: string;
  text: string;
  simpleCheck: boolean;
  exampleCheck: boolean;
  actionCheck: boolean;
  createdAt: string;
}

export interface SmartStudyOsState {
  intensity: 5 | 10 | 20;
  lastDayKey: string;
  todayReviews: number;
  todayDrills: number;
  todayFeynman: number;
  todayActionDone: boolean;
  sm2: Record<string, Sm2CardRecord>;
  heatmap: Record<string, number>; // YYYY-MM-DD -> activity count
  activeWeek: number;
  weeklyChecked: Record<number, string[]>;
  weeklyNotes: Record<number, string>;
  weeklyCompleted: number[];
  feynmanEntries: FeynmanEntry[];
  diagnosticDone: boolean;
  diagnosticScores: Partial<Record<PillarKey, number>>;
  pillarStats: Record<PillarKey, { correct: number; total: number }>;
  totalReviewsAllTime: number;
  totalDrillsAllTime: number;
}

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysKey(baseKey: string, days: number): string {
  const [y, m, d] = baseKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + days);
  return getLocalDateKey(dt);
}

/** Pure SM-2 interval preview for button labels and real scheduling */
export function computeNextSm2(
  prev: Sm2CardRecord | undefined,
  cardId: string,
  quality: Sm2Quality,
  todayKey = getLocalDateKey()
): Sm2CardRecord {
  const baseEase = prev?.easeFactor ?? 2.5;
  const baseReps = prev?.repetitions ?? 0;
  const baseInterval = prev?.intervalDays ?? 0;
  const baseLapses = prev?.lapses ?? 0;

  let nextEase = baseEase;
  let nextReps = baseReps;
  let nextInterval = 1;
  let nextLapses = baseLapses;

  if (quality === 0) {
    // Again: reset streak, bring back tomorrow (and keep eligible for extra review today)
    nextReps = 0;
    nextInterval = 1;
    nextLapses = baseLapses + 1;
    nextEase = Math.max(1.3, baseEase - 0.2);
  } else if (quality === 1) {
    // Hard
    nextReps = Math.max(1, baseReps);
    nextInterval = baseInterval <= 1 ? 2 : Math.max(2, Math.round(baseInterval * 1.2));
    nextEase = Math.max(1.3, baseEase - 0.14);
  } else if (quality === 2) {
    // Good
    nextReps = baseReps + 1;
    if (nextReps === 1) nextInterval = 1;
    else if (nextReps === 2) nextInterval = 4;
    else nextInterval = Math.max(5, Math.round(baseInterval * baseEase));
    nextEase = baseEase;
  } else {
    // Easy
    nextReps = baseReps + 1;
    if (nextReps === 1) nextInterval = 3;
    else if (nextReps === 2) nextInterval = 7;
    else nextInterval = Math.max(8, Math.round(baseInterval * baseEase * 1.3));
    nextEase = Math.min(3.0, baseEase + 0.15);
  }

  return {
    cardId,
    easeFactor: Number(nextEase.toFixed(2)),
    intervalDays: nextInterval,
    repetitions: nextReps,
    dueDate: addDaysKey(todayKey, nextInterval),
    lapses: nextLapses,
    lastReviewed: todayKey,
  };
}

function createEmptyPillarStats(): Record<PillarKey, { correct: number; total: number }> {
  return {
    foundations: { correct: 0, total: 0 },
    offers: { correct: 0, total: 0 },
    demand: { correct: 0, total: 0 },
    closing: { correct: 0, total: 0 },
    mastery: { correct: 0, total: 0 },
  };
}

function createDefaultState(): SmartStudyOsState {
  return {
    intensity: 10,
    lastDayKey: getLocalDateKey(),
    todayReviews: 0,
    todayDrills: 0,
    todayFeynman: 0,
    todayActionDone: false,
    sm2: {},
    heatmap: {},
    activeWeek: 1,
    weeklyChecked: {},
    weeklyNotes: {},
    weeklyCompleted: [],
    feynmanEntries: [],
    diagnosticDone: false,
    diagnosticScores: {},
    pillarStats: createEmptyPillarStats(),
    totalReviewsAllTime: 0,
    totalDrillsAllTime: 0,
  };
}

function loadState(): SmartStudyOsState {
  const today = getLocalDateKey();
  try {
    const raw = window.localStorage.getItem(SMART_STUDY_STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<SmartStudyOsState>;
    const isSameDay = parsed.lastDayKey === today;
    return {
      intensity: parsed.intensity === 5 || parsed.intensity === 20 ? parsed.intensity : 10,
      lastDayKey: today,
      todayReviews: isSameDay && typeof parsed.todayReviews === 'number' ? parsed.todayReviews : 0,
      todayDrills: isSameDay && typeof parsed.todayDrills === 'number' ? parsed.todayDrills : 0,
      todayFeynman: isSameDay && typeof parsed.todayFeynman === 'number' ? parsed.todayFeynman : 0,
      todayActionDone: isSameDay ? Boolean(parsed.todayActionDone) : false,
      sm2: parsed.sm2 && typeof parsed.sm2 === 'object' ? parsed.sm2 : {},
      heatmap: parsed.heatmap && typeof parsed.heatmap === 'object' ? parsed.heatmap : {},
      activeWeek:
        typeof parsed.activeWeek === 'number' && parsed.activeWeek >= 1 && parsed.activeWeek <= 4
          ? parsed.activeWeek
          : 1,
      weeklyChecked:
        parsed.weeklyChecked && typeof parsed.weeklyChecked === 'object' ? parsed.weeklyChecked : {},
      weeklyNotes:
        parsed.weeklyNotes && typeof parsed.weeklyNotes === 'object' ? parsed.weeklyNotes : {},
      weeklyCompleted: Array.isArray(parsed.weeklyCompleted) ? parsed.weeklyCompleted : [],
      feynmanEntries: Array.isArray(parsed.feynmanEntries) ? parsed.feynmanEntries : [],
      diagnosticDone: Boolean(parsed.diagnosticDone),
      diagnosticScores:
        parsed.diagnosticScores && typeof parsed.diagnosticScores === 'object'
          ? parsed.diagnosticScores
          : {},
      pillarStats:
        parsed.pillarStats && typeof parsed.pillarStats === 'object'
          ? { ...createEmptyPillarStats(), ...parsed.pillarStats }
          : createEmptyPillarStats(),
      totalReviewsAllTime:
        typeof parsed.totalReviewsAllTime === 'number' ? parsed.totalReviewsAllTime : 0,
      totalDrillsAllTime:
        typeof parsed.totalDrillsAllTime === 'number' ? parsed.totalDrillsAllTime : 0,
    };
  } catch {
    return createDefaultState();
  }
}

export function useSmartStudyOs(
  onAwardPoints: (
    delta: number,
    actionKey: string,
    reasonEn: string,
    reasonAr: string,
    allowRepeat?: boolean
  ) => void
) {
  const [state, setState] = useState<SmartStudyOsState>(loadState);
  const todayKey = getLocalDateKey();

  useEffect(() => {
    try {
      window.localStorage.setItem(SMART_STUDY_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing errors gracefully
    }
  }, [state]);

  const setIntensity = useCallback((intensity: 5 | 10 | 20) => {
    setState((prev) => ({ ...prev, intensity }));
  }, []);

  const toggleTodayAction = useCallback(() => {
    const isCurrentlyDone = state.lastDayKey === todayKey && state.todayActionDone;
    const nextDone = !isCurrentlyDone;
    setState((prev) => {
      const prevDoneToday = prev.lastDayKey === todayKey ? prev.todayActionDone : false;
      const computedNext = !prevDoneToday;
      const nextHeat = { ...prev.heatmap };
      if (computedNext) {
        nextHeat[todayKey] = (nextHeat[todayKey] || 0) + 2;
      }
      return {
        ...prev,
        lastDayKey: todayKey,
        todayReviews: prev.lastDayKey === todayKey ? prev.todayReviews : 0,
        todayDrills: prev.lastDayKey === todayKey ? prev.todayDrills : 0,
        todayFeynman: prev.lastDayKey === todayKey ? prev.todayFeynman : 0,
        todayActionDone: computedNext,
        heatmap: nextHeat,
      };
    });
    if (nextDone) {
      onAwardPoints(
        25,
        `smart-daily-action-${todayKey}`,
        'Completed Daily Field Action',
        'إنجاز المهمة الميدانية اليومية'
      );
    }
  }, [todayKey, state.lastDayKey, state.todayActionDone, onAwardPoints]);

  const reviewCard = useCallback(
    (cardId: string, pillarId: PillarKey, quality: Sm2Quality) => {
      setState((prev) => {
        const nextRecord = computeNextSm2(prev.sm2[cardId], cardId, quality, todayKey);
        const curStat = prev.pillarStats[pillarId] || { correct: 0, total: 0 };
        const isPass = quality >= 2;
        return {
          ...prev,
          lastDayKey: todayKey,
          todayReviews: (prev.lastDayKey === todayKey ? prev.todayReviews : 0) + 1,
          totalReviewsAllTime: prev.totalReviewsAllTime + 1,
          sm2: {
            ...prev.sm2,
            [cardId]: nextRecord,
          },
          heatmap: {
            ...prev.heatmap,
            [todayKey]: (prev.heatmap[todayKey] || 0) + 1,
          },
          pillarStats: {
            ...prev.pillarStats,
            [pillarId]: {
              correct: curStat.correct + (isPass ? 1 : 0),
              total: curStat.total + 1,
            },
          },
        };
      });

      onAwardPoints(
        quality >= 2 ? 8 : 4,
        `sm2-${cardId}-${todayKey}`,
        'Spaced Repetition Recall',
        'تثبيت بطاقة بالتكرار المتباعد',
        true
      );
    },
    [todayKey, onAwardPoints]
  );

  /** Push a missed drill's linked concept immediately into today's SM-2 queue */
  const enqueueCardDueNow = useCallback(
    (cardId: string) => {
      setState((prev) => {
        const existing = prev.sm2[cardId];
        return {
          ...prev,
          sm2: {
            ...prev.sm2,
            [cardId]: {
              cardId,
              easeFactor: existing ? Math.max(1.3, existing.easeFactor - 0.1) : 2.35,
              intervalDays: 0,
              repetitions: 0,
              dueDate: todayKey,
              lapses: (existing?.lapses ?? 0) + 1,
              lastReviewed: existing?.lastReviewed,
            },
          },
        };
      });
    },
    [todayKey]
  );

  const recordDrillResult = useCallback(
    (pillarId: PillarKey, linkedCardId: string, isCorrect: boolean) => {
      setState((prev) => {
        const curStat = prev.pillarStats[pillarId] || { correct: 0, total: 0 };
        const nextSm2 = { ...prev.sm2 };
        if (!isCorrect) {
          const existing = nextSm2[linkedCardId];
          nextSm2[linkedCardId] = {
            cardId: linkedCardId,
            easeFactor: existing ? Math.max(1.3, existing.easeFactor - 0.1) : 2.35,
            intervalDays: 0,
            repetitions: 0,
            dueDate: todayKey,
            lapses: (existing?.lapses ?? 0) + 1,
            lastReviewed: existing?.lastReviewed,
          };
        }
        return {
          ...prev,
          lastDayKey: todayKey,
          todayDrills: (prev.lastDayKey === todayKey ? prev.todayDrills : 0) + 1,
          totalDrillsAllTime: prev.totalDrillsAllTime + 1,
          sm2: nextSm2,
          heatmap: {
            ...prev.heatmap,
            [todayKey]: (prev.heatmap[todayKey] || 0) + 1,
          },
          pillarStats: {
            ...prev.pillarStats,
            [pillarId]: {
              correct: curStat.correct + (isCorrect ? 1 : 0),
              total: curStat.total + 1,
            },
          },
        };
      });

      onAwardPoints(
        isCorrect ? 15 : 6,
        `interleaved-${linkedCardId}-${todayKey}`,
        isCorrect ? 'Nailed Interleaved Field Drill' : 'Practiced Field Drill',
        isCorrect ? 'حل موقف ميداني متداخل بنجاح' : 'محاولة وتعلم من موقف ميداني',
        true
      );
    },
    [todayKey, onAwardPoints]
  );

  const saveFeynmanEntry = useCallback(
    (entry: Omit<FeynmanEntry, 'id' | 'createdAt'>, pillarId: PillarKey) => {
      const id = `feyn-${Date.now()}`;
      const createdAt = todayKey;
      const checkScore =
        (entry.simpleCheck ? 1 : 0) + (entry.exampleCheck ? 1 : 0) + (entry.actionCheck ? 1 : 0);

      setState((prev) => {
        const curStat = prev.pillarStats[pillarId] || { correct: 0, total: 0 };
        return {
          ...prev,
          lastDayKey: todayKey,
          todayFeynman: (prev.lastDayKey === todayKey ? prev.todayFeynman : 0) + 1,
          feynmanEntries: [{ ...entry, id, createdAt }, ...prev.feynmanEntries].slice(0, 30),
          heatmap: {
            ...prev.heatmap,
            [todayKey]: (prev.heatmap[todayKey] || 0) + 2,
          },
          pillarStats: {
            ...prev.pillarStats,
            [pillarId]: {
              correct: curStat.correct + (checkScore >= 2 ? 1 : 0),
              total: curStat.total + 1,
            },
          },
        };
      });

      onAwardPoints(
        20,
        `feynman-${entry.conceptId}-${todayKey}`,
        'Saved Feynman Teach-Back',
        'توثيق شرح فاينمان التطبيقي'
      );
    },
    [todayKey, onAwardPoints]
  );

  const deleteFeynmanEntry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      feynmanEntries: prev.feynmanEntries.filter((e) => e.id !== id),
    }));
  }, []);

  const setActiveWeek = useCallback((week: number) => {
    setState((prev) => ({ ...prev, activeWeek: week }));
  }, []);

  const toggleWeeklyStep = useCallback(
    (week: number, stepId: string, totalSteps: number, xpReward: number) => {
      const currentList = state.weeklyChecked[week] || [];
      const currentlyExists = currentList.includes(stepId);
      const predictedNextList = currentlyExists
        ? currentList.filter((s) => s !== stepId)
        : [...currentList, stepId];
      const willEarnBadge =
        predictedNextList.length >= totalSteps && !state.weeklyCompleted.includes(week);

      setState((prev) => {
        const cur = prev.weeklyChecked[week] || [];
        const exists = cur.includes(stepId);
        const nextList = exists ? cur.filter((s) => s !== stepId) : [...cur, stepId];
        const allDone = nextList.length >= totalSteps;
        const alreadyCompleted = prev.weeklyCompleted.includes(week);
        return {
          ...prev,
          weeklyChecked: { ...prev.weeklyChecked, [week]: nextList },
          weeklyCompleted:
            allDone && !alreadyCompleted ? [...prev.weeklyCompleted, week] : prev.weeklyCompleted,
          heatmap: !exists
            ? { ...prev.heatmap, [todayKey]: (prev.heatmap[todayKey] || 0) + 1 }
            : prev.heatmap,
        };
      });
      if (willEarnBadge) {
        onAwardPoints(
          xpReward,
          `weekly-challenge-w${week}`,
          `Unlocked Week ${week} Field Challenge Badge`,
          `إتمام التحدي الأسبوعي رقم ${week} وفتح الوسام`
        );
      }
    },
    [todayKey, state.weeklyChecked, state.weeklyCompleted, onAwardPoints]
  );

  const setWeeklyNote = useCallback((week: number, note: string) => {
    setState((prev) => ({
      ...prev,
      weeklyNotes: { ...prev.weeklyNotes, [week]: note },
    }));
  }, []);

  const saveDiagnostic = useCallback(
    (answers: Partial<Record<string, number>>) => {
      const scores: Partial<Record<PillarKey, number>> = {};
      for (const q of DIAGNOSTIC_QUESTIONS) {
        const choiceIdx = answers[q.id];
        if (typeof choiceIdx === 'number' && choiceIdx >= 0 && choiceIdx < 3) {
          scores[q.pillarId] = q.scores[choiceIdx];
        }
      }
      setState((prev) => ({
        ...prev,
        diagnosticDone: true,
        diagnosticScores: scores,
        heatmap: {
          ...prev.heatmap,
          [todayKey]: (prev.heatmap[todayKey] || 0) + 2,
        },
      }));
      onAwardPoints(
        30,
        `smart-diagnostic-${todayKey}`,
        'Completed 5-Pillar Mastery Diagnostic',
        'إتمام تشخيص الركائز الخمس'
      );
    },
    [todayKey, onAwardPoints]
  );

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2
    );
  }, [state]);

  const importBackupJson = useCallback((rawText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawText) as { data?: Partial<SmartStudyOsState> };
      const payload = parsed?.data && typeof parsed.data === 'object' ? parsed.data : (parsed as Partial<SmartStudyOsState>);
      if (!payload || typeof payload !== 'object') {
        return { ok: false, error: 'invalid_format' };
      }
      const fallback = createDefaultState();
      setState({
        ...fallback,
        ...payload,
        sm2: payload.sm2 && typeof payload.sm2 === 'object' ? payload.sm2 : {},
        heatmap: payload.heatmap && typeof payload.heatmap === 'object' ? payload.heatmap : {},
        weeklyChecked:
          payload.weeklyChecked && typeof payload.weeklyChecked === 'object'
            ? payload.weeklyChecked
            : {},
        weeklyNotes:
          payload.weeklyNotes && typeof payload.weeklyNotes === 'object' ? payload.weeklyNotes : {},
        weeklyCompleted: Array.isArray(payload.weeklyCompleted) ? payload.weeklyCompleted : [],
        feynmanEntries: Array.isArray(payload.feynmanEntries) ? payload.feynmanEntries : [],
        pillarStats:
          payload.pillarStats && typeof payload.pillarStats === 'object'
            ? { ...createEmptyPillarStats(), ...payload.pillarStats }
            : createEmptyPillarStats(),
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'parse_error' };
    }
  }, []);

  const resetAllData = useCallback(() => {
    setState(createDefaultState());
    try {
      window.localStorage.removeItem(SMART_STUDY_STORAGE_KEY);
    } catch {
      // Ignore removal errors
    }
  }, []);

  // Computed SM-2 queue due today
  const dueCards = useMemo(() => {
    return SM2_FLASHCARDS.filter((card) => {
      const rec = state.sm2[card.id];
      if (!rec) return true; // unseen card is ready to study
      return rec.dueDate <= todayKey;
    });
  }, [state.sm2, todayKey]);

  const masteredCardsCount = useMemo(() => {
    return SM2_FLASHCARDS.filter((c) => {
      const rec = state.sm2[c.id];
      return rec && rec.intervalDays >= 4;
    }).length;
  }, [state.sm2]);

  const retentionPct = useMemo(() => {
    const records = Object.values(state.sm2);
    if (records.length === 0) return 0;
    const totalAttempts = Object.values(state.pillarStats).reduce((s, p) => s + p.total, 0);
    const totalCorrect = Object.values(state.pillarStats).reduce((s, p) => s + p.correct, 0);
    if (totalAttempts === 0) return 0;
    return Math.round((totalCorrect / totalAttempts) * 100);
  }, [state.sm2, state.pillarStats]);

  // Live 5-Pillar Mastery Scores (0-100) powering the SVG Radar & weakest-spot engine
  const pillarScores = useMemo<Record<PillarKey, number>>(() => {
    const out = {} as Record<PillarKey, number>;
    for (const p of SMART_PILLARS) {
      const baseline = state.diagnosticScores[p.id] ?? 42;
      const stat = state.pillarStats[p.id] || { correct: 0, total: 0 };
      if (stat.total === 0) {
        out[p.id] = baseline;
      } else {
        const liveAcc = (stat.correct / stat.total) * 100;
        const weight = Math.min(0.75, stat.total / 10);
        out[p.id] = Math.round(baseline * (1 - weight) + liveAcc * weight);
      }
      out[p.id] = Math.max(12, Math.min(100, out[p.id]));
    }
    return out;
  }, [state.diagnosticScores, state.pillarStats]);

  const weakestPillar = useMemo<PillarKey>(() => {
    let minKey: PillarKey = 'foundations';
    let minScore = Infinity;
    for (const p of SMART_PILLARS) {
      if (pillarScores[p.id] < minScore) {
        minScore = pillarScores[p.id];
        minKey = p.id;
      }
    }
    return minKey;
  }, [pillarScores]);

  // Last 56 days (8 weeks) activity heatmap
  const heatmapDays = useMemo(() => {
    const days: { key: string; count: number }[] = [];
    for (let i = 55; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = getLocalDateKey(d);
      days.push({ key, count: state.heatmap[key] || 0 });
    }
    return days;
  }, [state.heatmap]);

  return {
    state,
    todayKey,
    dueCards,
    masteredCardsCount,
    retentionPct,
    pillarScores,
    weakestPillar,
    heatmapDays,
    setIntensity,
    toggleTodayAction,
    reviewCard,
    enqueueCardDueNow,
    recordDrillResult,
    saveFeynmanEntry,
    deleteFeynmanEntry,
    setActiveWeek,
    toggleWeeklyStep,
    setWeeklyNote,
    saveDiagnostic,
    exportBackupJson,
    importBackupJson,
    resetAllData,
  };
}
