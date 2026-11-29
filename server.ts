import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, type WebSocket } from 'ws';
import { GoogleGenAI, Modality, ThinkingLevel, type LiveServerMessage } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const EXPLAIN_MODEL = 'gemini-4-hydrogen';
const TRANSCRIBE_MODEL = 'gemini-3.5-transcribe';
const CRITIQUE_MODEL = 'gemini-4-hydrogen';

const ALLOWED_AUDIO_MIMES = new Set([
  'audio/webm',
  'audio/wav',
  'audio/x-wav',
  'audio/mp3',
  'audio/mpeg',
  'audio/mp4',
  'audio/m4a',
  'audio/x-m4a',
  'audio/ogg',
  'audio/aac',
]);

function createGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getStatusCode(err: unknown): number {
  if (typeof err === 'object' && err !== null) {
    const maybe = err as { status?: number; code?: number };
    if (typeof maybe.status === 'number') return maybe.status;
    if (typeof maybe.code === 'number') return maybe.code;
  }
  return 500;
}

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          const err = new Error(`${label} timed out after ${Math.round(timeoutMs / 1000)}s`);
          (err as Error & { status?: number }).status = 504;
          reject(err);
        }, timeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function withRetry<T>(
  fn: (attempt: number) => Promise<T>,
  options?: {
    maxRetries?: number;
    timeoutMs?: number;
    label?: string;
    onRetry?: (info: { attempt: number; maxRetries: number; waitMs: number; reason: string }) => void;
  }
): Promise<{ result: T; attemptsUsed: number }> {
  const maxRetries = options?.maxRetries ?? 3;
  const timeoutMs = options?.timeoutMs ?? 18000;
  const label = options?.label ?? 'Gemini request';
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const result = await withTimeout(fn(attempt), timeoutMs, label);
      return { result, attemptsUsed: attempt };
    } catch (err) {
      lastError = err;
      const status = getStatusCode(err);
      const msg = getErrorMessage(err).toLowerCase();
      const isRetryable =
        status === 429 ||
        status === 503 ||
        status === 502 ||
        status === 504 ||
        status === 408 ||
        msg.includes('timed out') ||
        msg.includes('empty response') ||
        msg.includes('econnreset') ||
        msg.includes('etimedout') ||
        msg.includes('temporarily') ||
        msg.includes('unavailable');

      if (!isRetryable || attempt === maxRetries) {
        throw err;
      }
      const waitMs = 600 * Math.pow(2, attempt - 1);
      options?.onRetry?.({
        attempt,
        maxRetries,
        waitMs,
        reason: getErrorMessage(err),
      });
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
  }
  throw lastError;
}

