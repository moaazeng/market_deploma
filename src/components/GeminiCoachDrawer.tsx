import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../types';
import {
  Sparkles,
  X,
  Send,
  RotateCcw,
  BookMarked,
  Check,
  Copy,
  Trash2,
  AlertTriangle,
  Target,
  Cpu,
  Crown,
  Lightbulb,
  MessageSquareQuote,
  ShieldAlert,
  HelpCircle,
  Loader2,
  Clock,
} from 'lucide-react';

interface GeminiCoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  moduleId: string;
  moduleTitle: string;
  initialSelectedText: string;
  onAwardPoints: (
    delta: number,
    actionKey: string,
    reasonEn: string,
    reasonAr: string,
    allowRepeat?: boolean
  ) => void;
}

interface SavedCoachNote {
  id: string;
  timestamp: string;
  moduleTitle: string;
  selectedText: string;
  question: string;
  explanation: string;
  model?: string;
  attemptsUsed?: number;
  latencyMs?: number;
}

type SectionKey = 'CORE' | 'EXAMPLE' | 'SCRIPT' | 'TRAP' | 'CHECK';

interface ParsedSection {
  key: SectionKey;
  title: string;
  body: string;
}

const STORAGE_KEY = 'sc_ai_coach_notes_v1';

const MODULE_QUICK_PROMPTS: Record<string, { ar: string[]; en: string[] }> = {
  curriculum: {
    ar: [
      'اشرح لي قاعدة الـ 4 ثوانٍ بعقلية بلفورت وهورموزي بأمثلة حية',
      'كيف أطبق الثلاث عشرات (3 Tens) إذا رفض العميل السعر؟',
      'كيف أنشئ حلقة يقين تقنع صاحب شركة مصرية في دقيقتين؟',
    ],
    en: [
      'Break down the 4-second rule using Belfort + Hormozi with numbers',
      'How do I move all 3 Tens when a buyer stalls on price?',
      'Build me a crisp 4-line certainty loop with Chris Voss empathy',
    ],
  },
  'hormozi-academy': {
    ar: [
      'حوّل معادلة القيمة لهورموزي لعرض لا يُرفض في عيادة أو B2B',
      'كيف أستخدم إطار Triple A في الاعتراضات القاسية بأمثلة واقعية؟',
      'اشرح لي قاعدة Give-Ask مع أمثلة تقنع أي عميل متردد',
    ],
    en: [
      'Turn Hormozi Value Equation into an undeniable clinic/B2B offer',
      'Apply Triple A objection crusher on a burned buyer with examples',
      'Show me a practical Give-Ask sequence with exact scripts',
    ],
  },
  'hormozi-books': {
    ar: [
      'صمّم لي تسلسل Money Model كامل (Attraction + Upsell + Downsell + Continuity) لعملي',
      'كيف أحسب معادلة الفطيرة (Pie Equation) وأكتشف نقطة التفعيل لخفض الـ Churn؟',
      'رتّب خطوتي القادمة على خارطة Stages 0–9 واكتب إيميل الـ 9 كلمات لعملائي النائمين',
    ],
    en: [
      'Design a complete 4-step Money Model sequence tailored to my business',
      'How do I calculate the Pie Equation and isolate Activation Point to slash churn?',
      'Place my current Stage (0–9) and draft a custom 9-Word Revival Email',
    ],
  },
  'hormozi-videos-playbooks': {
    ar: [
      'قيّم مشروعي على مؤشر Idiot Index (الـ 5 فئات) وصمّم لي خطة إطلاق Tesla Roadster من الصفر',
      'ساعدني في فك عنق الزجاجة #1 بسؤال Inversion وحوّل اشتراكاتي إلى دورة 28 يوماً (13 دورة)',
      'اكتب لي خطة Rainmaker كاملة بـ 3 أدوات (Lead Form + Sheet + SMS) واختبار مكتب الاستقبال',
    ],
    en: [
      'Score my business on the 5-tier Idiot Index and map a Day-1 Tesla Roadster launch plan',
      'Diagnose my #1 Bottleneck via Inversion and model converting retainers to 28-day billing',
      'Build my 48-hour 3-tool Rainmaker stack (Ad -> Sheets -> SMS) and front-desk partnership script',
    ],
  },
  'moaaz-ventures': {
    ar: [
      'اشرح لي فكرة الـ 403M واقتصاديات السبورة بمثال رقمي واضح',
      'كيف أقدّم مشروع ERPnext أو AI لمالك مصنع متردد؟',
    ],
    en: [
      'Break down 403M whiteboard economics with real deal numbers',
      'Pitch an ERP/AI transformation to a skeptical factory CEO',
    ],
  },
  'ads-legendary': {
    ar: [
      'طبق بوابات الجودة الثمانية (8/8 QC Gates) على إعلاني واستبدل الكلام الإنشائي ببراهين ملموسة',
      'صمّم لي 5 خطافات فيروسية (أول 1.5 ثانية) باللهجة المصرية/الخليجية مع قمع تعليقات للواتساب',
      'صمم لي خطة كاش سريع لدفع عند الاستلام (COD) في مصر تخفض المرتجعات لأقل من 9%',
      'رتّب مراحل خطة الـ 12 مرحلة لحملتي وحدد شروط الإيقاف والربح الصارمة قبل الصرف',
    ],
    en: [
      'Audit my ad script across the 8/8 Pre-Spend QC Gates and replace fluff with proof',
      'Write 5 scroll-stopping 1.5s viral hooks with comment-to-WhatsApp fast-cash triggers',
      'Design an Egypt/GCC Fast-Cash direct response playbook slashing COD return rates',
      'Map my campaign across the 12-stage pipeline with hard pre-written kill thresholds',
    ],
  },
};

