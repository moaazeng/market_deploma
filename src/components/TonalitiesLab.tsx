import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { tenTonalities } from '../data/tonalitiesData';
import { TiltGlassCard, WordReveal } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  Headphones,
  Volume2,
  Play,
  Pause,
  Lock,
  Unlock,
  Sparkles,
  Activity,
  Info,
  CheckCircle2
} from 'lucide-react';

interface TonalitiesLabProps {
  lang: Language;
}

export const TonalitiesLab: React.FC<TonalitiesLabProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [selectedTonalityId, setSelectedTonalityId] = useState<string>(tenTonalities[0].id);
  const [isPlayingAudioSim, setIsPlayingAudioSim] = useState(false);

  const [productCertainty, setProductCertainty] = useState(9);
  const [youTrust, setYouTrust] = useState(9);
  const [companyTrust, setCompanyTrust] = useState(9);
  const [actionThresholdLowered, setActionThresholdLowered] = useState(true);
  const [painThresholdBreached, setPainThresholdBreached] = useState(true);

  const currentTonality = tenTonalities.find((t) => t.id === selectedTonalityId) || tenTonalities[0];

  const isSafeUnlocked =
    productCertainty >= 9 &&
    youTrust >= 9 &&
    companyTrust >= 9 &&
    actionThresholdLowered &&
    painThresholdBreached;

  const handlePlaySimulation = () => {
    setIsPlayingAudioSim(true);
    setTimeout(() => {
      setIsPlayingAudioSim(false);
    }, 4500);
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <TiltGlassCard
        maxTilt={2}
        glowColor="rgba(99, 102, 241, 0.14)"
        className="bg-gradient-to-br from-white/95 via-indigo-50/75 to-amber-50/65 border border-indigo-200 rounded-2xl p-6 shadow-sm"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-700 mb-1">
              <Headphones className="w-4 h-4 text-indigo-600" />
              <span>{isAr ? 'مختبر الصوتيات وعلم التأثير العصبي' : 'ACOUSTIC SCIENCE & NEURO-INFLUENCE LAB'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              <WordReveal
                text={
                  isAr
                    ? 'النبرات الصوتية الـ 10 وشفرة الخزنة الخماسية'
                    : 'The 10 Core Tonalities & The 5-Number Vault Combination'
                }
              />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              {isAr
                ? 'الكلمات تمثل 9% فقط من التواصل البشري الواعي؛ بينما النبرة ولغة الجسد تشكلان 90%. النبرة هي اللغة السرية التي تخاطب العقل الباطن مباشرة.'
                : 'Words constitute merely 9% of human communication; tonality (45%) and body language (45%) make up 90%. Tonality is the secret language of subconscious influence.'}
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono bg-white/95 px-4 py-2.5 rounded-xl border border-slate-200 shrink-0 tabular-nums shadow-xs">
            <span className="text-slate-700 font-semibold">Words 9%</span>
            <span className="text-slate-300">·</span>
            <span className="text-amber-700 font-black">Tonality 45%</span>
            <span className="text-slate-300">·</span>
            <span className="text-emerald-700 font-black">Body 45%</span>
          </div>
        </div>
      </TiltGlassCard>

      {/* SECTION 1: THE 10 TONALITIES STUDIO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            {isAr ? 'قائمة النبرات الصوتية الـ 10 (جوردان بلفورت):' : 'The 10 Core Straight Line Tonalities:'}
          </h3>

          <div className="space-y-1.5 max-h-[580px] overflow-y-auto pr-1">
            {tenTonalities.map((tone) => {
              const isSelected = tone.id === selectedTonalityId;
              return (
                <button
                  key={tone.id}
                  onClick={() => {
                    setSelectedTonalityId(tone.id);
                    setIsPlayingAudioSim(false);
                  }}
                  className={`w-full p-3 rounded-xl border text-left rtl:text-right transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                      : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center font-mono tabular-nums ${
                        isSelected ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {tone.number}
                    </span>
                    <div>
                      <p className={`text-xs font-bold leading-tight ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                        {isAr ? tone.nameAr : tone.name}
                      </p>
                      <p className={`text-[10px] mt-0.5 font-mono ${isSelected ? 'text-sky-100' : 'text-slate-500'}`}>
                        {tone.pitchFrequency}
                      </p>
                    </div>
                  </div>
                  <Volume2 className={`w-4 h-4 ${isSelected ? 'text-amber-300' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTonality.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[11px] font-mono font-bold text-blue-700 uppercase tracking-wider">
                    {isAr
                      ? `النبرة #${currentTonality.number} · الملف الصوتي العصبي`
                      : `TONALITY #${currentTonality.number} · ACOUSTIC PROFILE`}
                  </span>
                  <h4 className="text-lg font-black text-slate-900 mt-0.5">
                    {isAr ? currentTonality.nameAr : currentTonality.name}
                  </h4>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePlaySimulation}
                  className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-xs cursor-pointer"
                >
                  {isPlayingAudioSim ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>{isAr ? 'إيقاف المحاكاة' : 'Stop Cadence'}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isAr ? 'محاكاة النبرة والإيقاع' : 'Simulate Cadence'}</span>
                    </>
                  )}
                </motion.button>
              </div>

              {/* Dynamic GPU-Animated Sound Wave Visualizer */}
              <div className="bg-gradient-to-br from-sky-50/85 to-indigo-50/40 border border-sky-200 rounded-xl p-4 flex flex-col items-center justify-center">
                <div className="flex items-center justify-center gap-1.5 h-12 w-full">
                  {Array.from({ length: 28 }).map((_, i) => {
                    const heights = [36, 58, 86, 44, 96, 70, 52, 92, 100, 62, 74, 48, 88, 95, 56, 42, 78, 90, 50, 68, 82, 94, 58, 40, 72, 52, 36, 28];
                    const baseHeight = isPlayingAudioSim ? heights[i % heights.length] : 20;
                    return (
                      <div
                        key={i}
                        className={`w-1.5 rounded-full transition-colors duration-200 ${
                          isPlayingAudioSim
                            ? 'bg-gradient-to-t from-blue-600 via-emerald-500 to-amber-400 animate-wave-bar'
                            : 'bg-sky-200'
                        }`}
                        style={
                          {
                            height: `${baseHeight}%`,
                            '--wave-dur': `${0.48 + (i % 5) * 0.11}s`,
                            '--wave-delay': `${(i % 7) * 0.06}s`
                          } as React.CSSProperties
                        }
                      />
                    );
                  })}
                </div>
                <div className="flex items-center justify-between w-full mt-2 text-[10px] font-mono text-slate-500 border-t border-sky-200/70 pt-1.5">
                  <span>{isAr ? 'رنين الحجاب الحاجز: ثابت' : 'Vocal Resonance: Calibrated'}</span>
                  <span className="text-blue-700 font-bold">
                    {isPlayingAudioSim
                      ? isAr
                        ? 'جارِ البث الصوتي التكتيكي...'
                        : 'Transmitting Downward Certainty...'
                      : isAr
                      ? 'جاهز للتجربة'
                      : 'Ready'}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-mono text-emerald-800 uppercase font-bold flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-emerald-600" />
                    {isAr ? 'الملف الصوتي وكيفية الأداء:' : 'Acoustic Mechanics & Execution:'}
                  </span>
                  <p className="text-xs text-slate-800 leading-relaxed">
                    {isAr ? currentTonality.acousticProfileAr : currentTonality.acousticProfile}
                  </p>
                </div>

                <div className="bg-indigo-50/80 p-3.5 rounded-xl border border-indigo-200 space-y-1">
                  <span className="text-[10px] font-mono text-indigo-800 uppercase font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    {isAr ? 'الرسالة التي يسمعها عقله الباطن فوراً:' : 'What Their Subconscious Mind Hears:'}
                  </span>
                  <p className="text-xs text-indigo-950 leading-relaxed">
                    {isAr ? currentTonality.subconsciousMessageAr : currentTonality.subconsciousMessage}
                  </p>
                </div>

                <div className="bg-amber-50/80 p-4 rounded-xl border border-amber-200 space-y-1.5">
                  <span className="text-[10px] font-mono text-amber-800 uppercase font-bold">
                    {isAr ? 'السكريبت النموذجي للتدريب بصوتك:' : 'Exact Training Script:'}
                  </span>
                  <p className="text-xs font-mono text-amber-950 italic leading-relaxed">
                    "{isAr ? currentTonality.exampleScriptAr : currentTonality.exampleScript}"
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* SECTION 2: THE 5-NUMBER COMBINATION SAFE SIMULATOR */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-700 mb-1">
              <Lock className="w-4 h-4 text-amber-600" />
              <span>{isAr ? 'محاكي فك شفرة خزنة العقل البشري' : 'THE HUMAN MIND SAFE-CRACKER INTERACTIVE LAB'}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900">
              {isAr ? 'خزنة الشراء ذات الأرقام الخمسة (The 5-Number Combination)' : 'The 5 Combination Dials Required to Close Any Human Being'}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              {isAr
                ? 'حرك المؤشرات لترى هل ستفتح الخزنة ويتم التعاقد أم ستظل مقفلة بسبب نقص أحد الأرقام.'
                : 'Adjust the certainty dials to test whether the vault opens or stays locked due to a deficient number.'}
            </p>
          </div>

          <div
            className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-mono text-xs font-bold transition-all shrink-0 ${
              isSafeUnlocked
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-rose-50 text-rose-800 border-rose-300'
            }`}
          >
            {isSafeUnlocked ? (
              <>
                <Unlock className="w-4 h-4 text-emerald-600" />
                <span>{isAr ? 'الخزنة فُتحت: مبروك تم الإغلاق!' : 'SAFE OPENS: CLOSED DEAL!'}</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 text-rose-600" />
                <span>{isAr ? 'الخزنة مقفلة: العميل يتردد' : 'SAFE LOCKED: PROSPECT HESITATING'}</span>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black flex items-center justify-center font-mono">1</span>
                {isAr ? 'اليقين بالمنتج (Product)' : 'The Product / Offer'}
              </span>
              <span className={`text-xs font-mono font-black tabular-nums ${productCertainty >= 9 ? 'text-emerald-700' : 'text-amber-700'}`}>
                {productCertainty} / 10
              </span>
            </div>
            <input type="range" min="1" max="10" value={productCertainty} onChange={(e) => setProductCertainty(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
            <p className="text-[11px] text-slate-600">
              {productCertainty < 9 ? (isAr ? 'ضعيف: يحتاج لدورة تراكمية إضافية' : 'Deficient: Needs product looping') : (isAr ? 'يقين منطقي وعاطفي مكتمل' : 'Airtight logical & emotional certainty')}
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black flex items-center justify-center font-mono">2</span>
                {isAr ? 'الثقة فيك شخصياً (You)' : 'Trust & Connect with You'}
              </span>
              <span className={`text-xs font-mono font-black tabular-nums ${youTrust >= 9 ? 'text-emerald-700' : 'text-amber-700'}`}>
                {youTrust} / 10
              </span>
            </div>
            <input type="range" min="1" max="10" value={youTrust} onChange={(e) => setYouTrust(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
            <p className="text-[11px] text-slate-600">
              {youTrust < 9 ? (isAr ? 'حذر: يخشى أنك تبيعه وتختفي' : 'Hesitant: Fears you are just transactional') : (isAr ? 'يراك شريكاً أميناً ومستشاراً موثوقاً' : 'Sees you as an ethical, peer consultant')}
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black flex items-center justify-center font-mono">3</span>
                {isAr ? 'الثقة في الشركة (Company)' : 'Trust in the Company'}
              </span>
              <span className={`text-xs font-mono font-black tabular-nums ${companyTrust >= 9 ? 'text-emerald-700' : 'text-amber-700'}`}>
                {companyTrust} / 10
              </span>
            </div>
            <input type="range" min="1" max="10" value={companyTrust} onChange={(e) => setCompanyTrust(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
            <p className="text-[11px] text-slate-600">
              {companyTrust < 9 ? (isAr ? 'قلق من خدمة ما بعد البيع والاستقرار' : 'Worried about customer service') : (isAr ? 'مطمئن لقوة الكيان وسجله النقي' : 'Deeply confident in corporate legacy')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
          <div
            onClick={() => setActionThresholdLowered(!actionThresholdLowered)}
            className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
              actionThresholdLowered ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <div>
              <p className="text-xs font-bold flex items-center gap-2">
                <span className="font-mono">#4</span>
                <span>{isAr ? 'خفض حاجز التردد (Action Threshold)' : 'Action Threshold Lowered'}</span>
              </p>
              <p className="text-[11px] opacity-80 mt-1">
                {isAr ? 'عبر تفكيك أسوأ سيناريو + فترة تجربة 30 يوماً' : 'Via "What’s the worst that can happen?" + 30-day trial'}
              </p>
            </div>
            <CheckCircle2 className={`w-5 h-5 shrink-0 ${actionThresholdLowered ? 'text-emerald-600' : 'text-slate-300'}`} />
          </div>

          <div
            onClick={() => setPainThresholdBreached(!painThresholdBreached)}
            className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
              painThresholdBreached ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <div>
              <p className="text-xs font-bold flex items-center gap-2">
                <span className="font-mono">#5</span>
                <span>{isAr ? 'كسر حاجز الألم (Pain Threshold Breached)' : 'Pain Threshold Breached'}</span>
              </p>
              <p className="text-[11px] opacity-80 mt-1">
                {isAr ? 'تضخيم تكلفة التسويف ونزيف الخسائر المستمر' : 'Amplified the bleeding cost of doing nothing for 6 months'}
              </p>
            </div>
            <CheckCircle2 className={`w-5 h-5 shrink-0 ${painThresholdBreached ? 'text-emerald-600' : 'text-slate-300'}`} />
          </div>
        </div>

        <div className="mt-6 p-4 rounded-xl bg-sky-50/70 border border-sky-200 text-xs leading-relaxed flex items-start gap-3">
          <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-900 block mb-0.5">
              {isAr ? 'التشخيص التحليلي لحالة الخزنة:' : 'Safe-Cracking Psychological Analysis:'}
            </span>
            {isSafeUnlocked ? (
              <span className="text-emerald-800 font-medium">
                {isAr
                  ? 'جميع الأرقام الخمسة محاذاة عند القمة! اليقين تام بالحل، الثقة في شخصك ونزاهتك كاملة، المؤسسة موثوقة، تم تأمين المخاطرة بتجربة 30 يوماً، وتكلفة التسويف أصبحت لا تُطاق. الصفقة تغلق الآن حتماً!'
                  : 'All 5 combination numbers are calibrated to perfection! Product certainty is white-hot, personal integrity is validated, corporate standing is rock-solid, downside risk is capped, and acute pain compels immediate signing.'}
              </span>
            ) : (
              <span className="text-rose-800 font-medium">
                {isAr
                  ? 'الخزنة لن تفتح بعد! هناك رقم ناقص. إذا طلبت التوقيع الآن فسيصدمك باعتراض دخاني ("سأفكر في الأمر"). يجب أن تدور في حلقة تراكمية جديدة (Loop) لترفع الرقم الضعيف أولاً.'
                  : 'The safe remains locked! One or more numbers are deficient. If you ask for the order now, they will dissemble with a smoke screen ("Let me think about it"). Loop back to raise the deficient number.'}
              </span>
            )}
          </div>
        </div>
      </div>

      <LessonMentalDrillStudio unitKey="view-tonalities" lang={lang} />
    </div>
  );
};
