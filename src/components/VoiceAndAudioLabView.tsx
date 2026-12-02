import React, { useEffect, useRef, useState } from 'react';
import { Language } from '../types';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  Mic,
  Square,
  PhoneCall,
  PhoneOff,
  RotateCcw,
  Upload,
  FileAudio,
  Copy,
  Check,
  AlertTriangle,
  Send,
  Sparkles,
  Volume2,
  Trash2,
} from 'lucide-react';

interface VoiceAndAudioLabViewProps {
  lang: Language;
  currentModuleTitle: string;
  onAwardPoints: (
    delta: number,
    actionKey: string,
    reasonEn: string,
    reasonAr: string,
    allowRepeat?: boolean
  ) => void;
}

interface LiveLogEntry {
  id: string;
  speaker: 'you' | 'mentor';
  text: string;
  time: string;
}

interface SavedTranscriptItem {
  id: string;
  createdAt: string;
  mode: 'verbatim' | 'sales_critique';
  sourceName: string;
  transcript: string;
  critique: string;
  model?: string;
  critiqueModel?: string | null;
}

const LIVE_HISTORY_KEY = 'sc_live_voice_history_v1';
const TRANSCRIPT_VAULT_KEY = 'sc_audio_transcripts_v1';

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToInt16Array(base64: string): Int16Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Int16Array(bytes.buffer);
}

