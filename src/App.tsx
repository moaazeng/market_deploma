import React, { Suspense, lazy, useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Language } from './types';
import { Header } from './components/Header';
import {
  AmbientDaylightBackdrop,
  AnimatedCounter,
  ScrollProgressBar,
  TiltGlassCard,
  WordReveal,
} from './components/MotionPrimitives';
import { useMasteryProgress } from './hooks/useMasteryProgress';
import { useThemePalette } from './hooks/useThemePalette';
import { useReadingTracker } from './hooks/useReadingTracker';
import { useAudioReader } from './hooks/useAudioReader';
import { MobileQuickBar } from './components/MobileQuickBar';
import { ModuleBattleQuiz } from './components/ModuleBattleQuiz';
import { BrandCrestLogo, updateDynamicFavicon } from './components/BrandCrestLogo';
import { BRAND_CORE } from './data/brandIdentityData';
import { QuranicRealityBox } from './components/QuranicRealityBox';
import { MasteryProvider } from './context/MasteryContext';
import { MasterOverviewView } from './components/MasterOverviewView';
import {
  Printer,
  Sparkles,
  Award,
  ArrowLeft,
  ArrowRight,
  Flame,
  BookmarkCheck,
  Star,
  Shield,
  X,
} from 'lucide-react';

// Code-split module views so each section downloads & parses only when visited
const CurriculumView = lazy(() =>
  import('./components/CurriculumView').then((m) => ({ default: m.CurriculumView }))
);
const GlobalPlaybookView = lazy(() =>
  import('./components/GlobalPlaybookView').then((m) => ({ default: m.GlobalPlaybookView }))
);
const TrainingSkillsLab = lazy(() =>
  import('./components/TrainingSkillsLab').then((m) => ({ default: m.TrainingSkillsLab }))
);
const TranscriptVault = lazy(() =>
  import('./components/TranscriptVault').then((m) => ({ default: m.TranscriptVault }))
);
const LivePitchBreakdown = lazy(() =>
  import('./components/LivePitchBreakdown').then((m) => ({ default: m.LivePitchBreakdown }))
);
const TonalitiesLab = lazy(() =>
  import('./components/TonalitiesLab').then((m) => ({ default: m.TonalitiesLab }))
);
const CulturalDualEngine = lazy(() =>
  import('./components/CulturalDualEngine').then((m) => ({ default: m.CulturalDualEngine }))
);
const MindsetSanctuary = lazy(() =>
  import('./components/MindsetSanctuary').then((m) => ({ default: m.MindsetSanctuary }))
);
const RevisionCards = lazy(() =>
  import('./components/RevisionCards').then((m) => ({ default: m.RevisionCards }))
);
const MasteryExam = lazy(() =>
  import('./components/MasteryExam').then((m) => ({ default: m.MasteryExam }))
);
const DealSimulator = lazy(() =>
  import('./components/DealSimulator').then((m) => ({ default: m.DealSimulator }))
);
const HormoziAcademyView = lazy(() =>
  import('./components/HormoziAcademyView').then((m) => ({ default: m.HormoziAcademyView }))
);
const HormoziBooksLibraryView = lazy(() =>
  import('./components/HormoziBooksLibraryView').then((m) => ({ default: m.HormoziBooksLibraryView }))
);
const HormoziVideosVaultView = lazy(() =>
  import('./components/HormoziVideosVaultView').then((m) => ({ default: m.HormoziVideosVaultView }))
);
const HormoziProToolsView = lazy(() =>
  import('./components/HormoziProToolsView').then((m) => ({ default: m.HormoziProToolsView }))
);
const MoaazVenturesView = lazy(() =>
  import('./components/MoaazVenturesView').then((m) => ({ default: m.MoaazVenturesView }))
);
const VoiceAndAudioLabView = lazy(() =>
  import('./components/VoiceAndAudioLabView').then((m) => ({ default: m.VoiceAndAudioLabView }))
);
const CloserBlitzGameView = lazy(() =>
  import('./components/CloserBlitzGameView').then((m) => ({ default: m.CloserBlitzGameView }))
);
const AdsLegendaryVaultView = lazy(() =>
  import('./components/AdsLegendaryVaultView').then((m) => ({ default: m.AdsLegendaryVaultView }))
);
const SmartStudyOsView = lazy(() => import('./components/SmartStudyOsView'));

