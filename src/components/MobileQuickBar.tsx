import React from 'react';
import {
  LayoutGrid,
  Star,
  Headphones,
  Timer,
  Sparkles,
  Pause,
  Play,
  Square,
  Volume2,
  Crown,
  Briefcase,
} from 'lucide-react';

interface MobileQuickBarProps {
  lang: 'en' | 'ar';
  favoritesCount: number;
  onOpenDirectory: () => void;
  onOpenFavorites: () => void;
  onOpenTimer: () => void;
  onOpenAiCoach: () => void;
  onOpenDiploma?: () => void;
  onOpenVault?: () => void;
  onToggleAudio: () => void;
  isAudioPlaying: boolean;
  isAudioPaused: boolean;
  audioProgress: number;
  audioCurrentText: string;
  onPauseAudio: () => void;
  onResumeAudio: () => void;
  onStopAudio: () => void;
  audioSpeed: number;
  onChangeAudioSpeed: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({
  lang,
  favoritesCount,
  onOpenDirectory,
  onOpenFavorites,
  onOpenTimer,
  onOpenAiCoach,
  onOpenDiploma,
  onOpenVault,
  onToggleAudio,
  isAudioPlaying,
  isAudioPaused,
  audioProgress,
  audioCurrentText,
  onPauseAudio,
  onResumeAudio,
  onStopAudio,
  audioSpeed,
  onChangeAudioSpeed,
}) => {
  const isAr = lang === 'ar';

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 no-print select-none">
      {/* Floating Audio Player Strip (Active while speaking) */}
      {(isAudioPlaying || isAudioPaused) && (
        <div
          className="mx-3 mb-2 px-3.5 py-2.5 rounded-2xl border shadow-xl flex items-center justify-between gap-3 text-xs backdrop-blur-md"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-accent)',
          }}
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <Volume2 className="w-4 h-4 text-emerald-600 animate-pulse shrink-0" />
            <div className="min-w-0">
              <p className="font-bold truncate text-[11px]" style={{ color: 'var(--sc-ink)' }}>
                {audioCurrentText || (isAr ? 'جاري القراءة الصوتية...' : 'Reading aloud...')}
              </p>
              <div className="w-24 h-1 rounded-full bg-slate-200 mt-1 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-200"
                  style={{ width: `${audioProgress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onChangeAudioSpeed}
              className="px-2 py-1 rounded-lg border font-mono font-bold text-[10px]"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
                color: 'var(--sc-ink)',
              }}
            >
              {audioSpeed}x
            </button>

            {isAudioPaused ? (
              <button
                type="button"
                onClick={onResumeAudio}
                className="p-1.5 rounded-lg bg-emerald-600 text-white"
                title={isAr ? 'استئناف' : 'Resume'}
              >
                <Play className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onPauseAudio}
                className="p-1.5 rounded-lg bg-amber-600 text-white"
                title={isAr ? 'إيقاف مؤقت' : 'Pause'}
              >
                <Pause className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={onStopAudio}
              className="p-1.5 rounded-lg bg-rose-600 text-white"
              title={isAr ? 'إيقاف' : 'Stop'}
            >
              <Square className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Thumb Dock */}
      <nav
        className="border-t backdrop-blur-xl px-1 py-1.5 grid grid-flow-col auto-cols-fr gap-0.5 items-center shadow-2xl"
        style={{
          backgroundColor: 'var(--sc-header-bg)',
          borderColor: 'var(--sc-border)',
          paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))',
        }}
        aria-label={isAr ? 'الشريط السريع للهاتف' : 'Mobile Quick Navigation'}
      >
        {/* 1. Directory */}
        <button
          type="button"
          onClick={onOpenDirectory}
          className="min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-xl text-[9.5px] font-bold cursor-pointer transition-colors"
          style={{ color: 'var(--sc-ink)' }}
        >
          <LayoutGrid className="w-4 h-4 mb-0.5 shrink-0" style={{ color: 'var(--sc-accent)' }} />
          <span className="truncate max-w-full">{isAr ? 'الفصول' : 'Modules'}</span>
        </button>

        {/* 2. Favorites */}
        <button
          type="button"
          onClick={onOpenFavorites}
          className="min-w-0 relative flex flex-col items-center justify-center py-1 px-0.5 rounded-xl text-[9.5px] font-bold cursor-pointer transition-colors"
          style={{ color: 'var(--sc-ink)' }}
        >
          <Star className="w-4 h-4 mb-0.5 shrink-0 text-amber-500 fill-amber-400" />
          <span className="truncate max-w-full">{isAr ? 'المفضلة' : 'Saved'}</span>
          {favoritesCount > 0 && (
            <span
              className="absolute -top-0.5 end-1 w-4 h-4 rounded-full text-[9px] font-black text-white flex items-center justify-center shadow-xs"
              style={{ backgroundColor: 'var(--sc-accent)' }}
            >
              {favoritesCount}
            </span>
          )}
        </button>

        {/* 3. Audio Narration */}
        <button
          type="button"
          onClick={onToggleAudio}
          className={`min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-xl text-[9.5px] font-bold cursor-pointer transition-colors ${
            isAudioPlaying ? 'text-emerald-700' : ''
          }`}
          style={{ color: isAudioPlaying ? '#059669' : 'var(--sc-ink)' }}
        >
          <Headphones className={`w-4 h-4 mb-0.5 shrink-0 ${isAudioPlaying ? 'animate-bounce text-emerald-600' : ''}`} />
          <span className="truncate max-w-full">{isAr ? (isAudioPlaying ? 'يقرأ' : 'استمع') : isAudioPlaying ? 'Playing' : 'Audio'}</span>
        </button>

        {/* 4. Study Timer */}
        <button
          type="button"
          onClick={onOpenTimer}
          className="min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-xl text-[9.5px] font-bold cursor-pointer transition-colors"
          style={{ color: 'var(--sc-ink)' }}
        >
          <Timer className="w-4 h-4 mb-0.5 shrink-0" style={{ color: 'var(--sc-accent-2)' }} />
          <span className="truncate max-w-full">{isAr ? 'المؤقت' : 'Timer'}</span>
        </button>

        {/* 5. Executive Diploma ($1,000 Credential) */}
        {onOpenDiploma && (
          <button
            type="button"
            onClick={onOpenDiploma}
            className="min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-xl text-[9.5px] font-bold cursor-pointer transition-colors"
            style={{ color: 'var(--sc-accent)' }}
          >
            <Crown className="w-4 h-4 mb-0.5 shrink-0 text-amber-500" />
            <span className="truncate max-w-full">{isAr ? 'الشهادة' : 'Diploma'}</span>
          </button>
        )}

        {/* 6. High-Ticket Vault */}
        {onOpenVault && (
          <button
            type="button"
            onClick={onOpenVault}
            className="min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-xl text-[9.5px] font-bold cursor-pointer transition-colors"
            style={{ color: 'var(--sc-ink)' }}
          >
            <Briefcase className="w-4 h-4 mb-0.5 shrink-0 text-slate-500" />
            <span className="truncate max-w-full">{isAr ? 'العقود' : 'Vault'}</span>
          </button>
        )}

        {/* 7. AI Coach */}
        <button
          type="button"
          onClick={onOpenAiCoach}
          className="min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-xl text-[9.5px] font-bold text-white cursor-pointer shadow-xs"
          style={{
            backgroundColor: 'var(--sc-accent)',
          }}
        >
          <Sparkles className="w-4 h-4 mb-0.5 shrink-0 text-amber-300" />
          <span className="truncate max-w-full">{isAr ? 'الشارح' : 'Coach'}</span>
        </button>
      </nav>
    </div>
  );
};
