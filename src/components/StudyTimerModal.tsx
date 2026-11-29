import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  X,
  Minimize2,
  Award,
  Sparkles,
  Coffee,
  CheckCircle2,
} from 'lucide-react';

interface StudyTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'ar';
  onAwardPoints: (delta: number, key: string, reasonEn: string, reasonAr: string, allowRepeat?: boolean) => void;
}

export const StudyTimerModal: React.FC<StudyTimerModalProps> = ({
  isOpen,
  onClose,
  lang,
  onAwardPoints,
}) => {
  const isAr = lang === 'ar';
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [focusMinutes, setFocusMinutes] = useState<number>(25);
  const [breakMinutes, setBreakMinutes] = useState<number>(5);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [completedSessions, setCompletedSessions] = useState<number>(0);
  const [congratsMsg, setCongratsMsg] = useState<string | null>(null);

  const totalTimeSeconds = mode === 'focus' ? focusMinutes * 60 : breakMinutes * 60;
  const progressPct = Math.min(100, Math.round(((totalTimeSeconds - timeLeftSeconds) / totalTimeSeconds) * 100));

  const audioCtxRef = useRef<AudioContext | null>(null);

  const playChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.35); // A5
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    let interval: number;
    if (isRunning && timeLeftSeconds > 0) {
      interval = window.setInterval(() => {
        setTimeLeftSeconds((t) => t - 1);
      }, 1000);
    } else if (isRunning && timeLeftSeconds === 0) {
      setIsRunning(false);
      playChime();

      if (mode === 'focus') {
        setCompletedSessions((c) => c + 1);
        onAwardPoints(
          25,
          `pomodoro-sprint-${Date.now()}`,
          'Completed 25m Deep Work Sprint',
          'إتمام جلسة تركيز عميق (25 دقيقة)',
          true
        );
        setCongratsMsg(
          isAr
            ? 'أحسنت! أتممت جلسة التركيز بنجاح وحصلت على +25 نقطة إتقان! خذ استراحة 5 دقائق الآن.'
            : 'Well done! Sprint completed +25 Mastery XP! Take a 5-minute breather.'
        );
        setMode('break');
        setTimeLeftSeconds(breakMinutes * 60);
      } else {
        setCongratsMsg(
          isAr
            ? 'انتهت الاستراحة! جاهز لجولة تركيز جديدة ومضاعفة النتائج؟'
            : 'Break is over! Ready for another focused study sprint?'
        );
        setMode('focus');
        setTimeLeftSeconds(focusMinutes * 60);
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeftSeconds, mode, focusMinutes, breakMinutes, isAr, onAwardPoints]);

  const toggleRun = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeftSeconds(mode === 'focus' ? focusMinutes * 60 : breakMinutes * 60);
  };

  const switchMode = (newMode: 'focus' | 'break') => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeftSeconds(newMode === 'focus' ? focusMinutes * 60 : breakMinutes * 60);
  };

  const minutes = Math.floor(timeLeftSeconds / 60);
  const seconds = timeLeftSeconds % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden no-print">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            className="relative z-10 w-full max-w-sm rounded-3xl border shadow-2xl p-6 sm:p-7 space-y-6 text-center"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-border)',
              color: 'var(--sc-ink)',
            }}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Timer className="w-5 h-5" style={{ color: 'var(--sc-accent)' }} />
                <span className="text-xs font-black uppercase tracking-wider" style={{ color: 'var(--sc-accent)' }}>
                  {isAr ? 'مؤقت التركيز العلمي (بومودورو)' : 'FOCUS STUDY TIMER'}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-xl border cursor-pointer hover:bg-slate-100 transition-colors"
                style={{ borderColor: 'var(--sc-border)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mode Selector */}
            <div
              className="grid grid-cols-2 p-1 rounded-2xl border"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <button
                type="button"
                onClick={() => switchMode('focus')}
                className="py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                style={{
                  backgroundColor: mode === 'focus' ? 'var(--sc-accent)' : 'transparent',
                  color: mode === 'focus' ? '#FFFFFF' : 'var(--sc-ink-muted)',
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isAr ? 'تركيز (25 د)' : 'Focus (25m)'}</span>
              </button>
              <button
                type="button"
                onClick={() => switchMode('break')}
                className="py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                style={{
                  backgroundColor: mode === 'break' ? 'var(--sc-accent-2)' : 'transparent',
                  color: mode === 'break' ? '#FFFFFF' : 'var(--sc-ink-muted)',
                }}
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>{isAr ? 'استراحة (5 د)' : 'Break (5m)'}</span>
              </button>
            </div>

            {/* Circular Timer Visual */}
            <div className="relative py-2 flex flex-col items-center justify-center">
              <div className="text-5xl sm:text-6xl font-black font-mono tracking-tight tabular-nums" style={{ color: 'var(--sc-ink)' }}>
                {timeFormatted}
              </div>

              {/* Progress bar */}
              <div className="w-48 h-2 rounded-full bg-slate-200 mt-4 overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: mode === 'focus' ? 'var(--sc-accent)' : 'var(--sc-accent-2)',
                  }}
                />
              </div>

              <div className="flex items-center gap-2 mt-3 text-xs font-bold" style={{ color: 'var(--sc-ink-muted)' }}>
                <Award className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  {isAr ? `أتممت ${completedSessions} جولات تركيز` : `${completedSessions} focus sprints completed`}
                </span>
              </div>
            </div>

            {/* Congratulations Banner */}
            {congratsMsg && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl border text-xs font-bold leading-relaxed"
                style={{
                  backgroundColor: 'var(--sc-accent-soft)',
                  borderColor: 'var(--sc-accent)',
                  color: 'var(--sc-accent)',
                }}
              >
                {congratsMsg}
              </motion.div>
            )}

            {/* Controls */}
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetTimer}
                className="p-3.5 rounded-2xl border transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
                title={isAr ? 'إعادة ضبط' : 'Reset'}
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={toggleRun}
                className="flex-1 py-3.5 px-6 rounded-2xl font-black text-sm text-white flex items-center justify-center gap-2 cursor-pointer shadow-md transition-transform active:scale-95"
                style={{
                  backgroundColor: isRunning ? '#EF4444' : mode === 'focus' ? 'var(--sc-accent)' : 'var(--sc-accent-2)',
                }}
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>{isAr ? 'إيقاف مؤقت' : 'Pause'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{isAr ? 'ابدأ الجلسة' : 'Start Sprint'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-3.5 rounded-2xl border transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
                title={isAr ? 'تصغير وإكمال القراءة' : 'Keep running & read'}
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