export const VoiceAndAudioLabView: React.FC<VoiceAndAudioLabViewProps> = ({
  lang,
  currentModuleTitle,
  onAwardPoints,
}) => {
  const isAr = lang === 'ar';

  /* -------------------------------------------------------------------------
     PANEL A: REAL-TIME VOICE MENTOR STATE (gemini-3.8-live)
     ------------------------------------------------------------------------- */
  const [focusTopic, setFocusTopic] = useState(
    isAr
      ? `تمارين عملية على ${currentModuleTitle} + اعتراض السعر والـ 3 Tens`
      : `Practical rehearsal on ${currentModuleTitle} + Price Objection & 3 Tens`
  );
  const [liveStatus, setLiveStatus] = useState<'idle' | 'connecting' | 'live' | 'error'>('idle');
  const [liveError, setLiveError] = useState<string | null>(null);
  const [liveModelName, setLiveModelName] = useState<string>('gemini-3.8-live');
  const [quickPrompt, setQuickPrompt] = useState('');
  const [liveLogs, setLiveLogs] = useState<LiveLogEntry[]>(() => {
    try {
      const raw = localStorage.getItem(LIVE_HISTORY_KEY);
      if (raw) return JSON.parse(raw) as LiveLogEntry[];
    } catch {
      // ignore
    }
    return [];
  });

  // Strict useRef guards to prevent stale closures inside audio/WS callbacks
  const wsRef = useRef<WebSocket | null>(null);
  const captureCtxRef = useRef<AudioContext | null>(null);
  const playbackCtxRef = useRef<AudioContext | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    try {
      localStorage.setItem(LIVE_HISTORY_KEY, JSON.stringify(liveLogs.slice(-50)));
    } catch {
      // ignore
    }
  }, [liveLogs]);

  const clearPlaybackQueue = () => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // ignore
      }
    });
    activeSourcesRef.current.clear();
    if (playbackCtxRef.current) {
      nextStartTimeRef.current = playbackCtxRef.current.currentTime;
    }
  };

  const stopLiveCall = (keepError = false) => {
    clearPlaybackQueue();
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (captureCtxRef.current) {
      void captureCtxRef.current.close();
      captureCtxRef.current = null;
    }
    if (playbackCtxRef.current) {
      void playbackCtxRef.current.close();
      playbackCtxRef.current = null;
    }
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // ignore
      }
      wsRef.current = null;
    }
    if (!keepError) {
      setLiveStatus('idle');
    }
  };

  useEffect(() => {
    return () => {
      stopLiveCall();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const appendLiveLog = (speaker: 'you' | 'mentor', text: string) => {
    const cleaned = text.trim();
    if (!cleaned) return;
    setLiveLogs((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.speaker === speaker && Date.now() - Number(last.id.split('-')[0]) < 8000) {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...last,
          text: `${last.text} ${cleaned}`.trim(),
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          speaker,
          text: cleaned,
          time: new Date().toLocaleTimeString(isAr ? 'ar-EG' : 'en-US', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      ];
    });
  };

  const playPcm24kChunk = (base64Data: string) => {
    const ctx = playbackCtxRef.current;
    if (!ctx) return;

    const int16 = base64ToInt16Array(base64Data);
    if (int16.length === 0) return;

    const audioBuffer = ctx.createBuffer(1, int16.length, 24000);
    const channelData = audioBuffer.getChannelData(0);
    for (let i = 0; i < int16.length; i++) {
      channelData[i] = int16[i] / 32768;
    }

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);

    const now = ctx.currentTime;
    const startAt = Math.max(now, nextStartTimeRef.current);
    nextStartTimeRef.current = startAt + audioBuffer.duration;
    activeSourcesRef.current.add(source);
    source.onended = () => {
      activeSourcesRef.current.delete(source);
    };
    source.start(startAt);
  };

  const startLiveCall = async () => {
    stopLiveCall();
    setLiveError(null);
    setLiveStatus('connecting');

    try {
      const micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      micStreamRef.current = micStream;

      const captureCtx = new AudioContext({ sampleRate: 16000 });
      const playbackCtx = new AudioContext({ sampleRate: 24000 });
      await captureCtx.resume();
      await playbackCtx.resume();
      captureCtxRef.current = captureCtx;
      playbackCtxRef.current = playbackCtx;
      nextStartTimeRef.current = playbackCtx.currentTime;

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/api/live?lang=${lang}&topic=${encodeURIComponent(
        focusTopic
      )}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        const source = captureCtx.createMediaStreamSource(micStream);
        const processor = captureCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        processor.onaudioprocess = (event) => {
          const activeWs = wsRef.current;
          if (!activeWs || activeWs.readyState !== WebSocket.OPEN) return;
          const input = event.inputBuffer.getChannelData(0);
          const int16 = new Int16Array(input.length);
          for (let i = 0; i < input.length; i++) {
            const clamped = Math.max(-1, Math.min(1, input[i]));
            int16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
          }
          activeWs.send(
            JSON.stringify({
              type: 'audio',
              data: arrayBufferToBase64(int16.buffer),
            })
          );
        };

        source.connect(processor);
        processor.connect(captureCtx.destination);
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            type: string;
            data?: string;
            text?: string;
            message?: string;
            model?: string;
          };

          if (msg.type === 'ready') {
            if (msg.model) setLiveModelName(msg.model);
            setLiveStatus('live');
            onAwardPoints(
              20,
              `live-voice-${new Date().toISOString().slice(0, 10)}`,
              'Live Voice Roleplay Session',
              'جلسة تدريب صوتي مباشر مع المدرب الذكي'
            );
          } else if (msg.type === 'audio' && msg.data) {
            playPcm24kChunk(msg.data);
          } else if (msg.type === 'inputTranscript' && msg.text) {
            appendLiveLog('you', msg.text);
          } else if (msg.type === 'outputTranscript' && msg.text) {
            appendLiveLog('mentor', msg.text);
          } else if (msg.type === 'interrupted') {
            clearPlaybackQueue();
          } else if (msg.type === 'error') {
            setLiveError(msg.message || 'Voice connection error');
            setLiveStatus('error');
            stopLiveCall(true);
          } else if (msg.type === 'closed') {
            setLiveError(
              isAr
                ? 'انقطع الاتصال الصوتي — سجلّك محفوظ بالكامل ويمكنك إعادة الاتصال فوراً.'
                : 'Voice stream closed — your history is preserved and ready to reconnect.'
            );
            setLiveStatus('error');
            stopLiveCall(true);
          }
        } catch {
          // ignore malformed packet safely
        }
      };

      ws.onerror = () => {
        setLiveError(
          isAr
            ? 'تعذر الاتصال بالخادم الصوتي المباشر. اضغط إعادة المحاولة.'
            : 'Unable to reach Live Voice server. Click Reconnect to retry.'
        );
        setLiveStatus('error');
        stopLiveCall(true);
      };
    } catch (err) {
      setLiveError(err instanceof Error ? err.message : String(err));
      setLiveStatus('error');
      stopLiveCall(true);
    }
  };

  const sendFocusedTextToLive = () => {
    const trimmed = quickPrompt.trim();
    if (!trimmed || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    wsRef.current.send(JSON.stringify({ type: 'context', text: trimmed }));
    appendLiveLog('you', trimmed);
    setQuickPrompt('');
  };

  /* -------------------------------------------------------------------------
     PANEL B: AUDIO TRANSCRIPTION & SALES CRITIQUE (Zero Voice Loss)
     ------------------------------------------------------------------------- */
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [pendingAudioBase64, setPendingAudioBase64] = useState<string | null>(null);
  const [pendingMimeType, setPendingMimeType] = useState<string>('audio/webm');
  const [pendingSourceName, setPendingSourceName] = useState<string>('');
  const [pendingAudioPreviewUrl, setPendingAudioPreviewUrl] = useState<string | null>(null);
  const [transcribeMode, setTranscribeMode] = useState<'verbatim' | 'sales_critique'>('sales_critique');
  const [transcribing, setTranscribing] = useState(false);
  const [transcribeAttemptText, setTranscribeAttemptText] = useState<string>('');
  const [transcribeError, setTranscribeError] = useState<string | null>(null);
  const [copiedTranscriptId, setCopiedTranscriptId] = useState<string | null>(null);

  const [transcriptVault, setTranscriptVault] = useState<SavedTranscriptItem[]>(() => {
    try {
      const raw = localStorage.getItem(TRANSCRIPT_VAULT_KEY);
      if (raw) return JSON.parse(raw) as SavedTranscriptItem[];
    } catch {
      // ignore
    }
    return [];
  });

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<BlobPart[]>([]);
  const timerIntervalRef = useRef<number | null>(null);
  const transcribeAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(TRANSCRIPT_VAULT_KEY, JSON.stringify(transcriptVault.slice(0, 30)));
    } catch {
      // ignore
    }
  }, [transcriptVault]);

  useEffect(() => {
    return () => {
      transcribeAbortRef.current?.abort();
      if (timerIntervalRef.current) window.clearInterval(timerIntervalRef.current);
      if (pendingAudioPreviewUrl) URL.revokeObjectURL(pendingAudioPreviewUrl);
    };
  }, [pendingAudioPreviewUrl]);

  const startVoiceRecording = async () => {
    setTranscribeError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredMime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : 'audio/webm';
      const recorder = new MediaRecorder(stream, { mimeType: preferredMime });
      recordedChunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) recordedChunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (timerIntervalRef.current) window.clearInterval(timerIntervalRef.current);
        const blob = new Blob(recordedChunksRef.current, { type: preferredMime.split(';')[0] });
        const arrayBuf = await blob.arrayBuffer();
        const b64 = arrayBufferToBase64(arrayBuf);
        const preview = URL.createObjectURL(blob);

        if (pendingAudioPreviewUrl) URL.revokeObjectURL(pendingAudioPreviewUrl);
        setPendingAudioBase64(b64);
        setPendingMimeType(blob.type || 'audio/webm');
        setPendingSourceName(
          isAr ? `تسجيل صوتي (${recordSeconds}ث)` : `Mic Recording (${recordSeconds}s)`
        );
        setPendingAudioPreviewUrl(preview);
        setIsRecording(false);
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setIsRecording(true);
      setRecordSeconds(0);
      timerIntervalRef.current = window.setInterval(() => {
        setRecordSeconds((s) => s + 1);
      }, 1000);
    } catch (err) {
      setTranscribeError(err instanceof Error ? err.message : String(err));
    }
  };

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const handleAudioFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setTranscribeError(null);
    const buffer = await file.arrayBuffer();
    const b64 = arrayBufferToBase64(buffer);
    const preview = URL.createObjectURL(file);
    if (pendingAudioPreviewUrl) URL.revokeObjectURL(pendingAudioPreviewUrl);
    setPendingAudioBase64(b64);
    setPendingMimeType(file.type || 'audio/mp3');
    setPendingSourceName(file.name);
    setPendingAudioPreviewUrl(preview);
  };

  const runTranscription = async () => {
    if (!pendingAudioBase64) return;
    transcribeAbortRef.current?.abort();
    setTranscribing(true);
    setTranscribeError(null);

    try {
      let lastErr = 'Transcription failed';
      for (let attempt = 1; attempt <= 2; attempt++) {
        setTranscribeAttemptText(
          isAr ? `المحاولة ${attempt} من 2...` : `Attempt ${attempt} of 2...`
        );
        const controller = new AbortController();
        transcribeAbortRef.current = controller;
        const timeoutId = window.setTimeout(() => controller.abort(new Error('Request timed out (28s)')), 28000);

        try {
          const res = await fetch('/api/ai/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audioBase64: pendingAudioBase64,
              mimeType: pendingMimeType,
              mode: transcribeMode,
              lang,
            }),
            signal: controller.signal,
          });
          window.clearTimeout(timeoutId);

          const data = (await res.json()) as {
            transcript?: string;
            critique?: string;
            model?: string;
            critiqueModel?: string | null;
            error?: string;
            retryable?: boolean;
          };
          if (res.ok && data.transcript !== undefined) {
            const item: SavedTranscriptItem = {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              createdAt: new Date().toLocaleTimeString(isAr ? 'ar-EG' : 'en-US', {
                hour: '2-digit',
                minute: '2-digit',
              }),
              mode: transcribeMode,
              sourceName: pendingSourceName || 'Audio Clip',
              transcript: data.transcript || (isAr ? '(لم يتم رصد كلام واضح)' : '(No speech detected)'),
              critique: data.critique || '',
              model: data.model || 'gemini-3.5-transcribe',
              critiqueModel: data.critiqueModel || null,
            };
            setTranscriptVault((prev) => [item, ...prev.slice(0, 29)]);
            onAwardPoints(
              25,
              `transcribe-${item.id}`,
              'Audio Transcribed & Audited',
              'تفريغ صوتي ونقد تطبيقي كامل',
              true
            );
            setTranscribing(false);
            setTranscribeAttemptText('');
            return;
          }
          lastErr = data.error || `Server error (${res.status})`;
          if (!data.retryable || attempt === 2) break;
        } catch (innerErr) {
          window.clearTimeout(timeoutId);
          lastErr = innerErr instanceof Error ? innerErr.message : String(innerErr);
          if (attempt === 2) break;
        }
        await new Promise((r) => setTimeout(r, 750));
      }
      throw new Error(lastErr);
    } catch (err) {
      setTranscribeError(err instanceof Error ? err.message : String(err));
    } finally {
      setTranscribing(false);
      setTranscribeAttemptText('');
    }
  };

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTranscriptId(id);
      window.setTimeout(() => setCopiedTranscriptId(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-8">
      {/* Studio Header Banner */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-black tracking-wide uppercase text-blue-700">
              {isAr
                ? 'استوديو الصوت المباشر والتفريغ (حفظ تلقائي · Zero Voice Loss)'
                : 'LIVE VOICE MENTOR & ZERO-LOSS AUDIO TRANSCRIPTION LAB'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              {isAr
                ? 'مختبر التدريب الصوتي المباشر وتفريغ المكالمات 100%'
                : 'Real-Time Voice Roleplay & Exact Audio Transcription'}
            </h1>
            <p className="text-base text-slate-600 max-w-3xl">
              {isAr
                ? 'تدرّب صوتياً لحظة بلحظة مع المدرب الذكي، أو سجّل / ارفع مكالماتك لتفريغها كلمة بكلمة مع حفظ تلقائي وإعادة محاولة فورية إذا انقطع الإنترنت.'
                : 'Rehearse live objections over low-latency audio or transcribe/critique recorded pitches with persistent local preservation and one-click retry.'}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* PANEL A: REAL-TIME VOICE MENTOR */}
        <section className="rounded-3xl bg-white border border-slate-200 p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Volume2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  {isAr ? 'مكالمة التدريب الصوتي المباشر' : 'Live Voice Mentor Call'}
                </h2>
                <p className="text-xs font-semibold text-slate-500">
                  {isAr
                    ? `النموذج: ${liveModelName} · ممنوع الثرثرة`
                    : `Model: ${liveModelName} · Zero Chatter`}
                </p>
              </div>
            </div>

            <span
              className={`px-3 py-1 rounded-lg text-xs font-black tabular-nums ${
                liveStatus === 'live'
                  ? 'bg-emerald-100 text-emerald-800'
                  : liveStatus === 'connecting'
                  ? 'bg-amber-100 text-amber-800'
                  : liveStatus === 'error'
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {liveStatus === 'live'
                ? isAr
                  ? 'متصل الآن'
                  : 'LIVE'
                : liveStatus === 'connecting'
                ? isAr
                  ? 'جارٍ الربط...'
                  : 'CONNECTING'
                : liveStatus === 'error'
                ? isAr
                  ? 'انقطع الاتصال'
                  : 'RETRY READY'
                : isAr
                ? 'جاهز للاتصال'
                : 'READY'}
            </span>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-extrabold text-slate-700">
              {isAr ? 'هدف المكالمة (لمنع التشتت):' : 'Strict Call Focus (Anti-Distraction Anchor):'}
            </label>
            <input
              type="text"
              disabled={liveStatus === 'live' || liveStatus === 'connecting'}
              value={focusTopic}
              onChange={(e) => setFocusTopic(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 px-3.5 py-2.5 text-sm text-slate-900 outline-none disabled:opacity-70"
            />
          </div>

          {/* Call Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {liveStatus === 'live' || liveStatus === 'connecting' ? (
              <button
                type="button"
                onClick={() => stopLiveCall()}
                className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <PhoneOff className="w-4 h-4" />
                <span>{isAr ? 'إنهاء المكالمة' : 'End Voice Call'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void startLiveCall()}
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <PhoneCall className="w-4 h-4" />
                <span>
                  {liveStatus === 'error'
                    ? isAr
                      ? 'إعادة الاتصال فوراً'
                      : 'Reconnect Live Voice'
                    : isAr
                    ? 'ابدأ المكالمة الصوتية المباشرة'
                    : 'Start Live Voice Session'}
                </span>
              </button>
            )}
          </div>

          {liveError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-start gap-2 text-xs text-rose-900 font-semibold">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{liveError}</span>
              </div>
              <button
                type="button"
                onClick={() => void startLiveCall()}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'إعادة' : 'Retry'}</span>
              </button>
            </div>
          )}

          {/* Optional mid-call focused text steer */}
          {liveStatus === 'live' && (
            <div className="flex gap-2">
              <input
                type="text"
                value={quickPrompt}
                onChange={(e) => setQuickPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') sendFocusedTextToLive();
                }}
                placeholder={
                  isAr
                    ? 'وجّه المدرب نصياً أثناء المكالمة (مثال: مثّل دور صاحب عيادة رافض السعر)...'
                    : 'Steer the voice mentor mid-call...'
                }
                className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={sendFocusedTextToLive}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isAr ? 'توجيه' : 'Steer'}</span>
              </button>
            </div>
          )}

          {/* Live Transcript Log (Preserved in localStorage) */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-700">
                {isAr
                  ? `سجل الحوار الصوتي المحفوظ (${liveLogs.length})`
                  : `Saved Voice Transcript (${liveLogs.length})`}
              </span>
              {liveLogs.length > 0 && (
                <button
                  type="button"
                  onClick={() => setLiveLogs([])}
                  className="text-xs font-bold text-slate-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'مسح' : 'Clear'}</span>
                </button>
              )}
            </div>

            <div className="max-h-72 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
              {liveLogs.length === 0 ? (
                <p className="text-sm text-slate-500">
                  {isAr
                    ? 'اضغط "ابدأ المكالمة الصوتية" وتحدث بحرية — سيتم تدوين الحوار هنا تلقائياً لحفظ كل كلمة.'
                    : 'Start the voice call and speak naturally — every exchange saves here automatically.'}
                </p>
              ) : (
                liveLogs.map((entry) => (
                  <div
                    key={entry.id}
                    className={`rounded-xl p-3 text-sm ${
                      entry.speaker === 'you'
                        ? 'bg-blue-50 border border-blue-200/80 text-slate-900'
                        : 'bg-white border border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className={entry.speaker === 'you' ? 'text-blue-700' : 'text-emerald-700'}>
                        {entry.speaker === 'you' ? (isAr ? 'أنت' : 'You') : isAr ? 'المدرب السيادي' : 'AI Mentor'}
                      </span>
                      <span className="text-slate-400 tabular-nums">{entry.time}</span>
                    </div>
                    <p className="leading-relaxed">{entry.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* PANEL B: ZERO-LOSS AUDIO TRANSCRIPTION & CRITIQUE */}
        <section className="rounded-3xl bg-white border border-slate-200 p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                <FileAudio className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  {isAr ? 'تفريغ الصوت ونقد المبيعات (Zero Voice Loss)' : 'Verbatim Transcriber & Closer Audit'}
                </h2>
                <p className="text-xs font-semibold text-slate-500">
                  {isAr
                    ? 'سجّل صوتك أو ارفع ملفاً · الصوت محفوظ محلياً ضد أي انقطاع'
                    : 'Record mic or upload audio · Blob stays safely cached for instant retry'}
                </p>
              </div>
            </div>
          </div>

          {/* Mode Toggle */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTranscribeMode('sales_critique')}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                transcribeMode === 'sales_critique'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {isAr ? 'تفريغ + نقد هورموزي وبلفورت' : 'Transcript + Sales Critique'}
            </button>
            <button
              type="button"
              onClick={() => setTranscribeMode('verbatim')}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                transcribeMode === 'verbatim'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {isAr ? 'تفريغ حرفي فقط 100%' : '100% Verbatim Transcript Only'}
            </button>
          </div>

          {/* Record / Upload Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {!isRecording ? (
              <button
                type="button"
                onClick={() => void startVoiceRecording()}
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <Mic className="w-4 h-4" />
                <span>{isAr ? 'تسجيل صوت جديد' : 'Record Voice Pitch'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={stopVoiceRecording}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer shadow-xs tabular-nums"
              >
                <Square className="w-4 h-4" />
                <span>
                  {isAr ? `إيقاف وحفظ (${recordSeconds}ث)` : `Stop & Preserve (${recordSeconds}s)`}
                </span>
              </button>
            )}

            <label className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm flex items-center gap-2 cursor-pointer border border-slate-200">
              <Upload className="w-4 h-4" />
              <span>{isAr ? 'رفع ملف صوتي' : 'Upload Audio File'}</span>
              <input type="file" accept="audio/*" onChange={handleAudioFileUpload} className="hidden" />
            </label>
          </div>

          {/* Preserved Audio Buffer Player + Send Button */}
          {pendingAudioBase64 && (
            <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-blue-900">
                <span>
                  {isAr ? `ملف محفوظ وجاهز للتفريغ: ${pendingSourceName}` : `Preserved Audio Buffer: ${pendingSourceName}`}
                </span>
              </div>
              {pendingAudioPreviewUrl && (
                <audio controls src={pendingAudioPreviewUrl} className="w-full h-10" />
              )}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={transcribing}
                  onClick={() => void runTranscription()}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {transcribing
                      ? `${isAr ? 'جارٍ التفريغ...' : 'Transcribing...'} ${transcribeAttemptText}`
                      : isAr
                      ? 'تفريغ وتحليل التسجيل الآن'
                      : 'Transcribe & Analyze Preserved Audio'}
                  </span>
                </button>
                {transcribing && (
                  <button
                    type="button"
                    onClick={() => void runTranscription()}
                    className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إعادة فورية' : 'Retry Now'}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Error + Retry (Zero Voice Loss) */}
          {transcribeError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2 text-xs text-rose-900 font-semibold">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold">
                    {isAr
                      ? 'صوتك محفوظ بالكامل ولم يُحذف — أعد المحاولة فوراً'
                      : 'Your audio blob is 100% safe — click Retry'}
                  </p>
                  <p className="text-rose-700">{transcribeError}</p>
                </div>
              </div>
              <button
                type="button"
                disabled={transcribing || !pendingAudioBase64}
                onClick={() => void runTranscription()}
                className="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'إعادة التفريغ' : 'Retry'}</span>
              </button>
            </div>
          )}

          {/* Transcript Vault */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-700">
                {isAr
                  ? `التفريغات الصوتية المحفوظة (${transcriptVault.length})`
                  : `Saved Audio Transcripts (${transcriptVault.length})`}
              </span>
              {transcriptVault.length > 0 && (
                <button
                  type="button"
                  onClick={() => setTranscriptVault([])}
                  className="text-xs font-bold text-slate-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'مسح' : 'Clear'}</span>
                </button>
              )}
            </div>

            {transcriptVault.length === 0 ? (
              <p className="text-sm text-slate-500 bg-slate-50 rounded-xl p-4 border border-slate-200/80">
                {isAr
                  ? 'لا توجد تفريغات بعد. سجّل إجابتك في محاكاة الإنترفيو أو ارفع تسجيلاً ليتم تفريغه ونقده فوراً.'
                  : 'No transcripts yet. Record a pitch or interview answer above for instant verbatim transcription & audit.'}
              </p>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {transcriptVault.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-extrabold text-slate-800">{item.sourceName}</span>
                        <span className="px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800 font-bold">
                          {item.model || 'gemini-3.5-transcribe'}
                        </span>
                        {item.critiqueModel && (
                          <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
                            {isAr ? `النقد: ${item.critiqueModel}` : `Audit: ${item.critiqueModel}`}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="tabular-nums">{item.createdAt}</span>
                        <button
                          type="button"
                          onClick={() =>
                            void copyText(
                              item.id,
                              item.critique ? `${item.transcript}\n\n${item.critique}` : item.transcript
                            )
                          }
                          className="text-slate-600 hover:text-blue-600 flex items-center gap-1 font-bold cursor-pointer"
                        >
                          {copiedTranscriptId === item.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copiedTranscriptId === item.id ? (isAr ? 'نُسخ' : 'Copied') : isAr ? 'نسخ' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-900 bg-white rounded-xl p-3 border border-slate-200/80">
                      {item.transcript}
                    </p>
                    {item.critique && (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-950 whitespace-pre-line leading-relaxed">
                        {item.critique}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      <LessonMentalDrillStudio unitKey="view-live-voice" lang={lang} />
    </div>
  );
};
