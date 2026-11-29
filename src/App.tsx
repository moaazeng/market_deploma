import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Language } from './types';
import { Header } from './components/Header';
import { CurriculumView } from './components/CurriculumView';
import { GlobalPlaybookView } from './components/GlobalPlaybookView';
import { TrainingSkillsLab } from './components/TrainingSkillsLab';
import { TranscriptVault } from './components/TranscriptVault';
import { LivePitchBreakdown } from './components/LivePitchBreakdown';
import { TonalitiesLab } from './components/TonalitiesLab';
import { CulturalDualEngine } from './components/CulturalDualEngine';
import { MindsetSanctuary } from './components/MindsetSanctuary';
import { RevisionCards } from './components/RevisionCards';
import { MasteryExam } from './components/MasteryExam';
import { DealSimulator } from './components/DealSimulator';
import { HormoziAcademyView } from './components/HormoziAcademyView';
import { HormoziProToolsView } from './components/HormoziProToolsView';
import { MoaazVenturesView } from './components/MoaazVenturesView';
import { VoiceAndAudioLabView } from './components/VoiceAndAudioLabView';
import { CloserBlitzGameView } from './components/CloserBlitzGameView';
import { GeminiCoachDrawer } from './components/GeminiCoachDrawer';
import { PrintPdfView } from './components/PrintPdfView';
import {
  AmbientDaylightBackdrop,
  AnimatedCounter,
  ScrollProgressBar,
  TiltGlassCard,
  WordReveal,
} from './components/MotionPrimitives';
import { useMasteryProgress } from './hooks/useMasteryProgress';
import { useThemePalette } from './hooks/useThemePalette';
import { Printer, Compass, Sparkles, Award, ArrowLeft, ArrowRight, Flame } from 'lucide-react';

const MODULE_ORDER = [
  'curriculum',
  'transcript',
  'live-pitch',
  'tonalities',
  'mindset',
  'global-playbook',
  'cultural',
  'training-lab',
  'cards',
  'exam',
  'hormozi-academy',
  'hormozi-pro-tools',
  'moaaz-ventures',
  'simulator',
  'live-voice-studio',
  'closer-game',
];