const SECTION_STYLE_MAP: Record<
  SectionKey,
  {
    container: string;
    headerBar: string;
    titleColor: string;
    badgeBg: string;
    icon: React.ComponentType<{ className?: string }>;
    defaultAr: string;
    defaultEn: string;
  }
> = {
  CORE: {
    container: 'rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50/90 via-white to-blue-50/60 p-4 space-y-2',
    headerBar: 'flex items-center justify-between gap-2 pb-2 border-b border-sky-200/70',
    titleColor: 'text-blue-900',
    badgeBg: 'bg-blue-600 text-white',
    icon: Crown,
    defaultAr: 'قانون العمالقة الأساسي (الزتونة)',
    defaultEn: 'Titans’ Core Law (Zero Fluff)',
  },
  EXAMPLE: {
    container: 'rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/50 p-4 space-y-2',
    headerBar: 'flex items-center justify-between gap-2 pb-2 border-b border-amber-200/70',
    titleColor: 'text-amber-950',
    badgeBg: 'bg-amber-500 text-slate-950',
    icon: Lightbulb,
    defaultAr: 'أمثلة واقعية بالأرقام (مصر + عالمي)',
    defaultEn: 'Vivid Real-World Examples (Local + Global)',
  },
  SCRIPT: {
    container: 'rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/50 p-4 space-y-2',
    headerBar: 'flex items-center justify-between gap-2 pb-2 border-b border-emerald-200/70',
    titleColor: 'text-emerald-950',
    badgeBg: 'bg-emerald-600 text-white',
    icon: MessageSquareQuote,
    defaultAr: 'السكريبت الجاهز + نبرة الصوت',
    defaultEn: 'Word-for-Word Closer Script & Tonality',
  },
  TRAP: {
    container: 'rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50/85 via-white to-indigo-50/50 p-4 space-y-2',
    headerBar: 'flex items-center justify-between gap-2 pb-2 border-b border-violet-200/70',
    titleColor: 'text-violet-950',
    badgeBg: 'bg-violet-600 text-white',
    icon: ShieldAlert,
    defaultAr: 'فخ الهواة الذي يدمر الصفقة',
    defaultEn: 'Amateur Trap to Avoid',
  },
  CHECK: {
    container: 'rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50/85 via-white to-pink-50/50 p-4 space-y-2',
    headerBar: 'flex items-center justify-between gap-2 pb-2 border-b border-rose-200/70',
    titleColor: 'text-rose-950',
    badgeBg: 'bg-rose-600 text-white',
    icon: HelpCircle,
    defaultAr: 'اختبار الإتقان السريع',
    defaultEn: 'Instant Mastery Self-Check',
  },
};

