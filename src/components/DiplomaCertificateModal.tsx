import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Crown,
  ShieldCheck,
  Printer,
  Copy,
  Check,
  X,
  Compass,
  Sparkles,
} from 'lucide-react';
import { MasteryProgressState } from '../hooks/useMasteryProgress';
import { BrandCrestLogo } from './BrandCrestLogo';
import { BRAND_CORE } from '../data/brandIdentityData';

interface DiplomaCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'ar';
  progress: MasteryProgressState;
  rankTitle: { en: string; ar: string };
}

const CERT_NAME_KEY = 'sc_diploma_student_name_v1';

export const DiplomaCertificateModal: React.FC<DiplomaCertificateModalProps> = ({
  isOpen,
  onClose,
  lang,
  progress,
  rankTitle,
}) => {
  const isAr = lang === 'ar';
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      return localStorage.getItem(CERT_NAME_KEY) || (isAr ? 'معاذ رشدي' : 'Moaaz Roushdy');
    } catch {
      return isAr ? 'معاذ رشدي' : 'Moaaz Roushdy';
    }
  });
  const [isEditingName, setIsEditingName] = useState(false);
  const [copiedSerial, setCopiedSerial] = useState(false);
  const [battleStats, setBattleStats] = useState<{ solved: number; total: number }>({
    solved: 0,
    total: 102,
  });

  // Count accurately solved battle scenarios lazily only when certificate opens
  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    import('../data/moduleScenariosData')
      .then(({ MODULE_BATTLE_SCENARIOS }) => {
        if (!active) return;
        const allScenarios = Object.values(MODULE_BATTLE_SCENARIOS).flat();
        const total = allScenarios.length || 102;
        try {
          const raw = localStorage.getItem('sc_battle_scenarios_answers_v1');
          if (!raw) {
            setBattleStats({ solved: 0, total });
            return;
          }
          const parsed = JSON.parse(raw) as Record<string, string>;
          const solved = allScenarios.filter((sc) => {
            const pickedId = parsed[sc.id];
            return Boolean(pickedId && sc.options.find((opt) => opt.id === pickedId)?.isCorrect);
          }).length;
          setBattleStats({ solved, total });
        } catch {
          setBattleStats({ solved: 0, total });
        }
      })
      .catch(() => {
        // ignore load error
      });
    return () => {
      active = false;
    };
  }, [isOpen]);

  // Generate deterministic serial code based on student name and mastery points
  const serialHash = Math.abs(
    (studentName + progress.points + battleStats.solved)
      .split('')
      .reduce((acc, char) => (acc << 5) - acc + char.charCodeAt(0), 0)
  )
    .toString(36)
    .toUpperCase()
    .padStart(8, '0');
  const certificateSerial = `${BRAND_CORE.serialPrefix}-${serialHash.slice(0, 4)}-${serialHash.slice(4, 8)}`;

  const handleSaveName = (name: string) => {
    setStudentName(name);
    try {
      localStorage.setItem(CERT_NAME_KEY, name);
    } catch {
      // ignore
    }
  };

  const handleCopySerial = () => {
    navigator.clipboard.writeText(certificateSerial);
    setCopiedSerial(true);
    setTimeout(() => setCopiedSerial(false), 2000);
  };

  const handlePrintCertificate = () => {
    document.body.classList.add('printing-diploma');
    const cleanup = () => {
      document.body.classList.remove('printing-diploma');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    setTimeout(cleanup, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="diploma-print-wrapper fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="relative w-full max-w-4xl rounded-3xl border shadow-2xl p-6 sm:p-10 space-y-6 overflow-hidden"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-accent)',
          }}
        >
          {/* Top Bar with Close */}
          <div className="diploma-hide-on-print flex items-center justify-between pb-4 border-b" style={{ borderColor: 'var(--sc-border)' }}>
            <div className="flex items-center gap-3">
              <BrandCrestLogo variant="emblem" surface="gold-foil" size={44} lang={lang} />
              <div>
                <span className="text-xs font-black uppercase tracking-wider block" style={{ color: 'var(--sc-accent)' }}>
                  {isAr ? 'الاعتماد التنفيذي الدولي ($1,000 Credential)' : 'OFFICIAL EXECUTIVE DIPLOMA ($1,000)'}
                </span>
                <h3 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr
                    ? `شهادة ${BRAND_CORE.brandAr} لإتقان الصفقات الكبرى`
                    : `${BRAND_CORE.brandEn} Certified Executive Diploma`}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl border text-slate-400 hover:text-slate-800 cursor-pointer"
              style={{ borderColor: 'var(--sc-border)' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Student Name Modifier Strip */}
          <div
            className="diploma-hide-on-print flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border"
            style={{
              backgroundColor: 'var(--sc-surface-muted)',
              borderColor: 'var(--sc-border)',
            }}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr ? 'اسم حامل الشهادة:' : 'Certificate Holder:'}
              </span>
              {isEditingName ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="px-3 py-1 text-xs font-bold rounded-lg border bg-white dark:bg-slate-900"
                    style={{ borderColor: 'var(--sc-accent)', color: 'var(--sc-ink)' }}
                    placeholder={isAr ? 'أدخل اسمك هنا' : 'Enter your name'}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      handleSaveName(studentName);
                      setIsEditingName(false);
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-600 text-white cursor-pointer"
                  >
                    {isAr ? 'حفظ' : 'Save'}
                  </button>
                </div>
              ) : (
                <span className="text-xs font-black" style={{ color: 'var(--sc-ink)' }}>
                  {studentName}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {!isEditingName && (
                <button
                  type="button"
                  onClick={() => setIsEditingName(true)}
                  className="text-xs font-bold underline cursor-pointer text-slate-500 hover:text-slate-900"
                >
                  {isAr ? 'تعديل الاسم' : 'Edit Name'}
                </button>
              )}
              <span className="text-slate-300">·</span>
              <button
                type="button"
                onClick={handleCopySerial}
                className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                {copiedSerial ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="tabular-nums">{certificateSerial}</span>
              </button>
            </div>
          </div>

          {/* Luxury Visual Certificate Artwork */}
          <div
            id="sovereign-diploma-print"
            className="relative rounded-3xl border-4 p-8 sm:p-12 text-center space-y-6 overflow-hidden shadow-xl"
            style={{
              backgroundColor: '#FFFFFF',
              borderColor: 'var(--sc-accent)',
              color: '#0F172A',
            }}
          >
            {/* Corner Decorative Insignias */}
            <div className="absolute top-4 start-4 opacity-30 text-amber-600">
              <Compass className="w-8 h-8" />
            </div>
            <div className="absolute top-4 end-4 opacity-30 text-amber-600">
              <Crown className="w-8 h-8" />
            </div>
            <div className="absolute bottom-4 start-4 opacity-30 text-amber-600">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div className="absolute bottom-4 end-4 opacity-30 text-amber-600">
              <Sparkles className="w-8 h-8" />
            </div>

            {/* Certificate Header */}
            <div className="space-y-2">
              <BrandCrestLogo variant="emblem" surface="gold-foil" size={64} lang={lang} className="mx-auto" />
              <p className="text-[11px] font-black uppercase tracking-[0.25em] text-amber-700">
                {BRAND_CORE.instituteEn} · DIPLOMA OF HIGH-TICKET MASTERY
              </p>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 font-serif">
                {isAr
                  ? 'دبلومة أبكس كلوزر للمفاوض السيادي وإتقان الصفقات الكبرى'
                  : 'ApexCloser™ Executive Diploma of Sovereign Persuasion'}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {isAr
                  ? 'شهادة تخرّج معتمدة تؤكد استيفاء معايير الخط المستقيم، وعروض الـ 100 مليون دولار، والذكاء الإقناعي الميداني.'
                  : 'Certified completion of the Straight Line Persuasion, $100M Grand Slam Architecture, and Tactical Empathy.'}
              </p>
            </div>

            {/* Recipient Presentation */}
            <div className="py-4 border-y border-amber-200/80 space-y-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                {isAr ? 'يشهد المعهد بأن الزميل / المهندس:' : 'THIS DIPLOMA IS PROUDLY CONFERRED UPON:'}
              </p>
              <h1 className="text-3xl sm:text-4xl font-black text-amber-900 tracking-tight font-serif underline decoration-amber-400/50 underline-offset-8">
                {studentName}
              </h1>
              <p className="text-xs text-slate-600 max-w-lg mx-auto pt-2 leading-relaxed">
                {isAr
                  ? `قد اجتاز كافة متطلبات التحليل الاستراتيجي للصفقات المعقدة بنجاح، محققاً رتبة: (${rankTitle.ar}) برصيد ${progress.points} نقطة إتقان وحسم (${battleStats.solved}/${battleStats.total}) من مواقف المعركة الميدانية.`
                  : `Having successfully mastered high-stakes deal negotiations, achieving the rank of (${rankTitle.en}) with ${progress.points} verified mastery points and ${battleStats.solved}/${battleStats.total} battle scenarios mastered.`}
              </p>
            </div>

            {/* 3 Verification Seal Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg mx-auto text-center">
              <div className="space-y-1">
                <div className="w-12 h-12 mx-auto rounded-full border-2 border-amber-500 bg-amber-50 flex items-center justify-center text-amber-700 font-black text-xs shadow-xs tabular-nums">
                  {battleStats.solved}/{battleStats.total}
                </div>
                <p className="text-[10px] font-bold text-slate-600">
                  {isAr ? 'مواقف ميدانية' : 'Field Scenarios'}
                </p>
              </div>

              <div className="space-y-1">
                <div className="w-12 h-12 mx-auto rounded-full border-2 border-amber-500 bg-amber-50 flex items-center justify-center text-amber-700 font-black text-xs shadow-xs">
                  $100M
                </div>
                <p className="text-[10px] font-bold text-slate-600">
                  {isAr ? 'عروض هورموزي' : 'Grand Slam'}
                </p>
              </div>

              <div className="space-y-1">
                <div className="w-12 h-12 mx-auto rounded-full border-2 border-amber-500 bg-amber-50 flex items-center justify-center text-amber-700 font-black text-xs shadow-xs">
                  403M
                </div>
                <p className="text-[10px] font-bold text-slate-600">
                  {isAr ? 'معاذ رشدي' : 'Moaaz 403M'}
                </p>
              </div>
            </div>

            {/* Serial & Timestamp Footnote */}
            <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-100">
              <span className="font-mono tabular-nums">VERIFIED ID: {certificateSerial}</span>
              <span>DATE: {new Date().toLocaleDateString(isAr ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>

          {/* Action Row */}
          <div className="diploma-hide-on-print flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-slate-500" style={{ color: 'var(--sc-ink-muted)' }}>
              {isAr
                ? 'يمكنك طباعة الشهادة كـ PDF أو إدراج الرقم التسلسلي في ملفك المهني على LinkedIn.'
                : 'Print to PDF or include your verified credential serial on LinkedIn and client proposals.'}
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrintCertificate}
                className="px-5 py-2.5 rounded-xl font-black text-xs text-white flex items-center gap-2 cursor-pointer shadow-sm hover:opacity-95"
                style={{ backgroundColor: 'var(--sc-accent)' }}
              >
                <Printer className="w-4 h-4" />
                <span>{isAr ? 'طباعة / حفظ PDF' : 'Print / Save PDF'}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
