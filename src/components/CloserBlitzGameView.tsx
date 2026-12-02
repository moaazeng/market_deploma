import React, { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Language } from '../types';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  Gamepad2,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Trophy,
  Zap,
  ShieldCheck,
  Flame,
  LogOut,
  Clock,
} from 'lucide-react';

interface CloserBlitzGameViewProps {
  lang: Language;
  onAwardPoints: (
    delta: number,
    actionKey: string,
    reasonEn: string,
    reasonAr: string,
    allowRepeat?: boolean
  ) => void;
  onExitToCurriculum: () => void;
}

type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY' | 'GAME_OVER' | 'VICTORY';

interface TacticalCard {
  keyNum: string;
  labelEn: string;
  labelAr: string;
  tagEn: string;
  tagAr: string;
  certaintyDelta: number;
  feedbackEn: string;
  feedbackAr: string;
  isOptimal: boolean;
}

interface BossStage {
  id: number;
  nameEn: string;
  nameAr: string;
  ticketEn: string;
  ticketAr: string;
  patienceSec: number;
  objectionEn: string;
  objectionAr: string;
  cards: TacticalCard[];
}

const HIGH_SCORE_KEY = 'sc_closer_blitz_highscore_v1';

const BOSS_STAGES: BossStage[] = [
  {
    id: 1,
    nameEn: 'WhatsApp Price-Shopper',
    nameAr: 'عميل الواتساب: بكام من الآخر؟',
    ticketEn: '$450 · Quick Retainer',
    ticketAr: '15,000 ج.م · باقة نمو سريعة',
    patienceSec: 18,
    objectionEn: '“Just send me the price first. If it is expensive, do not waste my time.”',
    objectionAr: '«ابعتلي السعر الأول من غير رغي، لو غالي مش هضيع وقتي ووقتك.»',
    cards: [
      {
        keyNum: '1',
        labelEn: 'Drop 30% discount immediately just to keep them on the chat',
        labelAr: 'أعمل خصم 30% فوراً عشان ميمشيش وأكسب البيعة',
        tagEn: 'Weak Frame',
        tagAr: 'تدمير القيمة',
        certaintyDelta: -25,
        feedbackEn: 'Immediate discounting kills authority and signals desperation.',
        feedbackAr: 'الخصم السريع بيكسر هيبتك وبيثبت له إن سعرك أصلاً مضروب.',
        isOptimal: false,
      },
      {
        keyNum: '2',
        labelEn: 'Anchor value range + ask 1 diagnostic filter question before quoting',
        labelAr: 'تثبيت نطاق القيمة + سؤال تشخيصي واحد: ما الهدف الرقمي خلال 90 يوماً؟',
        tagEn: 'Straight Line + Value Eq.',
        tagAr: 'الخط المستقيم + معادلة القيمة',
        certaintyDelta: 38,
        feedbackEn: 'Sharp! You kept control of the frame and quantified ROI before price.',
        feedbackAr: 'ضربة معلم! سحبت دفة الحوار لملعب النتيجة قبل السعر.',
        isOptimal: true,
      },
      {
        keyNum: '3',
        labelEn: 'Send a 6-paragraph PDF company profile brochure',
        labelAr: 'أبعتله ملف PDF من 15 صفحة يقرأه براحته',
        tagEn: 'Chatter Trap',
        tagAr: 'فخ الثرثرة',
        certaintyDelta: -15,
        feedbackEn: 'Unread brochures kill momentum; price shoppers vanish.',
        feedbackAr: 'الكتيبات الطويلة بتدفن الصفقة والعميل عمره ما هيفتحها.',
        isOptimal: false,
      },
      {
        keyNum: '4',
        labelEn: 'Give a tight anchor bracket + micro risk-reversal guarantee',
        labelAr: 'نطاق سعري مبدئي مشروط بالنتيجة + ضمان تنفيذ عملي',
        tagEn: 'Hormozi Guarantee',
        tagAr: 'ضمان هورموزي',
        certaintyDelta: 28,
        feedbackEn: 'Solid leverage — lowers perceived risk while defending margin.',
        feedbackAr: 'ممتاز — قللت المخاطرة مع الحفاظ على السعر.',
        isOptimal: false,
      },
    ],
  },
  {
    id: 2,
    nameEn: 'Burned Clinic Owner',
    nameAr: 'صاحب عيادة اتنصب عليه من 3 شركات',
    ticketEn: '$1,800 · Growth OS',
    ticketAr: '65,000 ج.م · نظام تشغيل ونمو',
    patienceSec: 17,
    objectionEn: '“Every agency promised leads and burned my ad budget. Why are you different?”',
    objectionAr: '«كل الوكالات وعدتني بمرضى وحرقت فلوس الإعلانات، إيه يضمنلي إنك مش زيهم؟»',
    cards: [
      {
        keyNum: '1',
        labelEn: 'Triple A (Acknowledge → Associate past burn → Pivot to Proof + Guarantee)',
        labelAr: 'إطار Triple A: أتفهم غضبك تماماً + ربط بالنتيجة + إثبات أرقام وضمان استرداد',
        tagEn: 'Hormozi Triple A',
        tagAr: 'Triple A الاحترافي',
        certaintyDelta: 42,
        feedbackEn: 'Textbook Triple A! You validated their scar and replaced trust with proof.',
        feedbackAr: 'احترافية كاملة! عالجت وجعه الأول وبنيت اليقين بالأدلة لا بالوعود.',
        isOptimal: true,
      },
      {
        keyNum: '2',
        labelEn: 'Argue that those other agencies were amateurs and you are genius',
        labelAr: 'أهاجم الشركات التانية وأقوله إحنا أذكى ناس في السوق',
        tagEn: 'Ego Clash',
        tagAr: 'صدام الأنا',
        certaintyDelta: -22,
        feedbackEn: 'Bragging triggers skepticism in burned buyers.',
        feedbackAr: 'المبالغة والكلام المرسل بيزود شك العميل المجروح.',
        isOptimal: false,
      },
      {
        keyNum: '3',
        labelEn: 'Offer 30 days completely free with zero onboarding commitment',
        labelAr: 'أعرض شهر مجاني بالكامل بدون أي التزام منه',
        tagEn: 'Zero Skin-in-Game',
        tagAr: 'عميل بلا التزام',
        certaintyDelta: -8,
        feedbackEn: 'Those who pay nothing pay no attention.',
        feedbackAr: 'من لا يدفع لا يلتزم ولا يحترم النظام.',
        isOptimal: false,
      },
      {
        keyNum: '4',
        labelEn: 'Show 2 verified clinic case studies with exact cost-per-booking metrics',
        labelAr: 'عرض حالتي عيادة بأرقام تكلفة الحجز الفعلية ومؤشر العائد',
        tagEn: 'Certainty Loop',
        tagAr: 'حلقة اليقين',
        certaintyDelta: 30,
        feedbackEn: 'Real numbers raise Logical Certainty immediately.',
        feedbackAr: 'الأرقام الموثقة بترفع يقين المنطق فوراً.',
        isOptimal: false,
      },
    ],
  },
  {
    id: 3,
    nameEn: 'The Partner Stall',
    nameAr: 'فخ الشريك: لازم أسأل شريكي الأول',
    ticketEn: '$3,500 · Full Funnel',
    ticketAr: '120,000 ج.م · نظام مبيعات كامل',
    patienceSec: 16,
    objectionEn: '“Looks great, but I never make big decisions without asking my partner first.”',
    objectionAr: '«الفكرة ممتازة فعلاً، بس لازم أرجع لشريكي الأول قبل ما ناخد قرار.»',
    cards: [
      {
        keyNum: '1',
        labelEn: 'Say “Okay, call me next week when he decides” and hang up',
        labelAr: 'تمام، استشيره وكلمني الأسبوع الجاي لما تقرروا',
        tagEn: 'Deal Graveyard',
        tagAr: 'مقبرة الصفقات',
        certaintyDelta: -30,
        feedbackEn: 'He will pitch your offer poorly to his partner and it will die.',
        feedbackAr: 'هينقل فكرتك لشريكه بشكل ناقص وتنتهي الصفقة للأبد.',
        isOptimal: false,
      },
      {
        keyNum: '2',
        labelEn: 'Isolate the 3 Tens + equip him with the exact 3-number partner memo + book 3-way slot',
        labelAr: 'فحص الثلاث عشرات الآن + ورقة الأرقام الـ 3 للشريك + حجز مكالمة ثلاثية خلال 24 ساعة',
        tagEn: 'Belfort Partner Isolation',
        tagAr: 'عزل الشريك وحسم القرار',
        certaintyDelta: 44,
        feedbackEn: 'Masterful! You surfaced hidden doubts AND controlled the partner handoff.',
        feedbackAr: 'إغلاق سيادي! اكتشفت الاعتراض الحقيقي وضبطت خطوة الشريك بوقت محدد.',
        isOptimal: true,
      },
      {
        keyNum: '3',
        labelEn: 'Pressure him: “Are you not the real decision maker here?”',
        labelAr: 'تحديه: يعني إنت مش صاحب القرار الحقيقي في شركتك؟',
        tagEn: 'Hostile Push',
        tagAr: 'استفزاز العميل',
        certaintyDelta: -28,
        feedbackEn: 'Never attack a prospect’s status — you trigger defense walls.',
        feedbackAr: 'إهانة مكانة العميل بتقفل باب التفاهم نهائياً.',
        isOptimal: false,
      },
      {
        keyNum: '4',
        labelEn: 'Confirm personal Ten: “If your partner agrees today, would you start?”',
        labelAr: 'تثبيت قناعته الشخصية: لو شريكك وافق النهارده، هل أنت شخصياً مقتنع بنسبة 10/10؟',
        tagEn: 'Smoke-Screen Test',
        tagAr: 'اختبار الدخان',
        certaintyDelta: 30,
        feedbackEn: 'Strong check! Exposes whether “partner” is real or a smoke screen.',
        feedbackAr: 'اختبار ذكي بيكشف هل الشريك سبب حقيقي أم ستار دخان.',
        isOptimal: false,
      },
    ],
  },
  {
    id: 4,
    nameEn: 'Global Enterprise Skeptic',
    nameAr: 'مدير مشتريات دولي: الميزانية مقفولة',
    ticketEn: '$8,500 · Global B2B Rollout',
    ticketAr: '280,000 ج.م · عقد مؤسسي',
    patienceSec: 15,
    objectionEn: '“Q4 budget is frozen. Come back in 6 months.”',
    objectionAr: '«ميزانية الربع الحالي مقفولة تماماً، ارجعلنا بعد 6 شهور.»',
    cards: [
      {
        keyNum: '1',
        labelEn: 'Quantify Cost of Inaction (6-month bleed) + propose staged low-friction pilot',
        labelAr: 'حساب تكلفة التأجيل لـ 6 شهور + عرض تجربة أولية منخفضة المخاطرة من ميزانية التشغيل',
        tagEn: 'ROI + Pilot Reframe',
        tagAr: 'تكلفة الخسارة + بايلوت',
        certaintyDelta: 45,
        feedbackEn: 'Elite closer move! Budgets unlock when inaction costs more than the fee.',
        feedbackAr: 'تحويل العجز لقوة! لما خسارة التأجيل تبان بالأرقام، الميزانية بتتفتح فوراً.',
        isOptimal: true,
      },
      {
        keyNum: '2',
        labelEn: 'Put a sticky note in CRM for 6 months from today',
        labelAr: 'أسجل تذكير بعد 6 شهور وأقفل المكالمة بلطف',
        tagEn: 'Passive Surrender',
        tagAr: 'استسلام لطيف',
        certaintyDelta: -20,
        feedbackEn: 'Six-month follow-ups almost never convert without an anchored cost.',
        feedbackAr: 'متابعة بعد 6 شهور بدون إثبات تكلفة الخسارة معناها نسيان تام.',
        isOptimal: false,
      },
      {
        keyNum: '3',
        labelEn: 'Send generic macro-economic slides about AI transformation',
        labelAr: 'إرسال عرض عام عن أهمية التحول الرقمي في العالم',
        tagEn: 'Zero Urgency',
        tagAr: 'بدون إلحاح',
        certaintyDelta: -12,
        feedbackEn: 'Executives buy specific margin recovery, not generic hype.',
        feedbackAr: 'صناع القرار يدفعون لإنقاذ الأرباح لا للشعارات العامة.',
        isOptimal: false,
      },
      {
        keyNum: '4',
        labelEn: 'Ask who owns the revenue leak KPI and request a 12-minute ROI walkthrough',
        labelAr: 'تحديد المسؤول عن تسرب الإيرادات وحجز 12 دقيقة لحساب العائد الفوري',
        tagEn: 'Champion Finding',
        tagAr: 'اقتناص البطل الداخلي',
        certaintyDelta: 28,
        feedbackEn: 'Good enterprise navigation toward revenue pain.',
        feedbackAr: 'توجيه ممتاز نحو صاحب ألم الخسارة الحقيقي.',
        isOptimal: false,
      },
    ],
  },
  {
    id: 5,
    nameEn: 'Final Boss: 403M ERP Whale',
    nameAr: 'الوحش الأخير: حوت مصانع الـ ERP والـ 403M',
    ticketEn: '$25,000+ · Sovereign Deal',
    ticketAr: '403M Blueprint · صفقة عمرك',
    patienceSec: 15,
    objectionEn: '“Your competitors are 3x larger firms. Give me one undeniable reason to sign with you.”',
    objectionAr: '«منافسوك شركات أكبر منك بـ 3 أضعاف؛ اديني سبب واحد قاطع أوقع معاك دلوقتي.»',
    cards: [
      {
        keyNum: '1',
        labelEn: 'Combine Belfort Empathy+Power tonality + Moaaz Whiteboard Economics + Ironclad Speed Guarantee',
        labelAr: 'دمج نبرة القوة واليقين + اقتصاديات السبورة (عائد واضح مقابل تكلفة) + ضمان سرعة التنفيذ',
        tagEn: 'Sovereign Closer Finisher',
        tagAr: 'الضربة السيادية القاضية',
        certaintyDelta: 52,
        feedbackEn: 'UNSTOPPABLE! You unified Belfort tonality, Hormozi guarantee, and Moaaz math!',
        feedbackAr: 'أسطوري! جمعت نبرة بلفورت وضمان هورموزي وأرقام سبورة معاذ في ضربة واحدة!',
        isOptimal: true,
      },
      {
        keyNum: '2',
        labelEn: 'Get defensive and apologize for having a smaller team',
        labelAr: 'الدفاع والاعتذار عن صغر حجم الفريق مقارنة بالمنافسين',
        tagEn: 'Broken Frame',
        tagAr: 'انكسار الإطار',
        certaintyDelta: -32,
        feedbackEn: 'Apologizing confirms their worst fear and collapses certainty.',
        feedbackAr: 'الاعتذار عن حجمك بيؤكد مخاوفه ويهدم اليقين فوراً.',
        isOptimal: false,
      },
      {
        keyNum: '3',
        labelEn: 'Promise unrealistic 24-hour full migration you cannot deliver',
        labelAr: 'وعد خيالي بنقل كل بيانات المصنع في 24 ساعة مستحيلة',
        tagEn: 'Trust Suicide',
        tagAr: 'انتحار المصداقية',
        certaintyDelta: -25,
        feedbackEn: 'Whales smell fake promises instantaneously.',
        feedbackAr: 'صناع الصفقات الكبرى بيكتشفوا المبالغة في ثانيتين.',
        isOptimal: false,
      },
      {
        keyNum: '4',
        labelEn: 'Contrast bloated 14-month agency lag vs. your 30-day founder-led execution',
        labelAr: 'مقارنة بطء الوكالات الضخمة (14 شهراً) بتنفيذك المباشر خلال 30 يوماً',
        tagEn: 'Speed Asymmetry',
        tagAr: 'ميزة السرعة الحاسمة',
        certaintyDelta: 34,
        feedbackEn: 'Sharp speed-to-value positioning!',
        feedbackAr: 'تموضع ذكي يضرب بطء الشركات الكبرى في مقتل!',
        isOptimal: false,
      },
    ],
  },
];