function renderFormattedInline(line: string): React.ReactNode {
  const segments = line.split(/(\*\*[^*]+\*\*)/g);
  return segments.map((seg, idx) => {
    if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
      return (
        <strong key={idx} className="font-extrabold text-slate-950 bg-amber-100/55 px-1 rounded">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{seg}</React.Fragment>;
  });
}

function renderFormattedParagraphs(body: string): React.ReactNode {
  return body
    .split('\n')
    .filter((l) => l.trim().length > 0)
    .map((line, i) => (
      <p key={i} className="leading-relaxed text-slate-800 text-sm sm:text-base">
        {renderFormattedInline(line)}
      </p>
    ));
}

function parseStructuredSections(text: string, isAr: boolean): ParsedSection[] {
  const regex = /\[SECTION:(CORE|EXAMPLE|SCRIPT|TRAP|CHECK)\]/g;
  const matches = [...text.matchAll(regex)];
  if (matches.length === 0) return [];

  const sections: ParsedSection[] = [];
  for (let i = 0; i < matches.length; i++) {
    const key = matches[i][1] as SectionKey;
    const startIdx = (matches[i].index ?? 0) + matches[i][0].length;
    const endIdx = i + 1 < matches.length ? (matches[i + 1].index ?? text.length) : text.length;
    const chunk = text.slice(startIdx, endIdx).trim();

    const lines = chunk.split('\n');
    let title = isAr ? SECTION_STYLE_MAP[key].defaultAr : SECTION_STYLE_MAP[key].defaultEn;
    let bodyStartIndex = 0;

    if (lines[0] && (lines[0].includes('**العنوان:**') || lines[0].includes('**Title:**'))) {
      title = lines[0]
        .replace('**العنوان:**', '')
        .replace('**Title:**', '')
        .replace(/\*\*/g, '')
        .trim() || title;
      bodyStartIndex = 1;
    }

    const body = lines.slice(bodyStartIndex).join('\n').trim();
    sections.push({ key, title, body });
  }
  return sections;
}

function RichAnswerRenderer({ text, isAr }: { text: string; isAr: boolean }) {
  const sections = parseStructuredSections(text, isAr);

  if (sections.length === 0) {
    return (
      <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50/70 via-white to-amber-50/40 p-4 space-y-2">
        {renderFormattedParagraphs(text)}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sections.map((sec, idx) => {
        const theme = SECTION_STYLE_MAP[sec.key];
        const Icon = theme.icon;
        return (
          <div key={`${sec.key}-${idx}`} className={theme.container}>
            <div className={theme.headerBar}>
              <div className="flex items-center gap-2">
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${theme.badgeBg}`}>
                  <Icon className="w-4 h-4" />
                </span>
                <h4 className={`text-sm font-black ${theme.titleColor}`}>{sec.title}</h4>
              </div>
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 tabular-nums">
                0{idx + 1}
              </span>
            </div>
            <div className="space-y-1.5 pt-0.5">
              {sec.body ? (
                renderFormattedParagraphs(sec.body)
              ) : (
                <p className="text-xs text-slate-500">...</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export const GeminiCoachDrawer: React.FC<GeminiCoachDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  moduleId,
  moduleTitle,
  initialSelectedText,
  onAwardPoints,
}) => {
  const isAr = lang === 'ar';
  const [selectedText, setSelectedText] = useState(initialSelectedText);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [retryStatusText, setRetryStatusText] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [currentAnswer, setCurrentAnswer] = useState<string | null>(null);
  const [activeModelName, setActiveModelName] = useState<string>('gemini-4-hydrogen');
  const [lastMeta, setLastMeta] = useState<{
    model: string;
    attemptsUsed: number;
    latencyMs?: number;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const runIdRef = useRef(0);

  const [savedNotes, setSavedNotes] = useState<SavedCoachNote[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as SavedCoachNote[];
    } catch {
      // ignore cleanly
    }
    return [];
  });

  useEffect(() => {
    if (initialSelectedText) {
      setSelectedText(initialSelectedText);
      setErrorMsg(null);
    }
  }, [initialSelectedText]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedNotes.slice(0, 40)));
    } catch {
      // ignore cleanly
    }
  }, [savedNotes]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const quickPrompts =
    MODULE_QUICK_PROMPTS[moduleId]?.[isAr ? 'ar' : 'en'] ||
    MODULE_QUICK_PROMPTS.curriculum[isAr ? 'ar' : 'en'];

  const cancelOngoingRequest = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
  };

  const handleExplain = async (overrideQuestion?: string) => {
    const activeQuestion = (overrideQuestion ?? question).trim();
    const activeSelection = selectedText.trim();

    if (!activeSelection && !activeQuestion) {
      setErrorMsg(
        isAr
          ? 'ظلّل أي نص من المنهج أو اكتب سؤالك العملي أولاً.'
          : 'Select text from the page or type your practical question first.'
      );
      return;
    }

    cancelOngoingRequest();
    const currentRunId = ++runIdRef.current;

    setLoading(true);
    setErrorMsg(null);
    setCurrentAnswer('');
    setLastMeta(null);
    setRetryStatusText(
      isAr ? 'جاري الاتصال بمجلس العمالقة (المحاولة 1 من 3)...' : 'Connecting to Titans Coach (Attempt 1/3)...'
    );

    const maxClientRounds = 2;
    let lastErrorMessage = 'Request failed';

    for (let round = 1; round <= maxClientRounds; round++) {
      if (runIdRef.current !== currentRunId) return;

      const controller = new AbortController();
      abortControllerRef.current = controller;
      let inactivityTimer = window.setTimeout(() => controller.abort(new Error('Inactivity timeout (20s)')), 20000);

      const resetInactivityTimer = () => {
        window.clearTimeout(inactivityTimer);
        inactivityTimer = window.setTimeout(() => controller.abort(new Error('Inactivity timeout (20s)')), 20000);
      };

      try {
        const res = await fetch('/api/ai/explain', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'text/event-stream',
          },
          body: JSON.stringify({
            moduleTitle,
            sectionHint: moduleId,
            selectedText: activeSelection,
            userQuestion: activeQuestion,
            lang,
            stream: true,
          }),
          signal: controller.signal,
        });

        const contentType = res.headers.get('content-type') || '';

        if (!res.ok && !contentType.includes('text/event-stream')) {
          const errPayload = (await res.json().catch(() => ({}))) as {
            error?: string;
            retryable?: boolean;
            model?: string;
          };
          if (errPayload.model) setActiveModelName(errPayload.model);
          throw new Error(errPayload.error || `Server error (${res.status})`);
        }

        if (!res.body) {
          throw new Error('Readable stream unavailable');
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let streamedText = '';
        let finishedMeta: { model: string; attemptsUsed: number; latencyMs?: number } | null = null;
        let streamError: { error: string; retryable: boolean } | null = null;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          resetInactivityTimer();
          buffer += decoder.decode(value, { stream: true });

          const events = buffer.split('\n\n');
          buffer = events.pop() || '';

          for (const rawEvent of events) {
            const lines = rawEvent.split('\n');
            let eventName = 'message';
            let dataLine = '';
            for (const line of lines) {
              if (line.startsWith('event:')) eventName = line.slice(6).trim();
              else if (line.startsWith('data:')) dataLine += line.slice(5).trim();
            }
            if (!dataLine) continue;

            try {
              const parsed = JSON.parse(dataLine) as Record<string, unknown>;
              if (eventName === 'status') {
                const att = Number(parsed.attempt || 1);
                const maxAtt = Number(parsed.maxAttempts || 3);
                const mdl = String(parsed.model || 'gemini-4-hydrogen');
                setActiveModelName(mdl);
                setRetryStatusText(
                  isAr
                    ? `جاري التوليد المباشر عبر ${mdl} (المحاولة ${att} من ${maxAtt})...`
                    : `Streaming via ${mdl} (Attempt ${att}/${maxAtt})...`
                );
              } else if (eventName === 'retry') {
                const att = Number(parsed.attempt || 1);
                const maxAtt = Number(parsed.maxRetries || 3);
                setRetryStatusText(
                  isAr
                    ? `إعادة المحاولة التلقائية (${att + 1}/${maxAtt}) بعد تعثر مؤقت...`
                    : `Auto-retrying (${att + 1}/${maxAtt}) after temporary hiccup...`
                );
              } else if (eventName === 'chunk') {
                const delta = String(parsed.delta || '');
                if (delta) {
                  streamedText += delta;
                  setCurrentAnswer(streamedText);
                }
              } else if (eventName === 'done') {
                const finalText = String(parsed.explanation || streamedText);
                streamedText = finalText;
                finishedMeta = {
                  model: String(parsed.model || 'gemini-4-hydrogen'),
                  attemptsUsed: Number(parsed.attemptsUsed || 1),
                  latencyMs: typeof parsed.latencyMs === 'number' ? parsed.latencyMs : undefined,
                };
              } else if (eventName === 'error') {
                streamError = {
                  error: String(parsed.error || 'Upstream error'),
                  retryable: Boolean(parsed.retryable),
                };
              }
            } catch {
              // ignore malformed SSE chunk
            }
          }
        }

        window.clearTimeout(inactivityTimer);

        if (streamError) {
          throw new Error(streamError.error);
        }

        if (!streamedText.trim()) {
          throw new Error(
            isAr ? 'وصل رد فارغ من النموذج — جارٍ إعادة المحاولة...' : 'Empty response received from model.'
          );
        }

        const meta = finishedMeta || { model: activeModelName, attemptsUsed: 1 };
        setCurrentAnswer(streamedText);
        setActiveModelName(meta.model);
        setLastMeta(meta);

        const newNote: SavedCoachNote = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: new Date().toLocaleTimeString(isAr ? 'ar-EG' : 'en-US', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          moduleTitle,
          selectedText: activeSelection,
          question:
            activeQuestion ||
            (isAr ? 'شرح عملي للنص المظلّل بعقلية العمالقة' : 'Titans practical breakdown of highlighted passage'),
          explanation: streamedText,
          model: meta.model,
          attemptsUsed: meta.attemptsUsed,
          latencyMs: meta.latencyMs,
        };
        setSavedNotes((prev) => [newNote, ...prev.slice(0, 39)]);
        onAwardPoints(
          15,
          `ai-explain-${newNote.id}`,
          'Practical Self-Learn AI Breakdown',
          'إتقان عملي عبر الشارح الذكي',
          true
        );
        setLoading(false);
        setRetryStatusText('');
        return;
      } catch (err) {
        window.clearTimeout(inactivityTimer);
        if (runIdRef.current !== currentRunId) return;
        lastErrorMessage = err instanceof Error ? err.message : String(err);

        if (round < maxClientRounds) {
          setRetryStatusText(
            isAr
              ? `إعادة المحاولة التلقائية على الشبكة (${round + 1}/${maxClientRounds})...`
              : `Auto-retrying connection (${round + 1}/${maxClientRounds})...`
          );
          await new Promise((r) => setTimeout(r, 700));
        }
      }
    }

    if (runIdRef.current === currentRunId) {
      setErrorMsg(lastErrorMessage);
      setCurrentAnswer((prev) => (prev && prev.trim().length > 0 ? prev : null));
      setLoading(false);
      setRetryStatusText('');
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // fallback ignored safely
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end no-print">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: isAr ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isAr ? '-100%' : '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="relative z-10 w-full max-w-2xl bg-white h-full shadow-2xl border-s border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-blue-50 via-sky-50 to-amber-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-black text-slate-900">
                      {isAr ? 'مجلس العمالقة الذكي (صفر ثرثرة)' : 'Titans Zero-Fluff AI Coach'}
                    </h2>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-blue-200 text-[11px] font-black text-blue-800">
                      <Cpu className="w-3 h-3 text-blue-600" />
                      <span>{activeModelName}</span>
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-semibold flex items-center gap-1.5 mt-0.5">
                    <Target className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{moduleTitle}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI Coach"
                className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Highlighted Text Context */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-extrabold text-slate-800">
                    {isAr
                      ? 'الجزء المظلّل من المنهج (ظلّل أي فقرة في الصفحة أو عدّلها هنا):'
                      : 'Highlighted Study Passage (select text on page or paste here):'}
                  </label>
                  {selectedText && (
                    <button
                      type="button"
                      onClick={() => setSelectedText('')}
                      className="text-xs font-bold text-slate-500 hover:text-rose-600 cursor-pointer"
                    >
                      {isAr ? 'مسح التظليل' : 'Clear'}
                    </button>
                  )}
                </div>
                <textarea
                  rows={3}
                  value={selectedText}
                  onChange={(e) => setSelectedText(e.target.value)}
                  placeholder={
                    isAr
                      ? 'ظلّل أي جملة في الصفحة واضغط "اشرح هذا الجزء عملياً" أو اكتب أي موضوع هنا...'
                      : 'Highlight any text in the workspace or type a specific concept to dissect...'
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 px-4 py-3 text-sm text-slate-900 outline-none transition-all resize-y"
                />
              </div>

              {/* Practical Question Input */}
              <div className="space-y-2">
                <label className="text-sm font-extrabold text-slate-800">
                  {isAr ? 'سؤالك العملي المباشر:' : 'Your Focused Question:'}
                </label>
                <div className="flex flex-wrap sm:flex-nowrap gap-2">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !loading) {
                        void handleExplain();
                      }
                    }}
                    placeholder={
                      isAr
                        ? 'مثال: إزاي أطبق الفكرة دي على عميل مصري رافض السعر بمثال عملي؟'
                        : 'e.g., How would Hormozi & Belfort deploy this line on a cold call?'
                    }
                    className="flex-1 min-w-0 rounded-xl border border-slate-200 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 px-4 py-3 text-sm text-slate-900 outline-none"
                  />
                  {!loading ? (
                    <button
                      type="button"
                      onClick={() => void handleExplain()}
                      className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center gap-2 shrink-0 cursor-pointer shadow-xs transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isAr ? 'اشرح بعقلية العمالقة' : 'Explain'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void handleExplain()}
                      className="px-4 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shrink-0 cursor-pointer shadow-xs transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{isAr ? 'إعادة المحاولة فوراً' : 'Force Retry'}</span>
                    </button>
                  )}
                </div>

                {/* Quick Focus Prompts */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {quickPrompts.map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      onClick={() => {
                        setQuestion(qp);
                        void handleExplain(qp);
                      }}
                      className="text-xs font-bold px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-blue-900 border border-sky-200 transition-colors text-start cursor-pointer"
                    >
                      {qp}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Streaming / Auto-Retry Progress Banner */}
              {loading && (
                <div className="rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-blue-900">
                    <Loader2 className="w-4 h-4 text-blue-600 animate-spin shrink-0" />
                    <span>{retryStatusText}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      runIdRef.current++;
                      cancelOngoingRequest();
                      setLoading(false);
                      setRetryStatusText('');
                    }}
                    className="text-xs font-extrabold text-slate-600 hover:text-rose-700 shrink-0 cursor-pointer"
                  >
                    {isAr ? 'إيقاف' : 'Stop'}
                  </button>
                </div>
              )}

              {/* Retryable Error Alert (Zero Input Loss) */}
              {errorMsg && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-sm text-rose-900">
                    <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-extrabold">
                        {isAr ? 'تعذر إكمال الطلب — لم يضع نصك أو سؤالك' : 'Request Failed — Your input is safely preserved'}
                      </p>
                      <p className="text-xs text-rose-700 mt-0.5">{errorMsg}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleExplain()}
                    className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إعادة المحاولة الآن' : 'Retry Now'}</span>
                  </button>
                </div>
              )}

              {/* Latest Practical Answer — Color-Coded Structured Cards + Explicit Model Attribution */}
              {currentAnswer !== null && currentAnswer.length > 0 && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 text-white">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>
                          {isAr
                            ? `الموديل: ${lastMeta?.model || activeModelName}`
                            : `Model: ${lastMeta?.model || activeModelName}`}
                        </span>
                      </span>
                      {lastMeta && (
                        <>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 tabular-nums">
                            {isAr ? `محاولة ${lastMeta.attemptsUsed}/3` : `Attempt ${lastMeta.attemptsUsed}/3`}
                          </span>
                          {lastMeta.latencyMs !== undefined && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 tabular-nums">
                              <Clock className="w-3 h-3 text-slate-500" />
                              <span>{(lastMeta.latencyMs / 1000).toFixed(1)}s</span>
                            </span>
                          )}
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleExplain()}
                        className="text-xs font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1 cursor-pointer px-2 py-1 rounded-lg bg-amber-50 border border-amber-200"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{isAr ? 'توليد نسخة أخرى' : 'Regenerate'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleCopy('latest', currentAnswer)}
                        className="text-xs font-bold text-slate-700 hover:text-blue-700 flex items-center gap-1 cursor-pointer px-2 py-1 rounded-lg bg-white border border-slate-200"
                      >
                        {copiedId === 'latest' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === 'latest' ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <RichAnswerRenderer text={currentAnswer} isAr={isAr} />
                </div>
              )}

              {/* Saved Study Vault (Zero Data Loss) */}
              <div className="space-y-3 pt-2 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2">
                    <BookMarked className="w-4 h-4 text-amber-600" />
                    <span>
                      {isAr
                        ? `خزنة الملاحظات المحفوظة تلقائياً (${savedNotes.length})`
                        : `Auto-Saved Self-Learn Vault (${savedNotes.length})`}
                    </span>
                  </h3>
                  {savedNotes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSavedNotes([])}
                      className="text-xs font-bold text-slate-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تفريغ' : 'Clear'}</span>
                    </button>
                  )}
                </div>

                {savedNotes.length === 0 ? (
                  <p className="text-sm text-slate-500 bg-slate-50 rounded-xl p-4 border border-slate-200/80">
                    {isAr
                      ? 'كل شرح تحصل عليه يُحفظ تلقائياً هنا على جهازك (Zero Data Loss) مع اسم الموديل الذي رد عليك.'
                      : 'Every breakdown auto-saves locally (Zero Data Loss) along with exact model attribution.'}
                  </p>
                ) : (
                  <div className="space-y-4">
                    {savedNotes.map((note) => (
                      <div key={note.id} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-2xs">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-blue-700">{note.moduleTitle}</span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-50 border border-sky-200 text-blue-900 font-bold">
                              <Cpu className="w-3 h-3 text-blue-600" />
                              <span>{note.model || 'gemini-4-hydrogen'}</span>
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="tabular-nums">{note.timestamp}</span>
                            <button
                              type="button"
                              onClick={() => void handleCopy(note.id, note.explanation)}
                              className="text-slate-600 hover:text-blue-600 cursor-pointer"
                            >
                              {copiedId === note.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                        <p className="text-sm font-extrabold text-slate-900">{note.question}</p>
                        {note.selectedText && (
                          <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5 border border-slate-200/70 line-clamp-2">
                            “{note.selectedText}”
                          </p>
                        )}
                        <RichAnswerRenderer text={note.explanation} isAr={isAr} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
