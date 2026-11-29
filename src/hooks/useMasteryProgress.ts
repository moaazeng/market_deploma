import { useCallback, useEffect, useState } from 'react';

export type FontComfortScale = 'standard' | 'comfort' | 'large';

export interface MasteryProgressState {
  points: number;
  streak: number;
  lastActiveDate: string;
  todayPoints: number;
  dailyGoal: number;
  awardedTodayKeys: string[];
  totalSessions: number;
}

const PROGRESS_STORAGE_KEY = 'sc_mastery_progress_v1';
const FONT_SCALE_STORAGE_KEY = 'sc_font_comfort_scale_v1';

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d);
}

function loadInitialProgress(): MasteryProgressState {
  const today = getLocalDateKey();
  const yesterday = getYesterdayKey();

  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as MasteryProgressState;
      if (parsed.lastActiveDate === today) {
        return {
          ...parsed,
          dailyGoal: parsed.dailyGoal || 100,
          awardedTodayKeys: Array.isArray(parsed.awardedTodayKeys) ? parsed.awardedTodayKeys : [],
        };
      }
      if (parsed.lastActiveDate === yesterday) {
        return {
          points: parsed.points + 15,
          streak: (parsed.streak || 0) + 1,
          lastActiveDate: today,
          todayPoints: 15,
          dailyGoal: parsed.dailyGoal || 100,
          awardedTodayKeys: ['daily-checkin'],
          totalSessions: (parsed.totalSessions || 0) + 1,
        };
      }
      return {
        points: (parsed.points || 0) + 10,
        streak: 1,
        lastActiveDate: today,
        todayPoints: 10,
        dailyGoal: parsed.dailyGoal || 100,
        awardedTodayKeys: ['daily-checkin'],
        totalSessions: (parsed.totalSessions || 0) + 1,
      };
    }
  } catch {
    // ignore storage parse failure cleanly
  }

  return {
    points: 25,
    streak: 1,
    lastActiveDate: today,
    todayPoints: 25,
    dailyGoal: 100,
    awardedTodayKeys: ['daily-checkin'],
    totalSessions: 1,
  };
}

export function getMasteryRank(points: number): {
  titleEn: string;
  titleAr: string;
  nextThreshold: number;
} {
  if (points >= 1500) {
    return { titleEn: 'Sovereign 403M Master', titleAr: 'سيد الإغلاق والـ 403M', nextThreshold: 3000 };
  }
  if (points >= 600) {
    return { titleEn: 'Grand Slam Architect', titleAr: 'مهندس العروض المغرية', nextThreshold: 1500 };
  }
  if (points >= 200) {
    return { titleEn: 'Field Closer', titleAr: 'مفاوض ميداني', nextThreshold: 600 };
  }
  return { titleEn: 'Curriculum Initiate', titleAr: 'باحث المنهج السيادي', nextThreshold: 200 };
}

export function useMasteryProgress() {
  const [progress, setProgress] = useState<MasteryProgressState>(loadInitialProgress);
  const [recentGainToast, setRecentGainToast] = useState<{
    delta: number;
    reasonEn: string;
    reasonAr: string;
  } | null>(null);

  const [fontScale, setFontScale] = useState<FontComfortScale>(() => {
    try {
      const saved = localStorage.getItem(FONT_SCALE_STORAGE_KEY) as FontComfortScale | null;
      if (saved === 'standard' || saved === 'comfort' || saved === 'large') return saved;
    } catch {
      // ignore
    }
    // Default comfortably +2 steps above legacy 16px
    return 'comfort';
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
    try {
      localStorage.setItem(FONT_SCALE_STORAGE_KEY, fontScale);
    } catch {
      // ignore
    }
  }, [fontScale]);

  const awardPoints = useCallback(
    (delta: number, actionKey: string, reasonEn: string, reasonAr: string, allowRepeat = false) => {
      if (delta <= 0) return;
      const today = getLocalDateKey();

      setProgress((prev) => {
        const sameDay = prev.lastActiveDate === today;
        const awardedList = sameDay ? prev.awardedTodayKeys : [];
        if (!allowRepeat && awardedList.includes(actionKey)) {
          return prev;
        }
        const nextStreak = sameDay
          ? prev.streak
          : prev.lastActiveDate === getYesterdayKey()
          ? prev.streak + 1
          : 1;

        return {
          ...prev,
          points: prev.points + delta,
          streak: nextStreak,
          lastActiveDate: today,
          todayPoints: (sameDay ? prev.todayPoints : 0) + delta,
          awardedTodayKeys: allowRepeat ? awardedList : [...awardedList, actionKey],
        };
      });

      setRecentGainToast({ delta, reasonEn, reasonAr });
      window.setTimeout(() => {
        setRecentGainToast((cur) => (cur?.reasonEn === reasonEn ? null : cur));
      }, 2600);
    },
    []
  );

  const rank = getMasteryRank(progress.points);

  return {
    progress,
    rank,
    awardPoints,
    recentGainToast,
    fontScale,
    setFontScale,
  };
}
