import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { TiltGlassCard, WordReveal } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  Building2,
  Clock,
  Users,
  ShieldAlert,
  CheckCircle,
  ChevronRight,
  MessageSquare,
  Quote,
  Target
} from 'lucide-react';

interface LivePitchBreakdownProps {
  lang: Language;
}

interface PitchStage {
  id: string;
  minuteRange: string;
  stageTitle: string;
  stageTitleAr: string;
  objective: string;
  objectiveAr: string;
  clientDilemma: string;
  clientDilemmaAr: string;
  jordanTactic: string;
  jordanTacticAr: string;
  verbatimExcerptEn: string;
  verbatimExcerptAr: string;
  psychologicalMechanism: string;
  psychologicalMechanismAr: string;
}

export const LivePitchBreakdown: React.FC<LivePitchBreakdownProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const pitchStages: PitchStage[] = [
    {
      id: 'stage-1',
      minuteRange: '0:03 - 1:04',
      stageTitle: 'Agenda Setting & Growth Bottleneck Identification',
      stageTitleAr: 'ضبط الوقت وتحديد عنق الزجاجة في النمو',
      objective: 'Establish a 20-minute boundary, position as an advisory partner, and uncover their #1 problem.',
      objectiveAr: 'تحديد سقف زمني 20 دقيقة، فرض إطار الشريك الاستشاري، واستخراج المشكلة الأولى فوراً.',
      clientDilemma: 'The client notes: "Sorry, I only have about 20 minutes." Jordan immediately turns this constraint into an advantage.',
      clientDilemmaAr: 'العميل يعتذر قائلاً: "معذرة، ليس معي سوى 20 دقيقة فقط"، فاستغل جوردان هذا القيد فوراً لصالحه.',
      jordanTactic: 'Sets the diagnostic frame: "Perfect... I kind of want to know about you, your company... If you had to say one thing in your business giving you the most problem in terms of growth, what would it be?"',
      jordanTacticAr: 'وضع إطار الطبيب الجراح: "ممتاز.. أريد معرفة أين تقفون، وما هو الشيء الوحيد الذي يمنعكم من النمو بأقصى سرعة؟".',
      verbatimExcerptEn: '"If you had to say one thing right now in your business that was giving you the most problem... in terms of growth, what would it be?"',
      verbatimExcerptAr: '"لو طلبت منك تحديد شيء واحد يعوق نمو شركتكم بأقصى سرعة ممكنة اليوم، فماذا سيكون؟"',
      psychologicalMechanism: 'Eliminates aimless corporate chatter and forces the CEO to confront their primary vulnerability within the first 60 seconds.',
      psychologicalMechanismAr: 'يقضي على الرغي المؤسسي الفارغ ويجبر الرئيس التنفيذي على الاعتراف بأكبر نقطة ضعف تؤرقه في أول دقيقة.'
    },
    {
      id: 'stage-2',
      minuteRange: '1:08 - 3:28',
      stageTitle: 'Uncovering the China Dilemma & Organic Perishability',
      stageTitleAr: 'كشف معضلة الصين وحساسية تلف الألبان العضوية',
      objective: 'Discover the operational constraints that dictate their financial hedging needs.',
      objectiveAr: 'اكتشاف القيود التشغيلية الواقعية التي تفرض الحاجة للتحوط المالي.',
      clientDilemma: 'Expanding into China is terrifying. Organic dairy cannot use preservatives, so shipping raw milk from Australia risks spoilage, but building factories in China requires massive capital.',
      clientDilemmaAr: 'التوسع في الصين مرعب؛ فالألبان العضوية لا تستخدم مواد حافظة وتفسد سريعاً عند الشحن، بينما بناء مصانع في الصين يتطلب ملايين طائلة ومخاطرة مجهولة.',
      jordanTactic: 'Validates their fear of the "900-pound gorilla" (China) and tests their risk tolerance: "We know we have to go there... but how do we get there in a way which is risk-averse?"',
      jordanTacticAr: 'أكد تفهمه لهيبة السوق الصيني (الغوريلا ذات الـ 900 رطل) واختبر رغبتهم في الأمان: "الكل يعلم حتمية الذهاب للصين.. لكن كيف نذهب بلا مخاطرة؟".',
      verbatimExcerptEn: '"China is like this 900-pound gorilla in every conversation... How do we get there in a way which is basically risk-averse, allows us to test the waters, and if we hit it, expand quickly?"',
      verbatimExcerptAr: '"الصين كالغوريلا الضخمة في كل حوار.. والسؤال كيف ندخل هذا السوق بأقل مخاطرة ممكنة لنختبر المياه، فإن نجحنا توسعنا بسرعة؟"',
      psychologicalMechanism: 'Demonstrates deep industry empathy; the client feels Jordan grasps their macro-economic headache better than their internal staff.',
      psychologicalMechanismAr: 'يعكس فهماً استراتيجياً عميقاً؛ فيشعر العميل أن جوردان يدرك معاناته اللوجستية بدقة تفوق موظفيه.'
    },
    {
      id: 'stage-3',
      minuteRange: '3:30 - 4:21',
      stageTitle: 'Stakeholder Hierarchy & Decision Matrix Mapping',
      stageTitleAr: 'رسم خريطة متخذي القرار ومجلس العائلة',
      objective: 'Identify hidden veto holders before presenting any solution.',
      objectiveAr: 'كشف أصحاب الفيتو الخفيين في العائلة قبل تقديم أي عرض.',
      clientDilemma: 'The client is the operational shareholder, but his brother manages marketing, his father is an active legacy advisor, and they have a financial business manager (CFO).',
      clientDilemmaAr: 'العميل يدير العمليات، لكن شقيقه يدير التسويق، ووالده المؤسس يملك دوراً استشارياً حاسماً، وهناك مدير مالي CFO.',
      jordanTactic: 'Asks surgical organizational questions: "Where do you fit in? Do you manage the entire company? How about the brothers? Do you have a CFO?"',
      jordanTacticAr: 'طرح أسئلة تنظيمية دقيقة: "ما هو دورك؟ هل تدير بمفردك؟ وما دور إخوتك؟ وهل لديكم مدير مالي؟".',
      verbatimExcerptEn: '"Where do you fit in with the company in terms of your division of responsibilities? Do you manage the entire company or how does it work?"',
      verbatimExcerptAr: '"ما هو تقسيم المسؤوليات لديكم بالتحديد؟ هل تدير المنظومة بالكامل أم كيف تسير الأمور بينكم؟"',
      psychologicalMechanism: 'Prevents the prospect from later using the common excuse: "I have to talk to my father or brother" by understanding their alignment early.',
      psychologicalMechanismAr: 'يقطع الطريق مسبقاً على أي حجة مستقبلية مثل "سأراجع والدي أو أخي" بمعرفة نفوذ كل طرف مبكراً.'
    },
    {
      id: 'stage-4',
      minuteRange: '14:20 - 16:34',
      stageTitle: 'Financial Audit: The $128M Unhedged Debt & Currency Leakage',
      stageTitleAr: 'التدقيق المالي: ديون 128 مليون دولار مكشوفة ونزيف العملة',
      objective: 'Extract empirical numbers and expose hidden friction in currency transactions.',
      objectiveAr: 'استخراج الأرقام الصريحة وكشف الهدر الخفي في فروق أسعار الصرف.',
      clientDilemma: 'Annual revenue of $27 million. Total debt of $150 million, of which only $22 million is hedged (leaving $128M unhedged and vulnerable to forex shocks).',
      clientDilemmaAr: 'الإيرادات 27 مليون دولار، والديون 150 مليوناً، منها 22 مليوناً فقط مغطاة بالتحوط و128 مليوناً مكشوفة لتقلبات السوق الكارثية!',
      jordanTactic: 'Exposes how traditional banks clip margins: "The day-to-day foreign currency exchanges... is the Wild West. We don’t mark up our trades; we buy and sell your money on the exchange in real-time."',
      jordanTacticAr: 'فضح عمولات البنوك الخفية: "تحويلات العملة اليومية كالغرب المتوحش.. نحن لا نضع هوامش خفية، بل نشتري العملة في البورصة اللحظية بسعر التكلفة".',
      verbatimExcerptEn: '"The biggest way for you to get clipped as a businessman is in the foreign currency markets... What we do is deal with cost of money... We don\'t mark up our trades."',
      verbatimExcerptAr: '"أكبر ثغرة يستنزف فيها رجل الأعمال هي سوق العملات.. ما نفعله نحن أننا نتعامل بسعر التكلفة المباشر ولا نضع هوامش ربح خفية."',
      psychologicalMechanism: 'Positions the consultant as a financial protector who saves the firm hundreds of thousands of dollars without altering their core production.',
      psychologicalMechanismAr: 'يضع المستشار في موقع الحليف الأمين الذي ينقذ خزينة الشركة من نزيف يومي مستتر دون تعقيد عملياتها.'
    },
    {
      id: 'stage-5',
      minuteRange: '16:36 - 18:40',
      stageTitle: 'Overcoming the Legacy Loyalty Objection & Selling Jordan Belfort',
      stageTitleAr: 'تجاوز اعتراض الولاء التاريخي وإعادة بيع الثقة الشخصية',
      objective: 'Reframe the lack of personal relationship and solidify the Second 10 (Trust in You).',
      objectiveAr: 'إعادة تأطير غياب العلاقة السابقة وترسيخ عنصر الـ 10 الثاني (الثقة في الشخص).',
      clientDilemma: 'The client hesitates: "Farming is built heavily on trust and loyalty. My banking relationship was built over many years plus family legacy. I don’t know you."',
      clientDilemmaAr: 'تردد العميل وقال: "صناعة الزراعة تقوم على الولاء الشديد؛ وحساباتنا مع البنك الحالي ممتدة لسنوات من إرث العائلة، وأنا لا أعرفكم".',
      jordanTactic: 'The hypothetical re-frame: "If I’d been your broker for 3 years making you money consistently, you’d say Jordan just take over, right? So let me re-introduce myself... I work around the clock... I only grow on referrals."',
      jordanTacticAr: 'إعادة التأطير الافتراضي: "لو كنت وسيطك المالي لـ 3 سنوات سابقة وأربحك في كل صفقة، لقلت لي تولَّ الأمر فوراً، أليس كذلك؟ دعني أعرفك بنفسي وبنزاهتي..".',
      verbatimExcerptEn: '"If I’d been your broker for the last 3 or 4 years making you money on a consistent basis... you probably wouldn\'t be saying let me think about it. You’d say Jordan, take over. Am I right about that?"',
      verbatimExcerptAr: '"لو كنت وسيطكم لثلاث أو أربع سنوات سابقة وحققت لكم أرباحاً منتظمة.. لما قلت لي دعني أفكر، بل لقلت لي يا جوردان تولَّ الحساب فوراً، أليس كلامي صحيحاً؟"',
      psychologicalMechanism: 'Forces the client to admit that their hesitation is not about the banking concept, but about personal familiarity. Once admitted, Jordan can solve it directly.',
      psychologicalMechanismAr: 'يجبر العميل على الاعتراف بأن تردده ليس عيباً في الفكرة، بل فقط لعدم المعرفة الشخصية السابقة؛ فيسهل علاجها فوراً.'
    },
    {
      id: 'stage-6',
      minuteRange: '18:55 - 22:27',
      stageTitle: 'The 30-Day Benchmark Trial & The "Reasonable Man" Close',
      stageTitleAr: 'فترة التجربة 30 يوماً وإغلاق "الرجل العاقل المنصف"',
      objective: 'Lower the action threshold by contrasting negligible downside with undeniable upside, and ask for the benchmark order.',
      objectiveAr: 'خفض حاجز التردد بالمقارنة بين خسارة شبه منعدمة ومكسب كبير، وطلب فتح الحساب التجريبي.',
      clientDilemma: 'The client worries about being passed off to junior account managers in a faceless institution.',
      clientDilemmaAr: 'العميل يخشى أن يتحول لرقم مهمل في بنك كبير ويتم تسليمه لموظفين مبتدئين لا يفهمون طبيعة عمله.',
      jordanTactic: 'Promises personal accountability: "You will only deal with me." Then executes the downside/upside close: "Give me 30 days. If I fail, fire me. Sound fair enough?"',
      jordanTacticAr: 'تعهد بالمسؤولية الشخصية المباشرة: "لن تتعامل إلا معي شخصياً"، ثم ختم بالموازنة الآمنة: "امنحني 30 يوماً للتجربة، فإن أخفقت فاطردني فوراً.. أليس هذا عين الإنصاف؟".',
      verbatimExcerptEn: '"I’m not asking to get married today. I believe in starting small... Give me one shot, 30 days. If I\'m wrong, you fire me as your broker. But if I\'m right, you\'ll be a client for life. Sound fair enough?"',
      verbatimExcerptAr: '"أنا لا أطلب الزواج اليوم! أؤمن بالبدء بخطوة صغيرة.. امنحني فرصة 30 يوماً فقط؛ فإن أخطأت ألغِ التعامل معي تماماً، وإن كنت محقاً فستكون شريكاً مدى الحياة.. أليس هذا عين الإنصاف؟"',
      psychologicalMechanism: 'Eradicates the fear of long-term entrapment. The client agrees: "It sounds reasonable," and the account is opened.',
      psychologicalMechanismAr: 'يبدد الخوف من التورط في عقود أبدية معقدة؛ فيوافق العميل: "يبدو هذا منصفاً وعقلانياً جداً"، ويتم فتح الحساب فوراً.'
    }
  ];

  const currentStage = pitchStages[activeStageIndex];

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <TiltGlassCard
        maxTilt={2}
        glowColor="rgba(16, 185, 129, 0.14)"
        className="bg-gradient-to-br from-white/95 via-emerald-50/75 to-sky-50/90 border border-emerald-200 rounded-2xl p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 mb-1">
              <Building2 className="w-4 h-4 text-emerald-600" />
              <span>{isAr ? 'تشريح تفاوض شركات حقيقي · بنك LMK التجاري' : 'REAL-WORLD ENTERPRISE CASE STUDY · LMK MERCHANT BANK'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              <WordReveal
                text={
                  isAr
                    ? 'الصفقة الحية بين جوردان بلفورت ومدير شركة الألبان الأسترالية'
                    : 'Jordan Belfort Live B2B Enterprise Pitch Breakdown'
                }
              />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
              {isAr
                ? 'كيف أدار بلفورت اجتماعاً معقداً مدته 22 دقيقة لشركة ألبان عضوية قيمتها 27 مليون دولار، وحول التردد الشديد إلى فتح حساب فوري بنظام الـ 30 يوماً.'
                : 'A masterclass dissection of how Jordan navigated a 22-minute executive meeting with a $27M organic dairy enterprise, transforming extreme legacy skepticism into an immediate account opening.'}
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white/95 border border-slate-200 p-3.5 rounded-xl text-center shrink-0 shadow-xs">
            <div>
              <p className="text-lg font-black text-amber-700 font-mono tabular-nums">$27M</p>
              <p className="text-[10px] text-slate-500 font-semibold uppercase">{isAr ? 'إيرادات الشركة' : 'Annual Revenue'}</p>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <p className="text-lg font-black text-emerald-700 font-mono tabular-nums">30 Days</p>
              <p className="text-[10px] text-slate-500 font-semibold uppercase">{isAr ? 'فترة الاختبار' : 'Trial Benchmark'}</p>
            </div>
          </div>
        </div>
      </TiltGlassCard>

      {/* Stage Stepper Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {pitchStages.map((stage, idx) => {
          const isActive = idx === activeStageIndex;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveStageIndex(idx)}
              className={`p-3 rounded-xl border text-left rtl:text-right transition-all flex flex-col justify-between ${
                isActive
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1.5 text-[10px] font-mono tabular-nums">
                <span className={`font-bold ${isActive ? 'text-amber-300' : 'text-blue-700'}`}>#{idx + 1}</span>
                <span className={`flex items-center gap-1 ${isActive ? 'text-sky-100' : 'text-slate-500'}`}>
                  <Clock className="w-2.5 h-2.5" />
                  {stage.minuteRange}
                </span>
              </div>
              <p className={`text-xs font-bold line-clamp-2 leading-tight ${isActive ? 'text-white' : 'text-slate-900'}`}>
                {isAr ? stage.stageTitleAr : stage.stageTitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Deep Analysis Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStage.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider tabular-nums">
                  {isAr
                    ? `المرحلة #${activeStageIndex + 1} · توقيت: ${currentStage.minuteRange}`
                    : `STAGE #${activeStageIndex + 1} · TIMELINE: ${currentStage.minuteRange}`}
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-0.5">
                  {isAr ? currentStage.stageTitleAr : currentStage.stageTitle}
                </h3>
              </div>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                <Target className="w-5 h-5 text-emerald-600" />
              </div>
            </div>

            <div className="space-y-1.5">
              <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isAr ? 'الهدف التكتيكي لهذه الدقائق:' : 'Strategic Operational Objective:'}</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed bg-sky-50/70 p-3.5 rounded-xl border border-sky-200/70">
                {isAr ? currentStage.objectiveAr : currentStage.objective}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-rose-50/70 p-4 rounded-xl border border-rose-200 space-y-2">
                <div className="flex items-center gap-1.5 text-rose-700 text-xs font-bold">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{isAr ? 'مأزق ومخاوف العميل:' : 'Client Stated Dilemma:'}</span>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed">
                  {isAr ? currentStage.clientDilemmaAr : currentStage.clientDilemma}
                </p>
              </div>

              <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-200 space-y-2">
                <div className="flex items-center gap-1.5 text-amber-800 text-xs font-bold">
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تكتيك جوردان بلفورت:' : 'Jordan’s Maneuver:'}</span>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed">
                  {isAr ? currentStage.jordanTacticAr : currentStage.jordanTactic}
                </p>
              </div>
            </div>

            <div className="bg-indigo-50/70 p-4 rounded-xl border border-indigo-200 space-y-1.5">
              <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wide">
                {isAr ? 'الآلية النفسية العصبية الكامنة:' : 'Subconscious Psychological Engine:'}
              </h4>
              <p className="text-xs text-slate-800 leading-relaxed">
                {isAr ? currentStage.psychologicalMechanismAr : currentStage.psychologicalMechanism}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-amber-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Quote className="w-4 h-4 text-amber-600" />
              <span>{isAr ? 'النص الحرفي من التسجيل الحي:' : 'Verbatim Transcript Excerpt:'}</span>
            </div>

            <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-xl mb-4">
              <p className="text-xs text-amber-950 font-mono italic leading-relaxed">
                "{isAr ? currentStage.verbatimExcerptAr : currentStage.verbatimExcerptEn}"
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                <span>{isAr ? 'كيف تستنسخ هذه الصيغة في مقابلتك القادمة؟' : 'How to Replicate This Script in Your Interview:'}</span>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {isAr
                  ? 'استخدم نفس البنية: اعترف بمحدودية وقتهم، واطرح سؤالاً تشخيصياً عن التحدي الأكبر للنمو، ثم قدم نفسك كحامٍ لأموالهم وهدرهم التشغيلي، واختم بطلب فترة تجربة 30 يوماً بنبرة الإنصاف.'
                  : 'Replicate the exact architecture: Respect their time boundary upfront, diagnose the #1 growth bottleneck, expose hidden operational friction, offer a low-risk 30-day proof-of-concept, and close with the Reasonable Man tone.'}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 text-xs space-y-3 shadow-sm">
            <h5 className="font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-600" />
              <span>{isAr ? 'معلومات الكيان المفاوض:' : 'Enterprise Target Dossier:'}</span>
            </h5>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="block text-[10px] text-slate-500">{isAr ? 'مجال العمل:' : 'Industry:'}</span>
                <span className="text-slate-900 font-bold">{isAr ? 'ألبان عضوية مصنعة' : 'Organic Dairy'}</span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="block text-[10px] text-slate-500">{isAr ? 'السوق المستهدف:' : 'Target Market:'}</span>
                <span className="text-slate-900 font-bold">{isAr ? 'الصين وسنغافورة' : 'China & Singapore'}</span>
              </div>
              <div className="bg-rose-50 p-2.5 rounded-lg border border-rose-200">
                <span className="block text-[10px] text-rose-700">{isAr ? 'الديون الإجمالية:' : 'Total Debt:'}</span>
                <span className="text-rose-900 font-black tabular-nums">$150 Million</span>
              </div>
              <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                <span className="block text-[10px] text-amber-800">{isAr ? 'الديون غير المغطاة:' : 'Unhedged Debt:'}</span>
                <span className="text-amber-900 font-black tabular-nums">$128 Million</span>
              </div>
            </div>
          </div>
        </div>
        </motion.div>
      </AnimatePresence>

      <LessonMentalDrillStudio unitKey={`pitch-${currentStage.id}`} lang={lang} />
    </div>
  );
};