// On-demand heavy overlays & print document (zero DOM/parse cost during browsing)
const PrintPdfView = lazy(() => import('./components/PrintPdfView'));
const GeminiCoachDrawer = lazy(() =>
  import('./components/GeminiCoachDrawer').then((m) => ({ default: m.GeminiCoachDrawer }))
);
const FavoritesDrawer = lazy(() =>
  import('./components/FavoritesDrawer').then((m) => ({ default: m.FavoritesDrawer }))
);
const StudyTimerModal = lazy(() =>
  import('./components/StudyTimerModal').then((m) => ({ default: m.StudyTimerModal }))
);
const DiplomaCertificateModal = lazy(() =>
  import('./components/DiplomaCertificateModal').then((m) => ({ default: m.DiplomaCertificateModal }))
);
const HighTicketVaultModal = lazy(() =>
  import('./components/HighTicketVaultModal').then((m) => ({ default: m.HighTicketVaultModal }))
);
const BrandKitModal = lazy(() =>
  import('./components/BrandKitModal').then((m) => ({ default: m.BrandKitModal }))
);

const ModuleSkeletonLoader: React.FC = () => (
  <div
    className="rounded-3xl border p-6 sm:p-8 space-y-5 animate-pulse"
    style={{
      backgroundColor: 'var(--sc-surface)',
      borderColor: 'var(--sc-border)',
    }}
    aria-busy="true"
  >
    <div className="h-6 w-44 rounded-lg" style={{ backgroundColor: 'var(--sc-surface-muted)' }} />
    <div className="h-4 w-3/4 rounded-md" style={{ backgroundColor: 'var(--sc-surface-muted)' }} />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
      <div className="h-28 rounded-2xl" style={{ backgroundColor: 'var(--sc-surface-muted)' }} />
      <div className="h-28 rounded-2xl" style={{ backgroundColor: 'var(--sc-surface-muted)' }} />
    </div>
  </div>
);

