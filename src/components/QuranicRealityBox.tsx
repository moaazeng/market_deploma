import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Language } from '../types';
import { QURANIC_REALITY_BY_MODULE } from '../data/quranicRealityData';
import {
  BookOpen,
  Compass,
  CheckCircle2,
  Circle,
  Zap,
  ShieldCheck,
} from 'lucide-react';

interface QuranicRealityBoxProps {
  moduleId: string;
  lang: Language;
}

const HOOKS_STORAGE_KEY = 'sc_applied_reality_hooks_v1';

export const QuranicRealityBox: React.FC<QuranicRealityBoxProps> = ({ moduleId, lang }) => {
  const isAr = lang === 'ar';
  const data =
    QURANIC_REALITY_BY_MODULE[moduleId] || QURANIC_REALITY_BY_MODULE.curriculum;

  const [appliedHooks, setAppliedHooks] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(HOOKS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HOOKS_STORAGE_KEY, JSON.stringify(appliedHooks));
    } catch {
      // ignore storage quota errors
    }
  }, [appliedHooks]);

  const toggleHookCommitment = (hookId: string) => {
    setAppliedHooks((prev) => ({
      ...prev,
      [hookId]: !prev[hookId],
    }));
  };

  const committedCount = data.hooks.filter((h) => Boolean(appliedHooks[h.id])).length;

  return (
    <section
      aria-label={isAr ? 'واقعيات وقوانين الواقع في القرآن وعقلية الصحابة' : 'Reality Laws & Quranic Guidance'}
      className="my-12 rounded-3xl border p-6 sm:p-9 shadow-sm space-y-7"
      style={{
        backgroundColor: 'var(--sc-surface)',
        borderColor: 'var(--sc-border)',
      }}
    >
      {/* Editorial Header (Zero Pill Sandwiches, Unboxed Metadata) */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b"
        style={{ borderColor: 'var(--sc-border)' }}
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span
              className="inline-flex items-center gap-1.5 font-black"
              style={{ color: 'var(--sc-accent)' }}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'واقعيات' : 'REALITY LAWS'}</span>
            </span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span style={{ color: 'var(--sc-ink-muted)' }}>
              {isAr ? data.kickerAr : data.kickerEn}
            </span>
          </div>

          <h3
            className="text-lg sm:text-xl font-black tracking-tight"
            style={{ color: 'var(--sc-ink)', textWrap: 'balance' }}
          >
            {isAr ? data.titleAr : data.titleEn}
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold shrink-0 tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            {isAr
              ? `التزام التنفيذ: ${committedCount}/${data.hooks.length}`
              : `Committed Hooks: ${committedCount}/${data.hooks.length}`}
          </span>
        </div>
      </div>

      {/* Part 1: Quranic Anchor & Full Reality Law Paragraph */}
      <div className="space-y-4">
        <div
          className="rounded-2xl border px-5 py-4 text-center space-y-1.5"
          style={{
            backgroundColor: 'var(--sc-accent-soft)',
            borderColor: 'var(--sc-border)',
          }}
        >
          <p
            className="text-base sm:text-lg font-black leading-relaxed"
            style={{ color: 'var(--sc-ink)' }}
          >
            {isAr ? data.quranVerseAr : data.quranVerseEn}
          </p>
          <p className="text-xs font-bold" style={{ color: 'var(--sc-accent)' }}>
            {isAr ? data.quranRefAr : data.quranRefEn}
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-black tracking-wide" style={{ color: 'var(--sc-accent)' }}>
            {isAr
              ? 'ماذا يريد الله منك في هذه الشاشة وكيف يصف القرآن قانون الواقع هنا؟'
              : 'What Allah Asks of You Here & The Immutable Quranic Law of Reality'}
          </h4>
          <p
            className="text-sm sm:text-[15px] leading-relaxed font-medium"
            style={{ color: 'var(--sc-ink-body)' }}
          >
            {isAr ? data.realityParagraphAr : data.realityParagraphEn}
          </p>
        </div>
      </div>

      {/* Subtle Divider */}
      <div className="border-t" style={{ borderColor: 'var(--sc-border)' }} />

      {/* Part 2: Companion Mindset If Living & Working in 2026 */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-black text-emerald-700">
          <Compass className="w-4 h-4 shrink-0" />
          <span>
            {isAr
              ? `عقلية الصحابة لو كانوا مكانك اليوم في 2026 · ${data.companionNameAr}`
              : `If The Companions Operated in 2026 · ${data.companionNameEn}`}
          </span>
        </div>
        <p
          className="text-sm sm:text-[15px] leading-relaxed font-medium"
          style={{ color: 'var(--sc-ink-body)' }}
        >
          {isAr ? data.companion2026Ar : data.companion2026En}
        </p>
      </div>

      {/* Subtle Divider */}
      <div className="border-t" style={{ borderColor: 'var(--sc-border)' }} />

      {/* Part 3: 3 Persuasive Action Hooks (Click-to-Commit Micro-Habits) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-black" style={{ color: 'var(--sc-ink)' }}>
            <Zap className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              {isAr
                ? '3 هوكات تطبيقية قوية لتحويل الدرس إلى فعل فوري:'
                : '3 High-Conviction Execution Hooks (Tap to Commit Today):'}
            </span>
          </div>
          <span className="text-xs font-medium" style={{ color: 'var(--sc-ink-muted)' }}>
            {isAr ? 'اضغط لتثبيت التزامك بالتنفيذ' : 'Click any hook to mark active'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {data.hooks.map((hook, idx) => {
            const isCommitted = Boolean(appliedHooks[hook.id]);
            return (
              <motion.button
                key={hook.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.16 }}
                onClick={() => toggleHookCommitment(hook.id)}
                aria-pressed={isCommitted}
                className="h-full text-start rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                style={{
                  backgroundColor: isCommitted
                    ? 'rgba(16, 185, 129, 0.08)'
                    : 'var(--sc-surface-muted)',
                  borderColor: isCommitted ? '#10B981' : 'var(--sc-border)',
                }}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="text-xs font-black tabular-nums"
                      style={{ color: isCommitted ? '#059669' : 'var(--sc-accent)' }}
                    >
                      0{idx + 1}. {isAr ? hook.headlineAr : hook.headlineEn}
                    </span>
                    {isCommitted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: 'var(--sc-ink-muted)' }}
                      />
                    )}
                  </div>
                  <p
                    className="text-xs leading-relaxed font-medium"
                    style={{ color: 'var(--sc-ink-body)' }}
                  >
                    {isAr ? hook.actionAr : hook.actionEn}
                  </p>
                </div>

                <span
                  className="text-[11px] font-bold pt-2 border-t w-full block"
                  style={{
                    borderColor: 'var(--sc-border)',
                    color: isCommitted ? '#059669' : 'var(--sc-ink-muted)',
                  }}
                >
                  {isCommitted
                    ? isAr
                      ? 'تم تفعيل الالتزام الميداني'
                      : 'Active Field Commitment'
                    : isAr
                    ? 'اضغط للتعهد بالتطبيق اليوم'
                    : 'Tap to commit today'}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
