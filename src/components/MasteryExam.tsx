import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { comprehensiveExamQuestions } from '../data/examData';
import confetti from 'canvas-confetti';
import { TiltGlassCard, WordReveal, AnimatedCounter } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  Printer,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

interface MasteryExamProps {
  lang: Language;
}

export const MasteryExam: React.FC<MasteryExamProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [questionId: string]: number }>({});
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);
  const [candidateName, setCandidateName] = useState(isAr ? 'القائد السيادي' : 'Top Closer');

  const totalQuestions = comprehensiveExamQuestions.length;
  const currentQuestion = comprehensiveExamQuestions[currentQuestionIndex];

  const calculateResults = () => {
    let correctCount = 0;
    comprehensiveExamQuestions.forEach((q) => {
      const selectedOptionIndex = selectedAnswers[q.id];
      if (selectedOptionIndex !== undefined && q.options[selectedOptionIndex]?.isCorrect) {
        correctCount += 1;
      }
    });
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    return { correctCount, percentage };
  };

  const results = calculateResults();
  const answeredCount = Object.keys(selectedAnswers).length;

  const handleSelectOption = (qId: string, optIndex: number) => {
    if (isExamSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [qId]: optIndex
    }));
  };

  const handleSubmitExam = () => {
    setIsExamSubmitted(true);
    if (results.percentage >= 80) {
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Ignore confetti failures in restricted viewports
      }
    }
  };

  const handleRetakeExam = () => {
    setSelectedAnswers({});
    setIsExamSubmitted(false);
    setCurrentQuestionIndex(0);
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <TiltGlassCard
        maxTilt={2}
        glowColor="rgba(37, 99, 235, 0.14)"
        className="bg-gradient-to-br from-blue-50/90 via-white/95 to-indigo-50/90 border border-blue-200 rounded-2xl p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-700 mb-1.5">
              <GraduationCap className="w-4 h-4" />
              <span>{isAr ? 'الامتحان الشامل لتأكيد الإتقان والجدارة' : 'COMPREHENSIVE CURRICULUM MASTERY EXAMINATION'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              <WordReveal
                text={
                  isAr
                    ? 'امتحان إتقان المفاوض السيادي (تغطية 100% من المنهج)'
                    : 'Sovereign Closer 100% Mastery Certification Exam'
                }
              />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
              {isAr
                ? 'اختبار سيناريوهات واقعية يغطي كل محاور الخط المستقيم، والنبرات الـ 10، وعناصر الـ 10 الثلاثة، وحواجز الفعل والألم، وعلم البراند، ومعادلة هورموزي، وJOLT وMEDDPICC، وأصول السوق المصري.'
                : 'Realistic situational exam covering 100% of Straight Line persuasion, 10 tonalities, the Three 10s, Brand Science & Profit Ability 2, Hormozi Value Equation, JOLT, MEDDPICC, and Egyptian cultural mastery.'}
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white border border-blue-200 px-4 py-3 rounded-xl shrink-0 font-mono text-xs shadow-xs tabular-nums">
            <div>
              <span className="block text-slate-500">{isAr ? 'عدد الأسئلة' : 'Questions'}</span>
              <span className="text-blue-700 font-black text-sm">
                {totalQuestions} {isAr ? 'سيناريو' : 'Scenarios'}
              </span>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <span className="block text-slate-500">{isAr ? 'درجة النجاح' : 'Passing Score'}</span>
              <span className="text-emerald-700 font-black text-sm">80%</span>
            </div>
          </div>
        </div>
      </TiltGlassCard>

      {/* Main Examination Engine */}
      {!isExamSubmitted ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums">
              <span className="text-blue-700 uppercase font-black">
                {isAr ? `السؤال ${currentQuestionIndex + 1} من ${totalQuestions}` : `Question ${currentQuestionIndex + 1} of ${totalQuestions}`}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-600 font-semibold">
                {isAr ? currentQuestion.categoryAr : currentQuestion.category}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-emerald-700 font-semibold">
                {isAr ? `المُجاب: ${answeredCount}/${totalQuestions}` : `Answered: ${answeredCount}/${totalQuestions}`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {comprehensiveExamQuestions.map((q, idx) => {
                const isAnswered = selectedAnswers[q.id] !== undefined;
                const isCurrent = idx === currentQuestionIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentQuestionIndex(idx)}
                    aria-label={`Question ${idx + 1}`}
                    className={`w-3.5 h-3.5 rounded-full transition-all border ${
                      isCurrent
                        ? 'bg-blue-600 border-blue-600 ring-2 ring-blue-200 scale-110'
                        : isAnswered
                        ? 'bg-emerald-500 border-emerald-500'
                        : 'bg-slate-200 border-slate-300 hover:bg-slate-300'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Smooth Progress Bar */}
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}%` }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="space-y-5"
            >
              {/* Scenario & Question Prompt */}
              <div className="space-y-3">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[11px] font-mono text-amber-800 uppercase font-bold block">
                    {isAr ? 'السيناريو الواقعي:' : 'Real-World Scenario Context:'}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {isAr ? currentQuestion.scenarioAr : currentQuestion.scenario}
                  </p>
                </div>

                <h3 className="text-base sm:text-lg font-black text-slate-900 pt-1">
                  {isAr ? currentQuestion.questionAr : currentQuestion.question}
                </h3>
              </div>

              {/* Multiple Choice Options Grid */}
              <div className="space-y-2.5">
                {currentQuestion.options.map((option, optIdx) => {
                  const isSelected = selectedAnswers[currentQuestion.id] === optIdx;
                  return (
                    <motion.button
                      key={optIdx}
                      type="button"
                      whileHover={{ x: isAr ? -3 : 3 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                      className={`w-full text-start p-4 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 border-blue-600 text-slate-900 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-sky-50/40 text-slate-700'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full border flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 tabular-nums transition-colors ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 border-slate-300 text-slate-600'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </div>
                      <span className="text-xs sm:text-sm leading-relaxed font-medium">
                        {isAr ? option.textAr : option.text}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Pagination & Submission Controls */}
          <div className="flex items-center justify-between border-t border-slate-200 pt-4">
            <button
              type="button"
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
              className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5"
            >
              {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              <span>{isAr ? 'السؤال السابق' : 'Previous'}</span>
            </button>

            <div className="flex items-center gap-2">
              {currentQuestionIndex < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentQuestionIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
                >
                  <span>{isAr ? 'السؤال التالي' : 'Next'}</span>
                  {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md transition-all active:scale-95"
                >
                  {isAr ? 'تسليم الامتحان واعتماد النتيجة' : 'Submit Exam & Generate Certificate'}
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Results & Review Mode */
        <div className="space-y-8 animate-fadeIn">
          {/* Score Card Banner */}
          <div
            className={`p-8 rounded-2xl border shadow-sm flex flex-col items-center justify-center text-center ${
              results.percentage >= 80
                ? 'bg-gradient-to-b from-emerald-50 via-white to-white border-emerald-300'
                : 'bg-gradient-to-b from-amber-50 via-white to-white border-amber-300'
            }`}
          >
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 border-2 shadow-xs ${
                results.percentage >= 80
                  ? 'bg-emerald-100 border-emerald-500 text-emerald-700'
                  : 'bg-amber-100 border-amber-500 text-amber-700'
              }`}
            >
              <Award className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black text-slate-900">
              {results.percentage >= 80
                ? isAr
                  ? 'مبارك! تم اجتياز امتحان المفاوض السيادي بجدارة'
                  : 'PASSED: Sovereign Closer Certified!'
                : isAr
                ? 'فرصة ممتازة للمراجعة وتثبيت المفاهيم'
                : 'Needs Review: Solid Effort'}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-lg tabular-nums font-medium">
              {isAr ? 'حققت نسبة ' : 'You achieved '}
              <strong className="text-blue-700 font-black">
                <AnimatedCounter value={results.percentage} suffix="%" />
              </strong>{' '}
              {isAr
                ? `(${results.correctCount} إجابة صحيحة من أصل ${totalQuestions} سؤالاً)`
                : `(${results.correctCount} correct out of ${totalQuestions} scenario questions).`}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={handleRetakeExam}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-bold hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'إعادة المحاولة' : 'Retake Exam'}</span>
              </button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => window.print()}
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{isAr ? 'طباعة شهادة الإتقان والملف الشامل' : 'Print Certificate & Manual'}</span>
              </motion.button>
            </div>
          </div>

          {/* Official Printable Certificate of Mastery */}
          {results.percentage >= 80 && (
            <TiltGlassCard
              maxTilt={2}
              glowColor="rgba(245, 158, 11, 0.18)"
              className="bg-white border-2 border-amber-400 rounded-3xl p-8 sm:p-12 text-center shadow-md relative overflow-hidden break-inside-avoid"
            >
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-600 via-emerald-500 to-amber-500" />

              <div className="space-y-4 max-w-2xl mx-auto">
                <span className="text-xs font-mono uppercase tracking-widest text-blue-700 font-bold block">
                  {isAr ? 'شهادة إتقان واجتياز معتمدة' : 'OFFICIAL CERTIFICATE OF SOVEREIGN MASTERY'}
                </span>

                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-wide">
                  {isAr ? 'المفاوض السيادي العالمي' : 'CERTIFIED SOVEREIGN CLOSER'}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed">
                  {isAr
                    ? 'تُمنح هذه الشهادة الفخرية تقديراً للاستيعاب الكامل لمنهج الخط المستقيم، وهندسة النبرات الصوتية، وعلم البراند، ومعادلات القيمة والتأثير، وأصول التفاوض العابر للثقافات'
                    : 'This honors complete strategic assimilation of the Straight Line Persuasion System, Neuro-Acoustic Tonalities, Global Brand & Offer Science, and Cross-Cultural Enterprise Mastery.'}
                </p>

                <div className="py-5 border-y border-slate-200 my-4">
                  <label htmlFor="cert-name-input" className="text-xs text-slate-500 block mb-1.5 font-semibold">
                    {isAr ? 'مُنحت للبطل المتميز (يمكنك كتابة اسمك للطباعة):' : 'Awarded To Sovereign Practitioner (editable for print):'}
                  </label>
                  <input
                    id="cert-name-input"
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    className="text-xl sm:text-2xl font-black text-blue-700 bg-blue-50/40 rounded-lg px-4 py-1.5 text-center border-b-2 border-amber-400 focus:outline-none focus:border-blue-600 w-full max-w-sm mx-auto"
                    placeholder="Enter Your Name"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 font-mono pt-2 tabular-nums">
                  <div>
                    <span className="block text-slate-500">{isAr ? 'الدرجة المحققة:' : 'Score:'}</span>
                    <span className="font-bold text-emerald-700">{results.percentage}% (High Distinction)</span>
                  </div>
                  <div>
                    <span className="block text-slate-500">{isAr ? 'الاعتماد:' : 'Standard:'}</span>
                    <span className="font-bold text-slate-900">Straight Line & World Masters Code</span>
                  </div>
                </div>
              </div>
            </TiltGlassCard>
          )}

          {/* Detailed Question-by-Question Review with Explanations */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{isAr ? 'المراجعة التحليلية الشاملة لجميع الأسئلة والخيارات:' : 'Detailed Question-by-Question Post-Mortem:'}</span>
            </h4>

            {comprehensiveExamQuestions.map((q, qIndex) => {
              const selectedIdx = selectedAnswers[q.id];
              const isCorrect = selectedIdx !== undefined && q.options[selectedIdx]?.isCorrect;

              return (
                <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                    <span className="text-xs font-mono text-slate-500 font-semibold tabular-nums">
                      {isAr ? `سؤال #${qIndex + 1} · ${q.categoryAr}` : `Question #${qIndex + 1} · ${q.category}`}
                    </span>
                    <span className={`text-xs font-bold flex items-center gap-1 ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {isCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      <span>{isCorrect ? (isAr ? 'إجابة صحيحة' : 'Correct') : (isAr ? 'إجابة غير صحيحة' : 'Incorrect')}</span>
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-slate-900">
                    {isAr ? q.questionAr : q.question}
                  </p>

                  <div className="space-y-2 pt-1">
                    {q.options.map((opt, oIdx) => {
                      const wasSelected = selectedIdx === oIdx;
                      return (
                        <div
                          key={oIdx}
                          className={`p-3 rounded-xl text-xs border ${
                            opt.isCorrect
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                              : wasSelected
                              ? 'bg-rose-50 border-rose-300 text-rose-950'
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 font-bold mb-1">
                            <span>
                              {String.fromCharCode(65 + oIdx)}. {isAr ? opt.textAr : opt.text}
                            </span>
                            {opt.isCorrect && (
                              <span className="text-[10px] text-emerald-700 font-mono font-black shrink-0">
                                ✓ CORRECT
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-600 leading-relaxed">
                            {isAr ? opt.explanationAr : opt.explanation}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <LessonMentalDrillStudio unitKey="view-exam" lang={lang} />
    </div>
  );
};