const MODULE_LABELS: Record<string, { en: string; ar: string }> = {
  curriculum: { en: 'Straight Line & 3 Masters', ar: 'الخط المستقيم والعمالقة' },
  'global-playbook': { en: 'Global Sales & Marketing', ar: 'المبيعات والتسويق العالمية' },
  'training-lab': { en: 'Training & Roleplay Lab', ar: 'مختبر التدريب والمحاكاة' },
  transcript: { en: 'London Keynote Explained', ar: 'شرح محاضرة لندن (100%)' },
  'live-pitch': { en: 'LMK Live Pitch', ar: 'تحليل صفقة LMK' },
  tonalities: { en: '10 Tonalities & 5 Tens', ar: 'النبرات الـ 10 والخزنة' },
  cultural: { en: 'Global vs. Egyptian', ar: 'العالمي ضد المصري' },
  mindset: { en: 'Mindset Sanctuary', ar: 'محراب الهوية' },
  cards: { en: 'Revision Cards (20)', ar: 'كروت المراجعة (20)' },
  exam: { en: 'Mastery Exam (20)', ar: 'الامتحان الشامل (20)' },
  simulator: { en: 'Deal Forecast', ar: 'محاكي الصفقات' },
  'hormozi-academy': { en: 'Hormozi 12-Part Academy', ar: 'موسوعة هورموزي (12 جزءاً)' },
  'hormozi-pro-tools': { en: 'Hormozi 7 Pro Tools', ar: 'أدوات هورموزي الـ 7' },
  'moaaz-ventures': { en: 'Moaaz 403M & 4 Ventures', ar: 'سبورة معاذ والمشاريع الـ 4' },
  'live-voice-studio': { en: 'Live Voice & Transcribe', ar: 'التدريب الصوتي والتفريغ' },
  'closer-game': { en: 'Closer Blitz Arena', ar: 'لعبة حلبة الإغلاق' },
};

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [currentTab, setCurrentTab] = useState<string>('curriculum');
  const [focusMode, setFocusMode] = useState<boolean>(false);

  const [coachOpen, setCoachOpen] = useState(false);
  const [coachSelectedText, setCoachSelectedText] = useState('');
  const [selectionPopover, setSelectionPopover] = useState<{
    text: string;
    x: number;
    y: number;
  } | null>(null);

  const {
    progress,
    rank,
    awardPoints,
    recentGainToast,
    fontScale,
    setFontScale,
  } = useMasteryProgress();

  const { themeId, setThemeId, activeTheme, themes } = useThemePalette();

  const isAr = lang === 'ar';
  const currentModuleTitle = MODULE_LABELS[currentTab]?.[lang] || MODULE_LABELS.curriculum[lang];
  const currentIndex = MODULE_ORDER.indexOf(currentTab);
  const prevModuleId = currentIndex > 0 ? MODULE_ORDER[currentIndex - 1] : null;
  const nextModuleId =
    currentIndex >= 0 && currentIndex < MODULE_ORDER.length - 1
      ? MODULE_ORDER[currentIndex + 1]
      : null;

  useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isAr]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const titleObj = MODULE_LABELS[currentTab] || MODULE_LABELS.curriculum;
    awardPoints(
      10,
      `study-tab-${currentTab}`,
      `Studied ${titleObj.en}`,
      `مذاكرة قسم: ${titleObj.ar}`
    );
  }, [currentTab, awardPoints]);

  const handleTextSelectionCapture = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName)) {
      return;
    }

    const sel = window.getSelection();
    const rawText = sel?.toString().trim() || '';
    if (rawText.length >= 6 && sel && sel.rangeCount > 0) {
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const clampedX = Math.max(96, Math.min(window.innerWidth - 96, rect.left + rect.width / 2));
        const clampedY = Math.max(72, rect.top - 12);
        setSelectionPopover({
          text: rawText.slice(0, 2500),
          x: clampedX,
          y: clampedY,
        });
        return;
      }
    }
    setSelectionPopover(null);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-screen flex flex-col font-sans transition-colors duration-300"
        style={{
          backgroundColor: focusMode ? '#FFFFFF' : 'var(--sc-canvas)',
          color: 'var(--sc-ink)',
        }}
      >
        <ScrollProgressBar />
        <AmbientDaylightBackdrop focusMode={focusMode} webglPalette={activeTheme.webgl} />

        {/* Bright Interactive Header + 5-Theme Switcher + Calm Categorized Directory */}
        <Header
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          lang={lang}
          setLang={setLang}
          onPrint={handlePrint}
          focusMode={focusMode}
          setFocusMode={setFocusMode}
          progress={progress}
          rank={rank}
          fontScale={fontScale}
          setFontScale={setFontScale}
          onOpenAiCoach={() => setCoachOpen(true)}
          themeId={themeId}
          setThemeId={setThemeId}
          activeTheme={activeTheme}
          themes={themes}
        />

        {/* Floating Selection Action Button for Effortless Self-Learn */}
        <AnimatePresence>
          {selectionPopover && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={() => {
                setCoachSelectedText(selectionPopover.text);
                setCoachOpen(true);
                setSelectionPopover(null);
              }}
              style={{
                left: `${selectionPopover.x}px`,
                top: `${selectionPopover.y}px`,
                transform: 'translate(-50%, -100%)',
                backgroundColor: 'var(--sc-accent)',
              }}
              className="fixed z-40 px-4 py-2.5 rounded-xl text-white font-extrabold text-xs shadow-xl flex items-center gap-1.5 cursor-pointer no-print whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{isAr ? 'اشرح هذا الجزء بعقلية العمالقة' : 'Explain Practically (AI)'}</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Subtle Mastery Points Gain Toast */}
        <AnimatePresence>
          {recentGainToast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-5 end-5 z-40 rounded-2xl border shadow-xl px-4 py-2.5 flex items-center gap-2.5 no-print"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <Award className="w-4 h-4 text-amber-500 shrink-0" />
              <div className="text-xs">
                <span className="font-black tabular-nums" style={{ color: 'var(--sc-accent)' }}>
                  +{recentGainToast.delta} XP ·{' '}
                </span>
                <span className="font-bold" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? recentGainToast.reasonAr : recentGainToast.reasonEn}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Editorial Study Viewport: Live WebGL Solar Fog + Liquid Glass Stage + Whitespace */}
        <main
          onMouseUp={handleTextSelectionCapture}
          onTouchEnd={handleTextSelectionCapture}
          className="sc-study-canvas relative z-10 flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 no-print"
        >
          {/* Facet Liquid-Glass Executive Stage Card */}
          <TiltGlassCard
            maxTilt={1.8}
            className="mb-10 rounded-3xl border px-6 py-5 sm:px-8 sm:py-6"
            style={{
              background: focusMode ? '#FFFFFF' : 'var(--sc-hero-bg)',
              borderColor: 'var(--sc-border)',
              boxShadow: 'var(--sc-card-shadow)',
            }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-black uppercase tracking-wide">
                  <span
                    className="px-2.5 py-1 rounded-lg tabular-nums"
                    style={{
                      backgroundColor: 'var(--sc-accent)',
                      color: '#FFFFFF',
                    }}
                  >
                    {isAr
                      ? `الفصل ${currentIndex + 1} / ${MODULE_ORDER.length}`
                      : `Chapter ${currentIndex + 1} / ${MODULE_ORDER.length}`}
                  </span>
                  <span style={{ color: 'var(--sc-accent)' }}>
                    {isAr ? activeTheme.nameAr : activeTheme.nameEn}
                  </span>
                </div>

                <h1
                  className="text-xl sm:text-2xl font-black tracking-tight"
                  style={{ color: 'var(--sc-ink)' }}
                >
                  <WordReveal key={`${currentTab}-${lang}`} text={currentModuleTitle} />
                </h1>

                <p className="text-xs sm:text-sm" style={{ color: 'var(--sc-ink-muted)' }}>
                  {isAr
                    ? 'ظلّل أي جملة في الشاشة لشرحها فوراً بعقلية هورموزي وبلفورت وفوس بأمثلة عملية.'
                    : 'Highlight any sentence anywhere below to summon an instant Titans War-Room practical breakdown.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div
                  className="px-4 py-2.5 rounded-2xl border flex items-center gap-3"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div className="flex items-center gap-1.5 text-amber-600 font-black text-sm">
                    <Flame className="w-4 h-4 fill-amber-400" />
                    <AnimatedCounter value={progress.streak} suffix={isAr ? ' يوم' : 'd'} />
                  </div>
                  <span className="h-4 w-px bg-slate-300" />
                  <div className="text-xs font-black" style={{ color: 'var(--sc-accent)' }}>
                    <AnimatedCounter value={progress.points} suffix=" XP" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCoachOpen(true)}
                  className="px-4 py-2.5 rounded-2xl text-xs font-extrabold text-white flex items-center gap-1.5 shadow-sm cursor-pointer transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: 'var(--sc-accent)' }}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>{isAr ? 'افتح الشارح الذكي' : 'Open AI Coach'}</span>
                </button>
              </div>
            </div>
          </TiltGlassCard>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {currentTab === 'curriculum' && <CurriculumView lang={lang} />}
              {currentTab === 'global-playbook' && <GlobalPlaybookView lang={lang} />}
              {currentTab === 'training-lab' && <TrainingSkillsLab lang={lang} />}
              {currentTab === 'transcript' && <TranscriptVault lang={lang} />}
              {currentTab === 'live-pitch' && <LivePitchBreakdown lang={lang} />}
              {currentTab === 'tonalities' && <TonalitiesLab lang={lang} />}
              {currentTab === 'cultural' && <CulturalDualEngine lang={lang} />}
              {currentTab === 'mindset' && <MindsetSanctuary lang={lang} />}
              {currentTab === 'cards' && <RevisionCards lang={lang} />}
              {currentTab === 'exam' && <MasteryExam lang={lang} />}
              {currentTab === 'simulator' && <DealSimulator lang={lang} />}
              {currentTab === 'hormozi-academy' && <HormoziAcademyView lang={lang} />}
              {currentTab === 'hormozi-pro-tools' && <HormoziProToolsView lang={lang} />}
              {currentTab === 'moaaz-ventures' && <MoaazVenturesView lang={lang} />}
              {currentTab === 'live-voice-studio' && (
                <VoiceAndAudioLabView
                  lang={lang}
                  currentModuleTitle={currentModuleTitle}
                  onAwardPoints={awardPoints}
                />
              )}
              {currentTab === 'closer-game' && (
                <CloserBlitzGameView
                  lang={lang}
                  onAwardPoints={awardPoints}
                  onExitToCurriculum={() => setCurrentTab('curriculum')}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Calm Sequential Chapter Navigation (Reduces Distraction) */}
          <div
            className="mt-14 pt-8 border-t flex flex-wrap items-center justify-between gap-4"
            style={{ borderColor: 'var(--sc-border)' }}
          >
            {prevModuleId ? (
              <button
                type="button"
                onClick={() => setCurrentTab(prevModuleId)}
                className="px-5 py-3 rounded-2xl border font-bold text-sm flex items-center gap-2.5 transition-all cursor-pointer"
                style={{
                  backgroundColor: 'var(--sc-surface)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
              >
                {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                <span>
                  {isAr
                    ? `السابق: ${MODULE_LABELS[prevModuleId].ar}`
                    : `Previous: ${MODULE_LABELS[prevModuleId].en}`}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextModuleId && (
              <button
                type="button"
                onClick={() => setCurrentTab(nextModuleId)}
                className="px-6 py-3 rounded-2xl font-extrabold text-sm text-white flex items-center gap-2.5 transition-all cursor-pointer shadow-sm"
                style={{ backgroundColor: 'var(--sc-accent)' }}
              >
                <span>
                  {isAr
                    ? `التالي: ${MODULE_LABELS[nextModuleId].ar}`
                    : `Next: ${MODULE_LABELS[nextModuleId].en}`}
                </span>
                {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            )}
          </div>
        </main>

        {/* Zero-Fluff Context-Aware AI Explainer Drawer */}
        <GeminiCoachDrawer
          isOpen={coachOpen}
          onClose={() => setCoachOpen(false)}
          lang={lang}
          moduleId={currentTab}
          moduleTitle={currentModuleTitle}
          initialSelectedText={coachSelectedText}
          onAwardPoints={awardPoints}
        />

        {/* Printable Comprehensive PDF Document Component */}
        <PrintPdfView lang={lang} />

        {/* Calm Theme-Synced Sovereign Footer */}
        <footer
          className="relative z-10 border-t py-7 px-5 sm:px-8 lg:px-12 no-print mt-auto"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-border)',
          }}
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-xl border flex items-center justify-center font-bold"
                style={{
                  backgroundColor: 'var(--sc-accent-soft)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-accent)',
                }}
              >
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-black tracking-wide" style={{ color: 'var(--sc-ink)' }}>
                {isAr ? 'المفاوض السيادي · دستور الإتقان الشامل' : 'SOVEREIGN CLOSER · GLOBAL MASTERY'}
              </span>
            </div>

            <p className="text-center sm:text-start text-xs max-w-lg" style={{ color: 'var(--sc-ink-muted)' }}>
              {isAr
                ? `${activeTheme.nameAr} · تباين بصري عالٍ ومساحة قراءة هادئة · بفضل الله وتوفيقه.`
                : `${activeTheme.nameEn} · High-contrast cognitive reading clarity · 100% preserved curriculum.`}
            </p>

            <motion.button
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border font-bold text-xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
                color: 'var(--sc-ink)',
              }}
            >
              <Printer className="w-3.5 h-3.5" style={{ color: 'var(--sc-accent)' }} />
              <span>{isAr ? 'طباعة الدستور كاملاً كـ PDF' : 'Print Complete Manual'}</span>
            </motion.button>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