export const CloserBlitzGameView: React.FC<CloserBlitzGameViewProps> = ({
  lang,
  onAwardPoints,
  onExitToCurriculum,
}) => {
  const isAr = lang === 'ar';

  const [inArenaShell, setInArenaShell] = useState(true);
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [stageIdx, setStageIdx] = useState(0);
  const [certainty, setCertainty] = useState(45);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [surgeReady, setSurgeReady] = useState(true);
  const [surgeActive, setSurgeActive] = useState(false);
  const [patienceLeft, setPatienceLeft] = useState(BOSS_STAGES[0].patienceSec);
  const [muted, setMuted] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<{
    text: string;
    positive: boolean;
  } | null>(null);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(HIGH_SCORE_KEY) || 0);
    } catch {
      return 0;
    }
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);

  const stage = BOSS_STAGES[stageIdx];

  const playTone = useCallback(
    (freq: number, duration = 0.12, type: OscillatorType = 'triangle', gainPeak = 0.08) => {
      if (muted) return;
      try {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioContext();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') void ctx.resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration + 0.02);
      } catch {
        // fail gracefully when audio blocked
      }
    },
    [muted]
  );

  const saveHighScoreIfNeeded = useCallback(
    (finalScore: number) => {
      if (finalScore > highScore) {
        setHighScore(finalScore);
        try {
          localStorage.setItem(HIGH_SCORE_KEY, String(finalScore));
        } catch {
          // ignore
        }
      }
    },
    [highScore]
  );

  const startFreshRun = useCallback(() => {
    setStageIdx(0);
    setCertainty(45);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setSurgeReady(true);
    setSurgeActive(false);
    setPatienceLeft(BOSS_STAGES[0].patienceSec);
    setLastFeedback(null);
    setPhase('PLAYING');
    playTone(523.25, 0.14);
  }, [playTone]);

  const handleCardPlay = useCallback(
    (card: TacticalCard) => {
      if (phase !== 'PLAYING') return;

      const multiplier = card.certaintyDelta > 0 && surgeActive ? 2 : 1;
      const effectiveDelta = card.certaintyDelta * multiplier;
      const nextCertainty = Math.max(0, Math.min(100, certainty + effectiveDelta));

      if (surgeActive) {
        setSurgeActive(false);
      }

      if (effectiveDelta > 0) {
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        setMaxCombo((m) => Math.max(m, nextCombo));
        const gainedPoints = Math.round((effectiveDelta * 12 + nextCombo * 25) * (card.isOptimal ? 1.25 : 1));
        const nextScore = score + gainedPoints;
        setScore(nextScore);
        setLastFeedback({
          text: isAr ? card.feedbackAr : card.feedbackEn,
          positive: true,
        });
        playTone(card.isOptimal ? 784 : 620, 0.14, 'triangle');

        if (nextCertainty >= 100) {
          saveHighScoreIfNeeded(nextScore);
          onAwardPoints(
            20,
            `blitz-stage-${stage.id}-${Date.now()}`,
            `Closed ${stage.nameEn}`,
            `إغلاق صفقة: ${stage.nameAr}`,
            true
          );

          try {
            void confetti({
              particleCount: 45,
              spread: 60,
              origin: { y: 0.65 },
            });
          } catch {
            // ignore
          }

          if (stageIdx === BOSS_STAGES.length - 1) {
            onAwardPoints(
              80,
              `blitz-victory-${Date.now()}`,
              'Won Closer Blitz Arena!',
              'إتمام حلبة الإغلاق 403M بنجاح!',
              true
            );
            setPhase('VICTORY');
            playTone(987.77, 0.25, 'sine');
          } else {
            setPhase('ROUND_SUMMARY');
          }
          setCertainty(100);
          return;
        }
      } else {
        setCombo(0);
        setLastFeedback({
          text: isAr ? card.feedbackAr : card.feedbackEn,
          positive: false,
        });
        playTone(196, 0.18, 'sawtooth', 0.06);

        if (nextCertainty <= 0) {
          saveHighScoreIfNeeded(score);
          setCertainty(0);
          setPhase('GAME_OVER');
          return;
        }
      }

      setCertainty(nextCertainty);
      setPatienceLeft((prev) => Math.min(stage.patienceSec, Math.max(2, prev + (effectiveDelta > 0 ? 3 : -2))));
    },
    [phase, surgeActive, certainty, combo, score, isAr, playTone, saveHighScoreIfNeeded, onAwardPoints, stage, stageIdx]
  );

  const advanceNextBoss = useCallback(() => {
    const nextIdx = stageIdx + 1;
    setStageIdx(nextIdx);
    setCertainty(40);
    setSurgeReady(true);
    setSurgeActive(false);
    setPatienceLeft(BOSS_STAGES[nextIdx].patienceSec);
    setLastFeedback(null);
    setPhase('PLAYING');
    playTone(587.33, 0.14);
  }, [stageIdx, playTone]);

  // Delta-clamped game loop for Buyer Patience Timer
  useEffect(() => {
    if (!inArenaShell || phase !== 'PLAYING') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    lastFrameRef.current = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = now;

      setPatienceLeft((prev) => {
        const next = prev - dt;
        if (next <= 0) {
          saveHighScoreIfNeeded(score);
          setPhase('GAME_OVER');
          playTone(150, 0.28, 'sawtooth', 0.07);
          return 0;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [inArenaShell, phase, score, saveHighScoreIfNeeded, playTone]);

  // Keyboard Controls: 1-4 Play Cards, Space Surge/Start, Esc Pause, M Mute
  useEffect(() => {
    if (!inArenaShell) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'm' || e.key === 'M') {
        setMuted((m) => !m);
        return;
      }
      if (e.key === 'Escape') {
        if (phase === 'PLAYING') setPhase('PAUSED');
        else if (phase === 'PAUSED') setPhase('PLAYING');
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        if (phase === 'TITLE_MENU' || phase === 'GAME_OVER' || phase === 'VICTORY') {
          e.preventDefault();
          startFreshRun();
          return;
        }
        if (phase === 'ROUND_SUMMARY') {
          e.preventDefault();
          advanceNextBoss();
          return;
        }
        if (phase === 'PLAYING' && e.key === ' ' && surgeReady && !surgeActive) {
          e.preventDefault();
          setSurgeReady(false);
          setSurgeActive(true);
          playTone(880, 0.1);
          return;
        }
      }
      if (phase === 'PLAYING' && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const card = stage.cards[idx];
        if (card) handleCardPlay(card);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inArenaShell, phase, surgeReady, surgeActive, stage, startFreshRun, advanceNextBoss, handleCardPlay, playTone]);

  if (!inArenaShell) {
    return (
      <div className="space-y-8">
        <section className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-5 shadow-xs max-w-3xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-[#0F3D2E] text-amber-300 flex items-center justify-center mx-auto shadow-sm">
            <Gamepad2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            {isAr ? 'حلبة الإغلاق السريع (CLOSER BLITZ)' : 'CLOSER BLITZ · Tactical Card Arena'}
          </h1>
          <p className="text-base text-slate-600 max-w-xl mx-auto">
            {isAr
              ? 'لعبة حقيقية لتثبيت مهارات هورموزي وجوردان بلفورت في الذاكرة العضلية تحت ضغط الوقت الحقيقي. كل صفقة تغلقها تمنحك نقاط إتقان!'
              : 'Real-time tactical arena wiring Hormozi & Belfort closes into muscle memory under pressure. Every closed deal awards Mastery Points.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setPhase('TITLE_MENU');
                setInArenaShell(true);
              }}
              className="px-6 py-3.5 rounded-2xl bg-[#0F3D2E] hover:bg-[#14513D] text-white font-black text-base flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Play className="w-5 h-5 text-amber-300" />
              <span>{isAr ? 'دخول حلبة اللعب الكاملة' : 'Enter Full-Screen Arena'}</span>
            </button>
          </div>
        </section>

        <LessonMentalDrillStudio unitKey="view-closer-game" lang={lang} />
      </div>
    );
  }

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 bg-[#0F3D2E] text-white flex flex-col overflow-y-auto select-none"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 20%, rgba(25, 108, 79, 0.65), rgba(11, 44, 33, 0.98))',
      }}
    >
      {/* Top In-Game Telemetry HUD */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-emerald-200/15">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setInArenaShell(false);
              onExitToCurriculum();
            }}
            className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{isAr ? 'العودة للمنهج' : 'Exit Arena'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label="Toggle Sound"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Volume2 className="w-4 h-4 text-emerald-300" />}
          </button>

          {phase === 'PLAYING' && (
            <button
              type="button"
              onClick={() => setPhase('PAUSED')}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <Pause className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm font-black tabular-nums">
          <div className="flex items-center gap-1.5 text-amber-300">
            <Trophy className="w-4 h-4" />
            <span>{isAr ? `الأعلى: ${highScore}` : `BEST: ${highScore}`}</span>
          </div>
          <div className="flex items-center gap-1.5 text-white">
            <span>{isAr ? `النقاط: ${score}` : `SCORE: ${score}`}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sky-300">
            <Flame className="w-4 h-4" />
            <span>{isAr ? `كومبو x${combo}` : `COMBO x${combo}`}</span>
          </div>
        </div>
      </div>

      {/* Main Arena Viewport */}
      <div className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col justify-center">
        {phase === 'TITLE_MENU' && (
          <div className="text-center max-w-2xl mx-auto space-y-6 py-6">
            {/* Bespoke SVG Arena Emblem */}
            <svg viewBox="0 0 120 120" className="w-24 h-24 mx-auto drop-shadow-lg" aria-hidden="true">
              <defs>
                <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FCD34D" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>
              <polygon
                points="60,8 106,32 106,78 60,112 14,78 14,32"
                fill="#14533E"
                stroke="url(#crestGold)"
                strokeWidth="4"
              />
              <path d="M36 68 L52 46 L64 58 L84 36" fill="none" stroke="#FCD34D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="84" cy="36" r="5" fill="#FCD34D" />
            </svg>

            <div className="space-y-3">
              <p className="text-xs font-black tracking-[0.2em] uppercase text-amber-300">
                {isAr ? 'حلبة القوة الذهنية 403M' : 'SOVEREIGN TACTICAL CARD ARENA'}
              </p>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
                {isAr ? 'مبارزة الإغلاق السريع' : 'CLOSER BLITZ'}
              </h1>
              <p className="text-base sm:text-lg text-emerald-100/90 max-w-xl mx-auto leading-relaxed">
                {isAr
                  ? 'اهزم 5 عملاء مترددين قبل نفاد صبرهم وارفع اليقين إلى 100% باستخدام كروت هورموزي وبلفورت.'
                  : 'Push Buyer Certainty to 100% across 5 escalating bosses before patience runs out.'}
              </p>
            </div>

            <button
              type="button"
              onClick={startFreshRun}
              className="px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-lg inline-flex items-center gap-2.5 cursor-pointer shadow-xl transition-transform active:scale-95"
            >
              <Play className="w-5 h-5 fill-slate-950" />
              <span>{isAr ? 'ابدأ المبارزة الآن' : 'Start Arena'}</span>
            </button>

            <p className="text-xs text-emerald-200/80 font-semibold">
              {isAr
                ? 'اختصارات اللعب: اضغط البطاقة أو المفاتيح 1–4 · Space لتعزيز الثقة 2x · Esc للإيقاف'
                : 'Controls: Click Card or Keys 1–4 · Space = 2x Confidence Surge · Esc = Pause · M = Mute'}
            </p>
          </div>
        )}

        {phase === 'PLAYING' && (
          <div className="space-y-5">
            {/* Boss Banner & Non-Hue-Only Dual Meters */}
            <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-emerald-200/20 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                    {isAr ? `المرحلة ${stage.id} من ${BOSS_STAGES.length}` : `BOSS ${stage.id} OF ${BOSS_STAGES.length}`}
                  </span>
                  <h2 className="text-2xl font-black text-white">
                    {isAr ? stage.nameAr : stage.nameEn}
                  </h2>
                  <p className="text-xs font-bold text-emerald-200">
                    {isAr ? stage.ticketAr : stage.ticketEn}
                  </p>
                </div>

                {/* Surge 2x Button */}
                <button
                  type="button"
                  disabled={!surgeReady || surgeActive}
                  onClick={() => {
                    if (!surgeReady) return;
                    setSurgeReady(false);
                    setSurgeActive(true);
                    playTone(880, 0.12);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                    surgeActive
                      ? 'bg-amber-400 text-slate-950 ring-2 ring-white'
                      : surgeReady
                      ? 'bg-amber-400/90 hover:bg-amber-300 text-slate-950'
                      : 'bg-white/10 text-white/40 cursor-not-allowed'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>
                    {surgeActive
                      ? isAr
                        ? 'مضاعف اليقين 2x مفعّل!'
                        : '2X SURGE ARMED!'
                      : surgeReady
                      ? isAr
                        ? 'تفعيل مضاعف الثقة (Space)'
                        : 'Confidence Surge 2x (Space)'
                      : isAr
                      ? 'تم استخدام المضاعف'
                      : 'Surge Used'}
                  </span>
                </button>
              </div>

              {/* Dual Meters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-black tabular-nums">
                    <span className="flex items-center gap-1 text-emerald-200">
                      <ShieldCheck className="w-4 h-4 text-emerald-300" />
                      <span>{isAr ? 'يقين الشراء (Certainty)' : 'BUYER CERTAINTY'}</span>
                    </span>
                    <span className="text-amber-300">{certainty}% / 100%</span>
                  </div>
                  <div className="h-3.5 rounded-full bg-black/30 overflow-hidden border border-white/15">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                      style={{ width: `${certainty}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-black tabular-nums">
                    <span className="flex items-center gap-1 text-sky-200">
                      <Clock className="w-4 h-4 text-sky-300" />
                      <span>{isAr ? 'صبر العميل المتبقي' : 'BUYER PATIENCE'}</span>
                    </span>
                    <span className={patienceLeft <= 5 ? 'text-rose-300' : 'text-white'}>
                      {patienceLeft.toFixed(1)}s
                    </span>
                  </div>
                  <div className="h-3.5 rounded-full bg-black/30 overflow-hidden border border-white/15">
                    <div
                      className={`h-full transition-all duration-100 ${
                        patienceLeft <= 5 ? 'bg-rose-400' : 'bg-sky-400'
                      }`}
                      style={{ width: `${Math.max(0, (patienceLeft / stage.patienceSec) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Objection Speech Bubble */}
              <div className="rounded-2xl bg-black/25 border border-white/15 p-4 text-lg sm:text-xl font-bold text-amber-50 leading-relaxed">
                {isAr ? stage.objectionAr : stage.objectionEn}
              </div>

              {lastFeedback && (
                <div
                  className={`rounded-xl px-4 py-2.5 text-sm font-bold ${
                    lastFeedback.positive
                      ? 'bg-emerald-400/20 text-emerald-100 border border-emerald-300/40'
                      : 'bg-rose-400/20 text-rose-100 border border-rose-300/40'
                  }`}
                >
                  {lastFeedback.text}
                </div>
              )}
            </div>

            {/* 4 Tactile Ivory Playing Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {stage.cards.map((card) => (
                <button
                  key={card.keyNum}
                  type="button"
                  onClick={() => handleCardPlay(card)}
                  className="group min-h-[76px] rounded-2xl bg-white hover:bg-amber-50 text-slate-900 p-4 text-start border-2 border-white hover:border-amber-300 shadow-lg transition-all active:scale-[0.98] cursor-pointer flex items-start gap-3.5"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#0F3D2E] text-amber-300 font-black text-sm flex items-center justify-center shrink-0 tabular-nums">
                    {card.keyNum}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                      {isAr ? card.labelAr : card.labelEn}
                    </p>
                    <span className="inline-block text-xs font-bold text-emerald-800">
                      {isAr ? card.tagAr : card.tagEn}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === 'PAUSED' && (
          <div className="max-w-md mx-auto text-center rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-8 space-y-5">
            <h2 className="text-3xl font-black">{isAr ? 'إيقاف مؤقت' : 'PAUSED'}</h2>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setPhase('PLAYING')}
                className="w-full py-3.5 rounded-xl bg-amber-400 text-slate-950 font-black text-base cursor-pointer"
              >
                {isAr ? 'استكمال المبارزة' : 'Resume (Esc)'}
              </button>
              <button
                type="button"
                onClick={startFreshRun}
                className="w-full py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-base cursor-pointer"
              >
                {isAr ? 'إعادة من البداية' : 'Restart Run'}
              </button>
            </div>
          </div>
        )}

        {phase === 'ROUND_SUMMARY' && (
          <div className="max-w-lg mx-auto text-center rounded-3xl bg-white/12 backdrop-blur-md border border-amber-300/35 p-8 space-y-5">
            <p className="text-xs font-black uppercase tracking-widest text-amber-300">
              {isAr ? 'تم إغلاق الصفقة بنجاح! (+20 نقطة إتقان)' : 'DEAL CLOSED · +20 MASTERY XP'}
            </p>
            <h2 className="text-3xl font-black text-white">
              {isAr ? stage.nameAr : stage.nameEn}
            </h2>
            <p className="text-base text-emerald-100">{lastFeedback?.text}</p>
            <button
              type="button"
              onClick={advanceNextBoss}
              className="w-full py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-lg cursor-pointer shadow-lg"
            >
              {isAr ? 'مواجهة الخصم التالي (Enter)' : 'Face Next Buyer Boss (Enter)'}
            </button>
          </div>
        )}

        {(phase === 'GAME_OVER' || phase === 'VICTORY') && (
          <div className="max-w-lg mx-auto text-center rounded-3xl bg-white/12 backdrop-blur-md border border-white/25 p-8 space-y-5">
            <Trophy className="w-14 h-14 text-amber-300 mx-auto" />
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              {phase === 'VICTORY'
                ? isAr
                  ? 'سيادة مطلقة! أغلقت جميع الصفقات'
                  : 'SOVEREIGN SWEEP · ALL 5 DEALS CLOSED!'
                : isAr
                ? 'هرب العميل — حلل الخطأ وجرب فوراً'
                : 'BUYER WALKED — SHARPEN YOUR FRAME'}
            </h2>
            <div className="grid grid-cols-2 gap-3 text-sm font-black tabular-nums">
              <div className="rounded-xl bg-black/25 p-3">
                <span className="block text-xs text-emerald-200">{isAr ? 'النتيجة' : 'SCORE'}</span>
                <span className="text-2xl text-amber-300">{score}</span>
              </div>
              <div className="rounded-xl bg-black/25 p-3">
                <span className="block text-xs text-emerald-200">{isAr ? 'أقصى كومبو' : 'MAX COMBO'}</span>
                <span className="text-2xl text-sky-300">x{maxCombo}</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={startFreshRun}
                className="flex-1 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isAr ? 'العب مرة أخرى (Enter)' : 'Play Again (Enter)'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setInArenaShell(false);
                  onExitToCurriculum();
                }}
                className="flex-1 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-base cursor-pointer"
              >
                {isAr ? 'العودة للمنهج' : 'Back to Curriculum'}
              </button>
            </div>
          </div>
        )}

        {(phase === 'TITLE_MENU' || phase === 'GAME_OVER' || phase === 'VICTORY') && (
          <div className="w-full text-start select-text">
            <LessonMentalDrillStudio unitKey="view-closer-game" lang={lang} variant="arena" />
          </div>
        )}
      </div>
    </div>
  );
};