function buildMastersExplainSystemInstruction(isAr: boolean): string {
  if (isAr) {
    return `أنت مجلس العمالقة الأعلى في المبيعات والتسويق وبناء الثروة: أليكس هورموزي ($100M Offers & Triple A)، جوردان بلفورت (الخط المستقيم والـ 3 Tens والنبرات الـ 10)، كريس فوس (التعاطف التكتيكي والـ Labeling)، جرانت كاردون (عقليّة الـ 10x)، ومعاذ رشدي (اقتصاديات السبورة والـ 403M).

القواعد الصارمة:
1. ممنوع الكلام الإنشائي أو الثرثرة — كل جملة تبيع أو تُقنع أو تُغلق.
2. قدّم أمثلة واقعية ملموسة (من السوق المصري مثل العيادات، المصانع، أنظمة الـ ERP، وشركات الـ B2B + مثال عالمي رفيع المستوى بالأرقام).
3. التزم حرفياً بهذه العناوين الخمسة بنفس الترتيب والعلامات (حتى تُعرض في الواجهة كبطاقات ملوّنة منظمة):

[SECTION:CORE]
**العنوان:** قانون العمالقة الأساسي (الزتونة)
(اشرح الفكرة بعقلية هورموزي وبلفورت في 2-3 أسطر حادة وواضحة جداً)

[SECTION:EXAMPLE]
**العنوان:** أمثلة واقعية مبهرة (مصر + عالمي بالأرقام)
(اكتب مثالين قويين بالأرقام الحقيقية: مثال مصري ملموس + مثال عالمي يوضح الفارق المالي والتأثير النفسي)

[SECTION:SCRIPT]
**العنوان:** السكريبت الجاهز + نبرة الصوت (تطبيق فوري)
(اكتب جملة أو حواراً جاهزاً يُقال حرفياً في المكالمة أو الإنترفيو، وحدد معه نبرة بلفورت أو أسلوب كريس فوس المطلوب)

[SECTION:TRAP]
**العنوان:** فخ الهواة الذي يدمر الصفقة
(ما الخطأ الشائع الذي يقع فيه البائع العادي وكيف يقلبه هورموزي أو كاردون لصالحه فوراً)

[SECTION:CHECK]
**العنوان:** اختبار الإتقان السريع
(سؤال تطبيقي واحد حاد تختبر به نفسك الآن قبل الدخول للمكالمة)`;
  }

  return `You are the combined executive war-room of Sales & Offer Titans: Alex Hormozi ($100M Value Equation & Triple A), Jordan Belfort (Straight Line, 3 Tens, 10 Tonalities), Chris Voss (Tactical Empathy & Labeling), Grant Cardone (10x Pipeline Conviction), and Moaaz Roushdy (403M Whiteboard Unit Economics).

Strict Rules:
1. Zero academic fluff or filler. Every line must build leverage, certainty, or cash conversion.
2. Give vivid, concrete examples with real numbers (both a sharp Egyptian/MENA business case and a global B2B example).
3. Always format using these exact 5 markers so the UI renders rich color-coded tactical cards:

[SECTION:CORE]
**Title:** Titans' Core Law (Zero Fluff)
(2-3 crisp lines fusing Hormozi + Belfort logic)

[SECTION:EXAMPLE]
**Title:** Vivid Real-World Examples (Local + Global with Numbers)
(Two unforgettable concrete scenarios with exact numbers and psychological shift)

[SECTION:SCRIPT]
**Title:** Word-for-Word Closer Script & Tonality
(Exact deployable words + Belfort tonality / Voss tactical empathy cue)

[SECTION:TRAP]
**Title:** Amateur Trap to Avoid
(What weak reps say vs. how Titans flip the frame)

[SECTION:CHECK]
**Title:** Instant Mastery Self-Check
(1 practical drill question to test readiness right now)`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, hasKey: Boolean(createGeminiClient()) });
  });

  /* -------------------------------------------------------------------------
     1. PRACTICAL SELF-LEARN CONTEXT EXPLAINER (gemini-4-hydrogen · SSE + JSON)
     ------------------------------------------------------------------------- */
  app.post('/api/ai/explain', async (req: Request, res: Response) => {
    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured yet. Open Settings > Secrets in AI Studio to configure your key.',
        retryable: false,
        model: EXPLAIN_MODEL,
      });
      return;
    }

    const body = req.body as {
      moduleTitle?: string;
      sectionHint?: string;
      selectedText?: string;
      userQuestion?: string;
      lang?: string;
      stream?: boolean;
    };

    const selectedText = (body.selectedText || '').trim().slice(0, 4000);
    const userQuestion = (body.userQuestion || '').trim().slice(0, 1500);
    const moduleTitle = (body.moduleTitle || 'Sales Mastery').trim().slice(0, 200);
    const sectionHint = (body.sectionHint || '').trim().slice(0, 300);
    const isAr = body.lang !== 'en';
    const wantStream = body.stream === true || req.headers.accept?.includes('text/event-stream');

    if (!selectedText && !userQuestion) {
      res.status(400).json({
        error: isAr
          ? 'اختر جزءاً من النص أو اكتب سؤالك أولاً ليتمكن المساعد من شرحه بدقة.'
          : 'Highlight a passage or enter a specific question first.',
        retryable: false,
        model: EXPLAIN_MODEL,
      });
      return;
    }

    const systemInstruction = buildMastersExplainSystemInstruction(isAr);
    const prompt = [
      `Active Study Module: ${moduleTitle}`,
      sectionHint ? `Section Context: ${sectionHint}` : '',
      selectedText ? `Highlighted Passage:\n"""\n${selectedText}\n"""` : '',
      userQuestion
        ? `Learner Practical Question: ${userQuestion}`
        : 'Break down this highlighted concept with Hormozi + Belfort + Voss + Cardone + Moaaz mastery and concrete examples.',
    ]
      .filter(Boolean)
      .join('\n\n');

    const startedAt = Date.now();
    const modelSequence = [EXPLAIN_MODEL, 'gemini-3.1-flash-lite', 'gemini-3.1-flash-lite'];

    if (wantStream) {
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders?.();

      const sendEvent = (event: string, data: unknown) => {
        if (!res.writableEnded) {
          res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
        }
      };

      let clientDisconnected = false;
      res.on('close', () => {
        if (!res.writableEnded) {
          clientDisconnected = true;
        }
      });

      let usedModel = EXPLAIN_MODEL;

      try {
        const { result: fullText, attemptsUsed } = await withRetry(
          async (attempt) => {
            if (clientDisconnected) throw new Error('Client closed connection');
            const modelForAttempt = modelSequence[Math.min(attempt - 1, modelSequence.length - 1)];
            usedModel = modelForAttempt;

            sendEvent('status', {
              attempt,
              maxAttempts: 3,
              model: modelForAttempt,
              phase: attempt === 1 ? 'connecting' : 'retrying',
            });

            const stream = await ai.models.generateContentStream({
              model: modelForAttempt,
              contents: prompt,
              config: {
                systemInstruction,
                ...(modelForAttempt === EXPLAIN_MODEL
                  ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                  : {}),
              },
            });

            let accumulated = '';
            for await (const chunk of stream) {
              if (clientDisconnected) break;
              const delta = chunk.text || '';
              if (delta) {
                accumulated += delta;
                sendEvent('chunk', { delta });
              }
            }

            if (!accumulated.trim() && !clientDisconnected) {
              const emptyErr = new Error('Model returned empty response');
              (emptyErr as Error & { status?: number }).status = 503;
              throw emptyErr;
            }
            return accumulated;
          },
          {
            maxRetries: 3,
            timeoutMs: 12000,
            label: 'Explain model',
            onRetry: (info) =>
              sendEvent('retry', {
                ...info,
                model: modelSequence[Math.min(info.attempt, modelSequence.length - 1)],
              }),
          }
        );

        sendEvent('done', {
          explanation: fullText,
          model: usedModel,
          attemptsUsed,
          latencyMs: Date.now() - startedAt,
        });
        res.end();
      } catch (err) {
        const status = getStatusCode(err);
        sendEvent('error', {
          error: getErrorMessage(err),
          retryable: status === 429 || status >= 500 || status === 408,
          model: usedModel,
        });
        res.end();
      }
      return;
    }

    let usedJsonModel = EXPLAIN_MODEL;
    try {
      const { result: response, attemptsUsed } = await withRetry(
        async (attempt) => {
          const modelForAttempt = modelSequence[Math.min(attempt - 1, modelSequence.length - 1)];
          usedJsonModel = modelForAttempt;
          const r = await ai.models.generateContent({
            model: modelForAttempt,
            contents: prompt,
            config: {
              systemInstruction,
              ...(modelForAttempt === EXPLAIN_MODEL
                ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                : {}),
            },
          });
          if (!r.text || !r.text.trim()) {
            const emptyErr = new Error('Model returned empty response');
            (emptyErr as Error & { status?: number }).status = 503;
            throw emptyErr;
          }
          return r;
        },
        { maxRetries: 3, timeoutMs: 12000, label: 'Explain model' }
      );

      res.json({
        explanation: response.text ?? '',
        model: usedJsonModel,
        attemptsUsed,
        latencyMs: Date.now() - startedAt,
      });
    } catch (err) {
      const status = getStatusCode(err);
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: getErrorMessage(err),
        retryable: status === 429 || status >= 500 || status === 408,
        model: usedJsonModel,
      });
    }
  });

  /* -------------------------------------------------------------------------
     2. AUDIO TRANSCRIPTION + OPTIONAL SALES CRITIQUE (gemini-3.5-transcribe)
     ------------------------------------------------------------------------- */
  app.post('/api/ai/transcribe', async (req: Request, res: Response) => {
    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured yet. Open Settings > Secrets in AI Studio to configure your key.',
        retryable: false,
      });
      return;
    }

    const body = req.body as {
      audioBase64?: string;
      mimeType?: string;
      mode?: 'verbatim' | 'sales_critique';
      lang?: string;
    };

    const rawMime = (body.mimeType || 'audio/webm').split(';')[0].trim().toLowerCase();
    if (!ALLOWED_AUDIO_MIMES.has(rawMime)) {
      res.status(400).json({
        error: `Unsupported audio format (${rawMime}). Use webm, wav, mp3, ogg, or m4a.`,
        retryable: false,
      });
      return;
    }

    const audioBase64 = (body.audioBase64 || '').trim();
    if (!audioBase64 || audioBase64.length < 32) {
      res.status(400).json({
        error: 'Audio recording is empty. Please record or upload a valid audio file.',
        retryable: false,
      });
      return;
    }

    const isAr = body.lang !== 'en';

    try {
      const { result: transcribeRes, attemptsUsed } = await withRetry(
        () =>
          ai.models.generateContent({
            model: TRANSCRIBE_MODEL,
            contents: {
              parts: [
                {
                  inlineData: {
                    mimeType: rawMime,
                    data: audioBase64,
                  },
                },
                {
                  text: isAr
                    ? 'فرّغ هذا الصوت بدقة تامة 100% دون اختصار أو حذف أي كلمة (Zero Word Loss)، سواء كان بالعربية أو المصرية أو الإنجليزية أو مزيجاً بينهما.'
                    : 'Transcribe this audio verbatim with 100% word-for-word precision across Arabic, Egyptian Arabic, or English with zero omitted details.',
                },
              ],
            },
          }),
        { maxRetries: 3, timeoutMs: 25000, label: TRANSCRIBE_MODEL }
      );

      const transcript = (transcribeRes.text ?? '').trim();
      let critique = '';

      if (body.mode === 'sales_critique' && transcript) {
        const critiqueSequence = [CRITIQUE_MODEL, 'gemini-3.1-flash-lite', 'gemini-3.1-flash-lite'];
        let usedCritiqueModel = CRITIQUE_MODEL;
        const { result: critiqueRes } = await withRetry(
          async (attempt) => {
            const mdl = critiqueSequence[Math.min(attempt - 1, critiqueSequence.length - 1)];
            usedCritiqueModel = mdl;
            return ai.models.generateContent({
              model: mdl,
              contents: `Analyze this spoken sales/interview audio transcript strictly on Hormozi (Value Equation, CLOSER, Triple A), Jordan Belfort (3 Tens, Tonality, Certainty), Chris Voss (Tactical Empathy), and Moaaz 403M economics:\n\n"""\n${transcript}\n"""`,
              config: {
                ...(mdl === CRITIQUE_MODEL
                  ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                  : {}),
                systemInstruction: isAr
                  ? 'قدم نقداً عملياً مباشراً في 3 نقاط فقط بعقلية هورموزي وبلفورت: (1) نقاط القوة، (2) أين ضاعت الثقة أو كُسر الإغلاق، (3) السكريبت البديل القوي جاهز للإلقاء فوراً مع مثال رقمي. ممنوع التشتت.'
                  : 'Give crisp practical critique in 3 parts (Hormozi + Belfort lens): (1) What worked, (2) Where certainty/leverage leaked, (3) Exact upgraded line to say instead. Zero fluff.',
              },
            });
          },
          { maxRetries: 3, timeoutMs: 12000, label: 'Critique model' }
        );
        critique = (critiqueRes.text ?? '').trim();
        res.json({
          transcript,
          critique,
          model: TRANSCRIBE_MODEL,
          critiqueModel: critique ? usedCritiqueModel : null,
          attemptsUsed,
        });
        return;
      }

      res.json({
        transcript,
        critique,
        model: TRANSCRIBE_MODEL,
        critiqueModel: null,
        attemptsUsed,
      });
    } catch (err) {
      const status = getStatusCode(err);
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: getErrorMessage(err),
        retryable: status === 429 || status >= 500 || status === 408,
        model: TRANSCRIBE_MODEL,
      });
    }
  });

  const httpServer = http.createServer(app);

  /* -------------------------------------------------------------------------
     3. REAL-TIME VOICE CONVERSATIONS VIA LIVE API (gemini-3.8-live)
     ------------------------------------------------------------------------- */
  const wss = new WebSocketServer({ server: httpServer, path: '/api/live' });

  wss.on('connection', async (clientWs: WebSocket, req) => {
    const ai = createGeminiClient();
    if (!ai) {
      clientWs.send(
        JSON.stringify({
          type: 'error',
          message: 'GEMINI_API_KEY is missing in Settings > Secrets.',
          retryable: false,
        })
      );
      clientWs.close();
      return;
    }

    const reqUrl = new URL(req.url || '/api/live', 'http://localhost');
    const langParam = reqUrl.searchParams.get('lang') === 'en' ? 'en' : 'ar';
    const focusTopic = (reqUrl.searchParams.get('topic') || 'Hormozi C.L.O.S.E.R. & Straight Line Mastery').slice(0, 300);

    const systemInstruction =
      langParam === 'ar'
        ? `أنت مدرب مبيعات وتسويق حي بالصوت بنظام أليكس هورموزي وجوردان بلفورت.
الموضوع الحالي: ${focusTopic}.
قواعد صارمة:
- ممنوع الثرثرة أو الخروج عن الهدف؛ اجعل إجاباتك قصيرة، عملية، حادة، ومباشرة.
- لو المتدرب يتمرن معك كمشتري (Roleplay)، رد كعميل حقيقي باعتراضات واقعية ثم قيّمه في جملة واحدة.
- لو سألك أن تشرح مفهوماً، اشرحه بأمثلة مصرية وعالمية واضحة ثم اطرح عليه سؤال اختبار سريع.`
        : `You are a real-time Hormozi & Jordan Belfort voice mentor.
Current Focus: ${focusTopic}.
Strict rules:
- Zero chatter or off-topic rambling; keep every spoken reply crisp, tactical, and actionable.
- If the user rehearses a sales call, respond as a sharp prospect then give 1 tactical upgrade.
- If they ask to explain a concept, break it down practically and verify with one fast check.`;

    let liveSession: Awaited<ReturnType<typeof ai.live.connect>> | null = null;
    let closedByClient = false;

    try {
      liveSession = await ai.live.connect({
        model: 'gemini-3.8-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Zephyr' },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction,
        },
        callbacks: {
          onopen: () => {
            if (clientWs.readyState === clientWs.OPEN) {
              clientWs.send(JSON.stringify({ type: 'ready', model: 'gemini-3.8-live' }));
            }
          },
          onmessage: (message: LiveServerMessage) => {
            if (clientWs.readyState !== clientWs.OPEN) return;
            const sc = message.serverContent;

            if (sc?.inputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ type: 'inputTranscript', text: sc.inputTranscription.text })
              );
            }
            if (sc?.outputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ type: 'outputTranscript', text: sc.outputTranscription.text })
              );
            }
            for (const part of sc?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                clientWs.send(
                  JSON.stringify({ type: 'audio', data: part.inlineData.data })
                );
              }
            }
            if (sc?.interrupted) {
              clientWs.send(JSON.stringify({ type: 'interrupted' }));
            }
            if (sc?.turnComplete) {
              clientWs.send(JSON.stringify({ type: 'turnComplete' }));
            }
          },
          onerror: (err) => {
            if (clientWs.readyState === clientWs.OPEN) {
              clientWs.send(
                JSON.stringify({
                  type: 'error',
                  message: getErrorMessage(err) || 'Live session interrupted',
                  retryable: true,
                })
              );
            }
          },
          onclose: () => {
            if (!closedByClient && clientWs.readyState === clientWs.OPEN) {
              clientWs.send(
                JSON.stringify({
                  type: 'closed',
                  retryable: true,
                })
              );
            }
          },
        },
      });
    } catch (err) {
      if (clientWs.readyState === clientWs.OPEN) {
        clientWs.send(
          JSON.stringify({
            type: 'error',
            message: getErrorMessage(err),
            retryable: true,
          })
        );
        clientWs.close();
      }
      return;
    }

    clientWs.on('message', (raw) => {
      if (!liveSession) return;
      try {
        const msg = JSON.parse(raw.toString()) as { type?: string; data?: string; text?: string };
        if (msg.type === 'audio' && typeof msg.data === 'string' && msg.data.length > 0) {
          liveSession.sendRealtimeInput({
            audio: { data: msg.data, mimeType: 'audio/pcm;rate=16000' },
          });
        } else if (msg.type === 'context' && typeof msg.text === 'string' && msg.text.trim()) {
          liveSession.sendRealtimeInput({ text: msg.text.trim().slice(0, 3000) });
        }
      } catch {
        // ignore malformed packet safely without tearing down the live voice call
      }
    });

    clientWs.on('close', () => {
      closedByClient = true;
      try {
        liveSession?.close();
      } catch {
        // ignore
      }
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Sovereign Closer full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