const PrintPdfOnDemand: React.FC<{ lang: Language; onDone: () => void }> = ({ lang, onDone }) => {
  useEffect(() => {
    let timer = 0;
    const handleAfterPrint = () => {
      onDone();
    };
    window.addEventListener('afterprint', handleAfterPrint);
    const rafId = requestAnimationFrame(() => {
      timer = window.setTimeout(() => {
        window.print();
      }, 80);
    });
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [onDone]);

  return <PrintPdfView lang={lang} />;
};

const MODULE_ORDER = [
  'master-overview',
  'smart-study-os',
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
  'hormozi-books',
  'hormozi-videos-playbooks',
  'hormozi-pro-tools',
  'moaaz-ventures',
  'simulator',
  'live-voice-studio',
  'closer-game',
  'ads-legendary',
];

const DETAILED_MODULE_ORDER = MODULE_ORDER.filter(
  (id) => id !== 'master-overview' && id !== 'smart-study-os'
);

const MODULE_LABELS: Record<string, { en: string; ar: string }> = {
  'master-overview': { en: 'Master Overview', ar: 'الملخص الشامل' },
  'smart-study-os': { en: 'Smart Study OS', ar: 'المذاكرة الذكية' },
  curriculum: { en: 'Straight Line & 3 Masters', ar: 'الخط المستقيم والعمالقة' },
  'global-playbook': { en: 'Global Sales & Marketing', ar: 'المبيعات والتسويق العالمية' },
  'ads-legendary': { en: 'Marketing & Ads Legendary', ar: 'التسويق والإعلانات الأسطورية' },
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
  'hormozi-books': { en: 'Hormozi Complete Books', ar: 'مكتبة كتب هورموزي الكاملة' },
  'hormozi-videos-playbooks': {
    en: 'Hormozi Video Vault & Playbooks',
    ar: 'فيديوهات هورموزي وخطط البداية والتوسع',
  },
  'hormozi-pro-tools': { en: 'Hormozi 7 Pro Tools', ar: 'أدوات هورموزي الـ 7' },
  'moaaz-ventures': { en: 'Moaaz 403M & 4 Ventures', ar: 'سبورة معاذ والمشاريع الـ 4' },
  'live-voice-studio': { en: 'Live Voice & Transcribe', ar: 'التدريب الصوتي والتفريغ' },
  'closer-game': { en: 'Closer Blitz Arena', ar: 'لعبة حلبة الإغلاق' },
};

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [currentTab, setCurrentTab] = useState<string>('master-overview');
  const [focusMode, setFocusMode] = useState<boolean>(false);
  const [showModulesGrid, setShowModulesGrid] = useState<boolean>(false);
  const [favoritesDrawerOpen, setFavoritesDrawerOpen] = useState<boolean>(false);
  const [studyTimerOpen, setStudyTimerOpen] = useState<boolean>(false);
  const [diplomaOpen, setDiplomaOpen] = useState<boolean>(false);
  const [vaultOpen, setVaultOpen] = useState<boolean>(false);
  const [brandKitOpen, setBrandKitOpen] = useState<boolean>(false);
  const [printPdfMounted, setPrintPdfMounted] = useState<boolean>(false);

  const skipScrollToTopRef = useRef<number | null>(null);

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
  const currentTitleObj = MODULE_LABELS[currentTab] || MODULE_LABELS['master-overview'];
  const currentModuleTitle = currentTitleObj[lang];
  const currentIndex = MODULE_ORDER.indexOf(currentTab);
  const detailedIndex = DETAILED_MODULE_ORDER.indexOf(currentTab) + 1;
  const isStandaloneDashboard =
    currentTab === 'master-overview' || currentTab === 'smart-study-os';
  const prevModuleId = currentIndex > 0 ? MODULE_ORDER[currentIndex - 1] : null;
  const nextModuleId =
    currentIndex >= 0 && currentIndex < MODULE_ORDER.length - 1
      ? MODULE_ORDER[currentIndex + 1]
      : null;

  // Persistent reading tracker & favorites system (localStorage)
  const {
    lastRead,
    showResumeBanner,
    dismissResumeBanner,
    saveCurrentBookmark,
    favorites,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    clearAllFavorites,
  } = useReadingTracker(currentTab, currentTitleObj);

  // High-contrast Web Speech audio narrator
  const audioReader = useAudioReader(lang);

  const isCurrentChapterFavorite = isFavorite(currentTab);

  const toggleCurrentChapterFavorite = useCallback(() => {
    toggleFavorite({
      id: currentTab,
      moduleId: currentTab,
      titleEn: currentTitleObj.en,
      titleAr: currentTitleObj.ar,
      categoryEn: 'Chapter',
      categoryAr: 'فصل دراسي',
      snippet: isAr
        ? `منهاج: ${currentTitleObj.ar}`
        : `Module: ${currentTitleObj.en}`,
    });
    awardPoints(
      5,
      `fav-${currentTab}`,
      `Favorited ${currentTitleObj.en}`,
      `إضافة ${currentTitleObj.ar} للمفضلة`,
      true
    );
  }, [currentTab, currentTitleObj, isAr, toggleFavorite, awardPoints]);

  const handleBookmarkScenario = useCallback(
    (scen: { id: string; titleEn: string; titleAr: string; snippet?: string }) => {
      toggleFavorite({
        id: scen.id,
        moduleId: currentTab,
        titleEn: scen.titleEn,
        titleAr: scen.titleAr,
        categoryEn: 'Battle Scenario',
        categoryAr: 'محاكاة ميدانية',
        snippet: scen.snippet,
      });
      awardPoints(
        5,
        `fav-scen-${scen.id}`,
        `Bookmarked Scenario: ${scen.titleEn}`,
        `حفظ سيناريو: ${scen.titleAr}`,
        true
      );
    },
    [currentTab, toggleFavorite, awardPoints]
  );

  const handleJumpToModule = useCallback((moduleId: string, scrollY?: number) => {
    if (typeof scrollY === 'number' && scrollY > 0) {
      skipScrollToTopRef.current = scrollY;
    }
    setCurrentTab(moduleId);
    setFavoritesDrawerOpen(false);
    setShowModulesGrid(false);
  }, []);

  const handleToggleAudio = useCallback(() => {
    if (audioReader.isPlaying) {
      audioReader.stop();
    } else {
      const summaryText = isAr
        ? `أهلاً بك في قسم ${currentModuleTitle}. تم تصميم هذا المنهاج للإتقان الإقناعي الكامل وبناء الهوية العصبية للمفاوض السيادي. استمر في المذاكرة المركزة والممارسة العملية.`
        : `Welcome to ${currentModuleTitle}. Designed for sovereign deal-making mastery and neural conviction. Maintain deep focus and active roleplay practice.`;
      audioReader.speak(summaryText);
    }
  }, [audioReader, currentModuleTitle, isAr]);

  useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isAr]);

  useEffect(() => {
    updateDynamicFavicon('royal');
  }, []);

  useEffect(() => {
    if (skipScrollToTopRef.current !== null) {
      const targetY = skipScrollToTopRef.current;
      skipScrollToTopRef.current = null;
      setTimeout(() => {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const titleObj = MODULE_LABELS[currentTab] || MODULE_LABELS['master-overview'];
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
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      setSelectionPopover((prev) => (prev ? null : prev));
      return;
    }
    const rawText = sel.toString().trim();
    if (rawText.length >= 6) {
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
    setSelectionPopover((prev) => (prev ? null : prev));
  }, []);

  const handlePrint = useCallback(() => {
    setPrintPdfMounted(true);
  }, []);

  const handlePrintDone = useCallback(() => {
    setPrintPdfMounted(false);
  }, []);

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
          favoritesCount={favorites.length}
          isCurrentFavorite={isCurrentChapterFavorite}
          onToggleCurrentFavorite={toggleCurrentChapterFavorite}
          onOpenFavorites={() => setFavoritesDrawerOpen(true)}
          onOpenTimer={() => setStudyTimerOpen(true)}
          onToggleAudio={handleToggleAudio}
          isAudioPlaying={audioReader.isPlaying}
          showModulesGrid={showModulesGrid}
          setShowModulesGrid={setShowModulesGrid}
          onOpenDiploma={() => setDiplomaOpen(true)}
          onOpenVault={() => setVaultOpen(true)}
          onOpenBrandKit={() => setBrandKitOpen(true)}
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
              className="fixed bottom-24 md:bottom-5 end-5 z-40 rounded-2xl border shadow-xl px-4 py-2.5 flex items-center gap-2.5 no-print"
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
        <MasteryProvider
          value={{
            awardPoints,
            bookmarkScenario: handleBookmarkScenario,
            isBookmarked: isFavorite,
          }}
        >
        <main
          onMouseUp={handleTextSelectionCapture}
          onTouchEnd={handleTextSelectionCapture}
          className="sc-study-canvas relative z-10 flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 pb-28 md:pb-12 no-print"
        >
          {/* Resume Reading Floating Notification Banner */}
          <AnimatePresence>
            {showResumeBanner && lastRead && lastRead.moduleId && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-8 rounded-2xl border p-4 shadow-lg flex flex-wrap items-center justify-between gap-3"
                style={{
                  backgroundColor: 'var(--sc-surface)',
                  borderColor: 'var(--sc-accent)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: 'var(--sc-accent-soft)', color: 'var(--sc-accent)' }}
                  >
                    <BookmarkCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--sc-accent)' }}>
                      {isAr ? 'آخر مكان توقفت عنده في المذاكرة' : 'RESUME WHERE YOU STOPPED'}
                    </p>
                    <p className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? lastRead.titleAr : lastRead.titleEn}{' '}
                      <span className="text-xs font-bold opacity-75">
                        ({isAr ? `إنجاز ${lastRead.scrollPercent}%` : `${lastRead.scrollPercent}% completed`})
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleJumpToModule(lastRead.moduleId, lastRead.scrollY);
                      dismissResumeBanner();
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-black text-white shadow-xs cursor-pointer hover:opacity-95"
                    style={{ backgroundColor: 'var(--sc-accent)' }}
                  >
                    {isAr ? 'استكمل من آخر نقطة' : 'Resume Here'}
                  </button>
                  <button
                    type="button"
                    onClick={dismissResumeBanner}
                    className="p-2 rounded-xl border text-xs cursor-pointer hover:bg-slate-100"
                    style={{ borderColor: 'var(--sc-border)', color: 'var(--sc-ink-muted)' }}
                    title={isAr ? 'إغلاق' : 'Dismiss'}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Facet Liquid-Glass Executive Stage Card (Shown on detailed modules) */}
          {!isStandaloneDashboard && (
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
                      ? `الفصل ${detailedIndex} / ${DETAILED_MODULE_ORDER.length}`
                      : `Chapter ${detailedIndex} / ${DETAILED_MODULE_ORDER.length}`}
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
                {/* 1-Tap Favorite Chapter Star */}
                <button
                  type="button"
                  onClick={toggleCurrentChapterFavorite}
                  className="p-2.5 rounded-2xl border flex items-center justify-center transition-all cursor-pointer hover:scale-105"
                  style={{
                    backgroundColor: isCurrentChapterFavorite ? 'var(--sc-accent-soft)' : 'var(--sc-surface)',
                    borderColor: isCurrentChapterFavorite ? 'var(--sc-accent)' : 'var(--sc-border)',
                    color: isCurrentChapterFavorite ? '#D97706' : 'var(--sc-ink-muted)',
                  }}
                  title={
                    isCurrentChapterFavorite
                      ? isAr
                        ? 'في المفضلة (انقر للإزالة)'
                        : 'In favorites (Click to remove)'
                      : isAr
                      ? 'إضافة هذا الفصل للمفضلة'
                      : 'Add chapter to favorites'
                  }
                >
                  <Star
                    className={`w-4 h-4 transition-transform ${
                      isCurrentChapterFavorite ? 'fill-amber-400 text-amber-500 scale-110' : ''
                    }`}
                  />
                </button>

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
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {currentTab === 'master-overview' ? (
                <MasterOverviewView
                  lang={lang}
                  onNavigate={handleJumpToModule}
                  onAwardPoints={awardPoints}
                  onOpenAiCoach={() => setCoachOpen(true)}
                  onAskAiAboutNode={(contextText) => {
                    setCoachSelectedText(contextText);
                    setCoachOpen(true);
                  }}
                  onOpenDiploma={() => setDiplomaOpen(true)}
                  onOpenVault={() => setVaultOpen(true)}
                  onPrint={handlePrint}
                  progress={progress}
                />
              ) : (
              <Suspense fallback={<ModuleSkeletonLoader />}>
                {currentTab === 'smart-study-os' && (
                  <SmartStudyOsView
                    lang={lang}
                    onNavigate={handleJumpToModule}
                    onAwardPoints={awardPoints}
                    onOpenTimer={() => setStudyTimerOpen(true)}
                    onAskAiCoachWithText={(contextText) => {
                      setCoachSelectedText(contextText);
                      setCoachOpen(true);
                    }}
                  />
                )}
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
                {currentTab === 'hormozi-books' && <HormoziBooksLibraryView lang={lang} />}
                {currentTab === 'hormozi-videos-playbooks' && <HormoziVideosVaultView lang={lang} />}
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
                {currentTab === 'ads-legendary' && (
                  <AdsLegendaryVaultView
                    lang={lang}
                    onAwardPoints={awardPoints}
                    onAskAiCoachWithText={(contextText) => {
                      setCoachSelectedText(contextText);
                      setCoachOpen(true);
                    }}
                  />
                )}
              </Suspense>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Mandatory Real-World Business Situation Battle Quiz for Every Detailed Section */}
          {!isStandaloneDashboard && (
            <ModuleBattleQuiz
              key={`battle-${currentTab}`}
              moduleId={currentTab}
              lang={lang}
              onAwardPoints={awardPoints}
              onBookmarkScenario={handleBookmarkScenario}
              isBookmarked={isFavorite}
            />
          )}

          {/* Quranic & Companion Reality Insights (واقعيات) under every detailed screen/module */}
          {!isStandaloneDashboard && (
            <QuranicRealityBox moduleId={currentTab} lang={lang} />
          )}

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
        </MasteryProvider>

        {/* Zero-Fluff Context-Aware AI Explainer Drawer (Loaded only when opened) */}
        {coachOpen && (
          <Suspense fallback={null}>
            <GeminiCoachDrawer
              isOpen={coachOpen}
              onClose={() => setCoachOpen(false)}
              lang={lang}
              moduleId={currentTab}
              moduleTitle={currentModuleTitle}
              initialSelectedText={coachSelectedText}
              onAwardPoints={awardPoints}
            />
          </Suspense>
        )}

        {/* Printable Comprehensive PDF Document (Loaded strictly on-demand when Print is clicked) */}
        {printPdfMounted && (
          <Suspense fallback={null}>
            <PrintPdfOnDemand lang={lang} onDone={handlePrintDone} />
          </Suspense>
        )}

        {/* Calm Theme-Synced Sovereign Footer */}
        <footer
          className="relative z-10 border-t pt-7 pb-24 md:py-7 px-5 sm:px-8 lg:px-12 no-print mt-auto"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-border)',
          }}
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2.5">
              <BrandCrestLogo variant="emblem" surface="royal" size={32} lang={lang} />
              <span className="font-black tracking-wide" style={{ color: 'var(--sc-ink)' }}>
                {isAr
                  ? `${BRAND_CORE.brandAr} · ${BRAND_CORE.shortTagAr}`
                  : `${BRAND_CORE.brandEn} · ${BRAND_CORE.shortTagEn}`}
              </span>
            </div>

            <p className="text-center sm:text-start text-xs max-w-lg" style={{ color: 'var(--sc-ink-muted)' }}>
              {isAr
                ? `${activeTheme.nameAr} · تباين بصري عالٍ ومساحة قراءة هادئة · بفضل الله وتوفيقه.`
                : `${activeTheme.nameEn} · High-contrast cognitive reading clarity · 100% preserved curriculum.`}
            </p>

            <div className="flex items-center gap-2 shrink-0">
              <motion.button
                type="button"
                whileHover={{ y: -1, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setBrandKitOpen(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border font-bold text-xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
              >
                <Shield className="w-3.5 h-3.5 text-amber-600" />
                <span>{isAr ? 'دليل وهوية البراند' : 'Brand Kit'}</span>
              </motion.button>

              <motion.button
                type="button"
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
          </div>
        </footer>

        {/* Persistent Bookmarks & Last Stopped Reading Location Drawer (Loaded when opened) */}
        {favoritesDrawerOpen && (
          <Suspense fallback={null}>
            <FavoritesDrawer
              isOpen={favoritesDrawerOpen}
              onClose={() => setFavoritesDrawerOpen(false)}
              lang={lang}
              favorites={favorites}
              lastRead={lastRead}
              onSelectModule={handleJumpToModule}
              onRemoveFavorite={removeFavorite}
              onClearAll={clearAllFavorites}
              onSaveCurrentLocation={saveCurrentBookmark}
              currentModuleName={currentModuleTitle}
            />
          </Suspense>
        )}

        {/* Science-Backed Pomodoro Focus Study Timer (Loaded when opened) */}
        {studyTimerOpen && (
          <Suspense fallback={null}>
            <StudyTimerModal
              isOpen={studyTimerOpen}
              onClose={() => setStudyTimerOpen(false)}
              lang={lang}
              onAwardPoints={awardPoints}
            />
          </Suspense>
        )}

        {/* Horizontal Scrollable Mobile Bottom Quick Bar */}
        <MobileQuickBar
          lang={lang}
          currentTab={currentTab}
          onSelectTab={handleJumpToModule}
          favoritesCount={favorites.length}
          onOpenDirectory={() => setShowModulesGrid((v) => !v)}
          onOpenFavorites={() => setFavoritesDrawerOpen(true)}
          onOpenTimer={() => setStudyTimerOpen(true)}
          onOpenAiCoach={() => setCoachOpen(true)}
          onOpenDiploma={() => setDiplomaOpen(true)}
          onOpenVault={() => setVaultOpen(true)}
          onOpenBrandKit={() => setBrandKitOpen(true)}
          onToggleAudio={handleToggleAudio}
          isAudioPlaying={audioReader.isPlaying}
          isAudioPaused={audioReader.isPaused}
          audioProgress={audioReader.speakingProgress}
          audioCurrentText={audioReader.currentText}
          onPauseAudio={audioReader.pause}
          onResumeAudio={audioReader.resume}
          onStopAudio={audioReader.stop}
          audioSpeed={audioReader.rate}
          onChangeAudioSpeed={audioReader.cycleRate}
        />

        {/* Official Verifiable $1,000 Executive Diploma Credential (Loaded when opened) */}
        {diplomaOpen && (
          <Suspense fallback={null}>
            <DiplomaCertificateModal
              isOpen={diplomaOpen}
              onClose={() => setDiplomaOpen(false)}
              lang={lang}
              progress={progress}
              rankTitle={{ en: rank.titleEn, ar: rank.titleAr }}
            />
          </Suspense>
        )}

        {/* High-Ticket Commercial Contracts & Grand Slam Assets Vault (Loaded when opened) */}
        {vaultOpen && (
          <Suspense fallback={null}>
            <HighTicketVaultModal
              isOpen={vaultOpen}
              onClose={() => setVaultOpen(false)}
              lang={lang}
            />
          </Suspense>
        )}

        {/* ApexCloser Commercial Brand Kit & Social Asset Studio (Loaded when opened) */}
        {brandKitOpen && (
          <Suspense fallback={null}>
            <BrandKitModal
              isOpen={brandKitOpen}
              onClose={() => setBrandKitOpen(false)}
              lang={lang}
              onApplyRoyalTheme={() => {
                setThemeId('apex-royal');
                setBrandKitOpen(false);
              }}
            />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}
