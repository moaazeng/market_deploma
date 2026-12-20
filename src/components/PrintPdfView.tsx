import React from 'react';
import { Language } from '../types';
import { curriculumModules } from '../data/curriculumData';
import { tenTonalities, fiveSafeCrackingNumbers } from '../data/tonalitiesData';
import { culturalDealComparisons } from '../data/culturalSalesData';
import { sovereignIdentityTenets } from '../data/mindsetData';
import { flashcardsData } from '../data/flashcardsData';
import { comprehensiveExamQuestions } from '../data/examData';
import {
  unifiedRevenuePipeline,
  globalMarketingMasters,
  enterpriseSalesMasters,
  schwartzAwarenessLevels,
  schwartzSophisticationStages,
  hybridExecutionScript,
  dailyPracticeRegimen,
  strategicSelectionMatrix,
  weeklyPdcaChecklist
} from '../data/marketingMasteryData';
import {
  bowtieStages,
  spicedFramework,
  gongLabsBenchmarks,
  millerHeimanInfluences,
  growthLoopSystems,
  eliteTrainingScience,
  competencyMatrix
} from '../data/salesMarketingTrainingData';
import { transcriptMetadata, fullTranscriptChapters } from '../data/fullTranscriptData';
import { londonKeynoteStudyGuideData } from '../data/londonKeynoteStudyGuideData';
import { hubPartsCatalog } from '../data/hormoziAcademyData';
import { part12Commandments } from '../data/hormoziAdvancedData';
import {
  animeTenCommandments,
  empireFourProjects,
  moaazWhiteboardTimeline,
} from '../data/hormoziToolsAndVenturesData';
import { HORMOZI_BOOKS_LIBRARY } from '../data/hormoziBooksData';
import { HORMOZI_VIDEOS_VAULT } from '../data/hormoziVideosData';
import {
  PIPELINE_12_STAGES,
  AD_QC_8_GATES,
  DISTILLED_40_BOOKS,
  TOP_20_MASTERS,
  DISSECTED_10_LEGENDARY_ADS,
  LOCALIZED_6_FAST_CASH_BLUEPRINTS,
  VIRAL_FLYWHEEL_LAWS,
  VIRAL_HOOK_ARCHETYPES,
} from '../data/adsLegendaryData';
import { ShieldCheck } from 'lucide-react';
import { BrandCrestLogo } from './BrandCrestLogo';
import { BRAND_CORE } from '../data/brandIdentityData';

interface PrintPdfViewProps {
  lang: Language;
}

export const PrintPdfView: React.FC<PrintPdfViewProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  return (
    <div className="print-only hidden p-8 bg-white text-slate-900 font-sans space-y-10 leading-relaxed text-xs">
      {/* PDF Cover Header */}
      <div className="border-b-2 border-[#0B1F33] pb-6 text-center space-y-3">
        <div className="flex justify-center mb-1">
          <BrandCrestLogo variant="emblem" surface="royal" size={58} lang={lang} />
        </div>
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-700">
          {BRAND_CORE.instituteEn} · {BRAND_CORE.serialPrefix}
        </p>
        <h1 className="text-2xl font-black uppercase tracking-tight text-slate-950">
          {isAr
            ? `${BRAND_CORE.brandAr} (${BRAND_CORE.brandEn}): الدستور الشامل لإتقان المبيعات والتسويق واجتياز المقابلات (100%)`
            : `${BRAND_CORE.brandEn}: 100% COMPREHENSIVE GLOBAL SALES, MARKETING & INTERVIEW BLUEPRINT`}
        </h1>
        <p className="text-xs text-slate-600 max-w-3xl mx-auto">
          {isAr
            ? 'المنهج الكامل الموثق من محاضرة جوردان بلفورت الحية كاملة (1,314 مقطعاً زمنياً) • دستور أساتذة التسويق والمبيعات العالميين • السوق الدولي ضد أصول السوق المصري'
            : 'Complete 100% Synthesis: Jordan Belfort Live Keynote Verbatim Transcript (1,314 segments) · Global Sales & Marketing Masters · Dual International vs. Egyptian Mastery.'}
        </p>
        <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-slate-600 pt-2 border-t border-slate-200 tabular-nums">
          <span>{isAr ? 'إصدار الإتقان الكامل 100%' : '100% Full Fidelity Edition'}</span>
          <span>·</span>
          <span>{isAr ? 'لوحة الإدراك النهارية الساطعة' : 'Cognitive Retention Palette'}</span>
          <span>·</span>
          <span>{isAr ? 'بفضل الله وتوفيقه' : 'By Divine Grace'}</span>
        </div>
      </div>

      {/* Sovereign Mindset Declaration */}
      <div className="bg-amber-50 border border-amber-300 rounded-xl p-5 break-inside-avoid space-y-2">
        <h2 className="text-sm font-black uppercase text-amber-900 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-700" />
          <span>{isAr ? 'مرسوم الهوية وعقيدة الطبيب الجراح:' : 'Sovereign Identity Covenant & The Doctor Frame:'}</span>
        </h2>
        <p className="text-slate-900 leading-relaxed italic text-xs">
          &ldquo;{isAr ? sovereignIdentityTenets.royalCoreAr : sovereignIdentityTenets.royalCoreEn}&rdquo;
        </p>
      </div>

      {/* PILLAR I: The 5 Straight Line Modules & Top 3 Masters */}
      <div className="space-y-5">
        <h2 className="text-base font-black uppercase tracking-wider text-slate-950 border-b-2 border-slate-900 pb-1">
          {isAr ? 'الفصل الأول: وحدات الخط المستقيم الخمس وعمالقة العالم الثلاثة' : 'Pillar I: The 5 Straight Line Modules & Top 3 World Masters'}
        </h2>

        {curriculumModules.map((mod) => (
          <div key={mod.id} className="space-y-3 break-inside-avoid border border-slate-200 rounded-xl p-4 bg-slate-50/60">
            <div className="border-b border-slate-300 pb-2">
              <span className="text-[10px] font-mono font-bold text-blue-700 uppercase">
                {isAr ? `الوحدة #${mod.number}` : `MODULE #${mod.number}`}
              </span>
              <h3 className="text-sm font-black text-slate-900">{isAr ? mod.titleAr : mod.title}</h3>
              <p className="text-[11px] text-slate-600 italic">{isAr ? mod.taglineAr : mod.tagline}</p>
            </div>

            {mod.topics.map((topic) => (
              <div key={topic.id} className="space-y-2 text-xs border border-slate-200 bg-white rounded-lg p-3">
                <h4 className="font-bold text-slate-900 text-xs">{isAr ? topic.titleAr : topic.title}</h4>
                <p className="text-slate-700 leading-relaxed text-[11px]">{isAr ? topic.summaryAr : topic.summary}</p>
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {topic.top3Masters.map((m, mIdx) => (
                    <div key={mIdx} className="bg-slate-50 border border-slate-200 p-2 rounded text-[10px] space-y-1">
                      <span className="font-bold text-slate-900 block">{isAr ? m.nameAr : m.name}</span>
                      <span className="text-slate-500 block italic text-[9px]">{isAr ? m.sourceWorkAr : m.sourceWork}</span>
                      <p className="text-amber-900 italic">&ldquo;{isAr ? m.quoteAr : m.quote}&rdquo;</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="page-break" />

      {/* PILLAR II: The 10 Tonalities & 5 Vault Combination Numbers */}
      <div className="space-y-4 break-inside-avoid">
        <h2 className="text-base font-black uppercase tracking-wider text-slate-950 border-b-2 border-slate-900 pb-1">
          {isAr ? 'الفصل الثاني: مرجع النبرات الصوتية الـ 10 وأرقام الخزنة الخمسة' : 'Pillar II: The 10 Tonalities & The 5-Number Vault Combination'}
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {tenTonalities.map((tone) => (
            <div key={tone.id} className="border border-slate-200 rounded-lg p-2.5 bg-slate-50 text-[11px] space-y-1">
              <span className="font-bold text-slate-900 block">
                #{tone.number} {isAr ? tone.nameAr : tone.name}
              </span>
              <p className="text-slate-600 text-[10px]">
                <strong>{isAr ? 'الأداء:' : 'Profile:'}</strong> {isAr ? tone.acousticProfileAr : tone.acousticProfile}
              </p>
              <p className="text-blue-900 font-mono text-[10px] italic">
                &ldquo;{isAr ? tone.exampleScriptAr : tone.exampleScript}&rdquo;
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-2 pt-2">
          {fiveSafeCrackingNumbers.map((num) => (
            <div key={num.number} className="border border-amber-300 rounded-lg p-2 text-center text-[10px] bg-amber-50">
              <span className="font-bold block text-slate-900">#{num.number}</span>
              <span className="text-amber-900 font-bold block">{isAr ? num.nameAr : num.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="page-break" />

      {/* PILLAR III: Cross-Cultural Dual Framework */}
      <div className="space-y-4 break-inside-avoid">
        <h2 className="text-base font-black uppercase tracking-wider text-slate-950 border-b-2 border-slate-900 pb-1">
          {isAr ? 'الفصل الثالث: المقارنة المزدوجة بين السوق الدولي وأصول السوق المصري' : 'Pillar III: Dual Framework — Global B2B vs. Egyptian Cultural Sales'}
        </h2>

        <div className="space-y-3">
          {culturalDealComparisons.map((scen) => (
            <div key={scen.id} className="border border-slate-300 rounded-xl p-3 grid grid-cols-2 gap-3 text-[11px]">
              <div className="space-y-1">
                <span className="font-bold text-blue-800 block uppercase font-mono">
                  GLOBAL B2B: {isAr ? scen.scenarioNameAr : scen.scenarioName}
                </span>
                <p className="text-slate-700 text-[10px]">
                  <strong>Mindset:</strong> {isAr ? scen.internationalApproach.mindsetAr : scen.internationalApproach.mindset}
                </p>
                <p className="text-slate-900 italic text-[10px]">
                  &ldquo;{isAr ? scen.internationalApproach.openingLineAr : scen.internationalApproach.openingLine}&rdquo;
                </p>
              </div>

              <div className="space-y-1 border-s border-slate-300 ps-3">
                <span className="font-bold text-amber-800 block uppercase font-mono">
                  EGYPTIAN CULTURE: {isAr ? scen.scenarioNameAr : scen.scenarioName}
                </span>
                <p className="text-slate-700 text-[10px]">
                  <strong>الأصول والواجب:</strong> {isAr ? scen.egyptianApproach.mindsetAr : scen.egyptianApproach.mindset}
                </p>
                <p className="text-slate-900 italic font-semibold text-[10px]">
                  &ldquo;{isAr ? scen.egyptianApproach.openingLineAr : scen.egyptianApproach.openingLine}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-break" />

      {/* PILLAR IV: Flashcards & 100% Comprehensive Exam Question Bank */}
      <div className="space-y-4">
        <h2 className="text-base font-black uppercase tracking-wider text-slate-950 border-b-2 border-slate-900 pb-1">
          {isAr ? 'الفصل الرابع: بطاقات المراجعة السريعة وبنك أسئلة الامتحان الشامل' : 'Pillar IV: Rapid Revision Flashcards & 100% Exam Question Bank'}
        </h2>

        <div className="grid grid-cols-2 gap-2.5">
          {flashcardsData.map((fc, idx) => (
            <div key={fc.id} className="border border-slate-200 rounded-lg p-2.5 bg-slate-50 text-[10px] space-y-1 break-inside-avoid">
              <span className="font-mono font-bold text-blue-700">#{idx + 1} · {isAr ? fc.categoryTitleAr : fc.categoryTitle}</span>
              <p className="font-semibold text-slate-900">{isAr ? fc.questionAr : fc.question}</p>
              <p className="text-emerald-900">{isAr ? fc.coreAnswerAr : fc.coreAnswer}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 pt-2">
          {comprehensiveExamQuestions.map((q, idx) => {
            const correctOpt = q.options.find((o) => o.isCorrect);
            return (
              <div key={q.id} className="border-b border-slate-200 pb-2 text-[11px] space-y-1 break-inside-avoid">
                <p className="font-bold text-slate-900">
                  {idx + 1}. {isAr ? q.questionAr : q.question}
                </p>
                <p className="text-emerald-900 font-semibold text-[10px]">
                  ✓ {isAr ? 'الإجابة المعتمدة:' : 'Correct Answer:'} {isAr ? correctOpt?.textAr : correctOpt?.text}
                </p>
                <p className="text-slate-600 italic text-[9px]">{isAr ? correctOpt?.explanationAr : correctOpt?.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="page-break" />

      {/* PILLAR V: Global Sales & Marketing Mastery Playbook */}
      <div className="space-y-6">
        <h2 className="text-base font-black uppercase tracking-wider text-slate-950 border-b-2 border-slate-900 pb-1">
          {isAr
            ? 'الفصل الخامس: الدستور العالمي الموحد للتسويق والمبيعات (الأدلة والأطر التنفيذية)'
            : 'Pillar V: Unified Global Sales & Marketing Mastery Playbook'}
        </h2>

        {/* 5-Stage Pipeline */}
        <div className="grid grid-cols-5 gap-2">
          {unifiedRevenuePipeline.map((st) => (
            <div key={st.stage} className="border border-slate-300 rounded-lg p-2.5 bg-slate-50 text-[10px] space-y-1 break-inside-avoid">
              <span className="font-bold text-blue-700 block">
                {st.stage}. {isAr ? st.titleAr : st.title}
              </span>
              <span className="text-[9px] font-mono text-slate-600 block">{isAr ? st.expertsAr : st.experts}</span>
              <p className="text-slate-800">{isAr ? st.mechanismAr : st.mechanism}</p>
            </div>
          ))}
        </div>

        {/* Global Marketing & Enterprise Sales Masters */}
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase text-slate-900">
            {isAr ? 'أعظم خبراء التسويق والمبيعات المؤسسية في العالم:' : 'World-Class Marketing & Enterprise Sales Doctrines:'}
          </h3>
          {[...globalMarketingMasters, ...enterpriseSalesMasters].map((master) => (
            <div key={master.id} className="border border-slate-200 rounded-xl p-3 bg-white space-y-1.5 break-inside-avoid">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1">
                <span className="font-black text-slate-900 text-xs">{isAr ? master.expertAr : master.expert}</span>
                <span className="text-[10px] font-mono text-blue-700 font-bold">
                  {isAr ? master.evidenceMetricAr : master.evidenceMetric}
                </span>
              </div>
              <p className="text-[10px] text-slate-700 font-semibold">{isAr ? master.coreDoctrineAr : master.coreDoctrine}</p>
              <ul className="list-disc ps-4 text-[10px] text-slate-700 space-y-0.5">
                {(isAr ? master.tacticalRulesAr : master.tacticalRules).map((rule, idx) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Schwartz 5 Awareness & 5 Sophistication */}
        <div className="grid grid-cols-2 gap-3 break-inside-avoid">
          <div className="border border-slate-200 rounded-xl p-3 space-y-1.5">
            <h4 className="font-bold text-xs text-slate-900">
              {isAr ? 'مستويات وعي شوارتز الخمسة:' : 'Schwartz 5 Awareness Levels:'}
            </h4>
            {schwartzAwarenessLevels.map((lv) => (
              <div key={lv.level} className="text-[10px] border-b border-slate-100 pb-1">
                <strong className="text-blue-800">{isAr ? lv.nameAr : lv.name}:</strong> {isAr ? lv.headlineRuleAr : lv.headlineRule}
              </div>
            ))}
          </div>
          <div className="border border-slate-200 rounded-xl p-3 space-y-1.5">
            <h4 className="font-bold text-xs text-slate-900">
              {isAr ? 'مراحل نضج السوق الخمس:' : 'Schwartz 5 Sophistication Stages:'}
            </h4>
            {schwartzSophisticationStages.map((sg) => (
              <div key={sg.stage} className="text-[10px] border-b border-slate-100 pb-1">
                <strong className="text-amber-800">{isAr ? sg.nameAr : sg.name}:</strong> {isAr ? sg.copyMandateAr : sg.copyMandate}
              </div>
            ))}
          </div>
        </div>

        {/* Hybrid Execution Script */}
        <div className="space-y-2 break-inside-avoid">
          <h4 className="font-bold text-xs text-slate-900">
            {isAr ? 'السكريبت التكتيكي المدمج (بلفورت + ساندلر + فوس + JOLT):' : 'Hybrid Execution Script (Belfort + Sandler + Voss + JOLT):'}
          </h4>
          {hybridExecutionScript.map((phase) => (
            <div key={phase.id} className="border border-slate-200 rounded-lg p-2.5 space-y-1 bg-slate-50 text-[10px]">
              <span className="font-bold text-blue-800 block">{isAr ? phase.titleAr : phase.title}</span>
              {phase.lines.map((ln, idx) => (
                <p key={idx} className="text-slate-800">
                  <strong>{ln.speaker}:</strong> {isAr ? ln.textAr : ln.text}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Practice Regimen, Selection Matrix, PDCA */}
        <div className="space-y-3 break-inside-avoid">
          <h4 className="font-bold text-xs text-slate-900">
            {isAr ? 'نظام التدريب اليومي (60 دقيقة) ومصفوفة الاختيار ودورة PDCA:' : 'Daily 60-Min Regimen, Selection Matrix & Weekly PDCA Audit:'}
          </h4>
          <div className="grid grid-cols-4 gap-2">
            {dailyPracticeRegimen.map((blk) => (
              <div key={blk.id} className="border border-slate-200 rounded p-2 text-[9px] bg-white">
                <strong className="text-blue-700 block">{blk.timeRange} · {isAr ? blk.drillNameAr : blk.drillName}</strong>
                <p className="text-slate-700 mt-0.5">{isAr ? blk.executionRuleAr : blk.executionRule}</p>
              </div>
            ))}
          </div>
          <div className="space-y-1">
            {strategicSelectionMatrix.map((row, idx) => (
              <div key={idx} className="border border-slate-200 rounded p-2 text-[9px] grid grid-cols-3 gap-2">
                <strong className="text-slate-900">{isAr ? row.scenarioAr : row.scenario}</strong>
                <span className="text-emerald-900">{isAr ? row.primaryStackAr : row.primaryStack}</span>
                <span className="text-rose-900">{isAr ? row.whatNotToDoAr : row.whatNotToDo}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {weeklyPdcaChecklist.map((step) => (
              <div key={step.phase} className="border border-slate-200 rounded p-2 text-[9px] bg-slate-50">
                <strong className="text-slate-900 block">{isAr ? step.phaseAr : step.phase}</strong>
                {(isAr ? step.auditQuestionsAr : step.auditQuestions).map((q, qi) => (
                  <p key={qi} className="text-slate-700 mt-0.5">• {q}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="page-break" />

      {/* PILLAR VI: Revenue Architecture, Gong Labs, Growth Loops & Training Science */}
      <div className="space-y-5">
        <h2 className="text-base font-black uppercase tracking-wider text-slate-950 border-b-2 border-slate-900 pb-1">
          {isAr
            ? 'الفصل السادس: هندسة العوائد (Bowtie وSPICED) وأبحاث Gong وحلقات النمو وعلم التدريب'
            : 'Pillar VI: Bowtie Revenue Architecture, Gong Labs, Growth Loops & Training Science'}
        </h2>

        {/* Bowtie & SPICED */}
        <div className="grid grid-cols-3 gap-2 break-inside-avoid">
          {bowtieStages.map((bt) => (
            <div key={bt.id} className="border border-slate-200 rounded-lg p-2 bg-slate-50 text-[9.5px] space-y-0.5">
              <strong className="text-blue-800 block">{bt.step} · {isAr ? bt.nameAr : bt.name}</strong>
              <span className="font-mono text-emerald-800 block">{isAr ? bt.metricAr : bt.metric}</span>
              <p className="text-slate-700">{isAr ? bt.playbookAr : bt.playbook}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-2 break-inside-avoid">
          {spicedFramework.map((sp) => (
            <div key={sp.letter} className="border border-slate-200 rounded-lg p-2 bg-white text-[9.5px]">
              <strong className="text-blue-700 block">{sp.letter} — {isAr ? sp.nameAr : sp.name}</strong>
              <p className="text-slate-700 mt-0.5">{isAr ? sp.focusAr : sp.focus}</p>
            </div>
          ))}
        </div>

        {/* Gong Labs + Miller Heiman + Growth Loops */}
        <div className="grid grid-cols-2 gap-3 break-inside-avoid">
          <div className="border border-slate-200 rounded-xl p-3 space-y-1.5">
            <h4 className="font-bold text-xs text-slate-900">
              {isAr ? 'أبحاث Gong Labs التجريبية (+519,000 مكالمة):' : 'Gong Labs Discovery Benchmarks (519K+ Calls):'}
            </h4>
            {gongLabsBenchmarks.map((g) => (
              <p key={g.id} className="text-[9.5px] text-slate-700">
                <strong className="text-blue-800">{g.metric}:</strong> {isAr ? g.optimalValueAr : g.optimalValue} — {isAr ? g.actionableRuleAr : g.actionableRule}
              </p>
            ))}
          </div>

          <div className="border border-slate-200 rounded-xl p-3 space-y-1.5">
            <h4 className="font-bold text-xs text-slate-900">
              {isAr ? 'المؤثرون الأربعة (Miller Heiman) وحلقات النمو (Reforge):' : 'Miller Heiman Buying Influences & Reforge Loops:'}
            </h4>
            {millerHeimanInfluences.map((inf, idx) => (
              <p key={idx} className="text-[9.5px] text-slate-700">
                <strong className="text-slate-900">{isAr ? inf.roleAr : inf.role}:</strong> {isAr ? inf.vetoPowerAr : inf.vetoPower}
              </p>
            ))}
            {growthLoopSystems.map((lp) => (
              <p key={lp.id} className="text-[9.5px] text-emerald-900">
                <strong>{isAr ? lp.nameAr : lp.name}:</strong> {isAr ? lp.retentionLeverAr : lp.retentionLever}
              </p>
            ))}
          </div>
        </div>

        {/* Training Science & 12 Competencies */}
        <div className="grid grid-cols-2 gap-3 break-inside-avoid">
          {eliteTrainingScience.map((tr) => (
            <div key={tr.id} className="border border-slate-200 rounded-xl p-3 bg-slate-50 text-[9.5px] space-y-1">
              <strong className="text-blue-800 block">{isAr ? tr.frameworkAr : tr.framework}</strong>
              <span className="font-mono text-emerald-800 block">{isAr ? tr.evidenceStatAr : tr.evidenceStat}</span>
              <p className="text-slate-700">{isAr ? tr.summaryAr : tr.summary}</p>
            </div>
          ))}
        </div>

        <div className="border border-slate-200 rounded-xl p-3 break-inside-avoid">
          <h4 className="font-bold text-xs text-slate-900 mb-2">
            {isAr ? 'مصفوفة الكفاءات الـ 12 في المبيعات والتسويق والتدريب:' : 'All 12 Core Sales, Marketing & Training Competencies:'}
          </h4>
          <div className="grid grid-cols-3 gap-2 text-[9px]">
            {competencyMatrix.map((c) => (
              <div key={c.id} className="border border-slate-200 rounded p-1.5 bg-white">
                <strong className="text-slate-900 block">{isAr ? c.skillNameAr : c.skillName}</strong>
                <span className="text-slate-600">{isAr ? c.masteryIndicatorAr : c.masteryIndicator}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="page-break" />

      {/* PILLAR VII-A: London Keynote Explained Simply (All 11 Chapters) */}
      <div className="space-y-4">
        <div className="border-b-2 border-slate-900 pb-2">
          <h2 className="text-base font-black uppercase tracking-wider text-slate-950">
            {isAr
              ? 'الفصل السابع (أ): الشرح التعليمي المبسّط لمحاضرة جوردان بلفورت في لندن (11 فصلاً)'
              : 'Pillar VII-A: Jordan Belfort London Keynote — Explained Study Guide (11 Chapters)'}
          </h2>
          <p className="text-[10px] text-slate-600 mt-0.5">
            {isAr
              ? 'كل قصة وتشبيه وقاعدة نفسية وحيلة إقناع مشروحة ببساطة مع خطأ الهواة مقابل الحل السيادي.'
              : 'Every story, metaphor, objection mechanic, and closing law taught cleanly chapter by chapter.'}
          </p>
        </div>

        <div className="space-y-3">
          {londonKeynoteStudyGuideData.map((guide) => (
            <div key={guide.chapterId} className="border border-slate-300 rounded-xl p-3 bg-white break-inside-avoid space-y-1.5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                <strong className="text-[11px] text-slate-950">
                  #{guide.number} · {isAr ? guide.titleAr : guide.title}
                </strong>
                <span className="text-[9.5px] font-mono text-blue-700 tabular-nums">{guide.timeRange}</span>
              </div>
              <p className="text-[10px] text-slate-800">{isAr ? guide.simpleSummaryAr : guide.simpleSummary}</p>
              <p className="text-[9.5px] text-amber-900 bg-amber-50/70 p-1.5 rounded">
                <strong>{isAr ? guide.storyAnalogyTitleAr : guide.storyAnalogyTitle}: </strong>
                {isAr ? guide.storyAnalogyBodyAr : guide.storyAnalogyBody}
              </p>
              <div className="grid grid-cols-2 gap-2 text-[9px]">
                <div className="bg-rose-50/70 p-1.5 rounded text-rose-950">
                  <strong>{isAr ? 'خطأ الهواة ❌: ' : 'Mistake ❌: '}</strong>
                  {isAr ? guide.amateurMistakeAr : guide.amateurMistake}
                </div>
                <div className="bg-emerald-50/70 p-1.5 rounded text-emerald-950">
                  <strong>{isAr ? 'الحل السيادي ✅: ' : 'Sovereign Fix ✅: '}</strong>
                  {isAr ? guide.sovereignFixAr : guide.sovereignFix}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-break" />

      {/* PILLAR VII-B: Complete 100% Verbatim Video Transcript Appendix */}
      <div className="space-y-4">
        <div className="border-b-2 border-slate-900 pb-2">
          <h2 className="text-base font-black uppercase tracking-wider text-slate-950">
            {isAr
              ? `الفصل السابع (ب): التفريغ النصي الكامل بنسبة 100% للمحاضرة (${transcriptMetadata.totalSegments} مقطع زمني)`
              : `Pillar VII-B: Complete 100% Verbatim Video Transcript (${transcriptMetadata.totalSegments} Segments)`}
          </h2>
          <p className="text-[10px] text-slate-600 mt-0.5">
            {isAr ? transcriptMetadata.speakerAr : transcriptMetadata.speaker} · {transcriptMetadata.durationLabel} ·{' '}
            {isAr ? transcriptMetadata.fidelityNoteAr : transcriptMetadata.fidelityNoteEn}
          </p>
        </div>

        <div className="space-y-5">
          {fullTranscriptChapters.map((ch) => (
            <div key={ch.id} className="space-y-1.5 border border-slate-200 rounded-xl p-3 bg-white">
              <div className="border-b border-slate-200 pb-1.5">
                <span className="text-[10px] font-mono font-bold text-blue-700 tabular-nums">
                  #{ch.number} · {ch.timeRange} · ({ch.lines.length} lines)
                </span>
                <h3 className="text-xs font-black text-slate-900">{isAr ? ch.titleAr : ch.title}</h3>
                <p className="text-[10px] text-emerald-900 italic">{isAr ? ch.keyTakeawayAr : ch.keyTakeaway}</p>
              </div>
              <div className="space-y-0.5 text-[9.5px] leading-snug text-slate-800 columns-1 sm:columns-2 gap-4">
                {ch.lines.map((ln, idx) => (
                  <div key={`${ch.id}-${idx}`} className="break-inside-avoid">
                    <span className="font-mono text-blue-700 font-semibold tabular-nums me-1.5">[{ln.timestamp}]</span>
                    <span>{ln.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-break" />

      {/* PILLAR VIII: Hormozi 12-Part Academy, 7 Pro Tools, Moaaz 403M Exit & 4 Venture OS */}
      <div className="space-y-4">
        <div className="border-b-2 border-slate-900 pb-2">
          <h2 className="text-base font-black uppercase tracking-wider text-slate-950">
            {isAr
              ? 'الفصل الثامن: موسوعة هورموزي الكاملة (12 جزءاً) + الأدوات الـ 7 + سبورة الـ 403M والمشاريع الـ 4'
              : 'Pillar VIII: Hormozi 12-Part Encyclopedia, 7 Pro Tools, Moaaz 403M Exit & 4 Venture OS'}
          </h2>
          <p className="text-[10px] text-slate-600 mt-0.5">
            {isAr
              ? 'ملخص شامل لأجزاء الموسوعة الاثني عشر، الوصايا العشر، مسار الـ 403 مليون جنيه، ومنظومات المشاريع الأربعة.'
              : 'Complete reference across the 12-part Hormozi system, 10 laws, Moaaz 2026–2031 trajectory, and the 4 venture playbooks.'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 text-[9px] break-inside-avoid">
          {hubPartsCatalog.map((p) => (
            <div key={p.id} className="border border-slate-200 rounded p-2 bg-white">
              <strong className="text-blue-800 block">
                #{p.id} · {isAr ? p.titleAr : p.titleEn}
              </strong>
              <span className="text-slate-600">{isAr ? p.descAr : p.descEn}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 text-[9px] break-inside-avoid">
          {part12Commandments.map((cmd, idx) => (
            <div key={idx} className="border border-slate-200 rounded p-2 bg-amber-50/50">
              <strong className="text-slate-900 block">
                {cmd.lawNum} · {isAr ? cmd.titleAr : cmd.titleEn}
              </strong>
              <span className="text-slate-700">{isAr ? cmd.bodyAr : cmd.bodyEn}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 text-[9px] break-inside-avoid">
          {empireFourProjects.map((ep) => (
            <div key={ep.id} className="border border-slate-200 rounded p-2 bg-slate-50">
              <strong className="text-emerald-800 block">
                {isAr ? ep.nameAr : ep.nameEn} ({isAr ? ep.ticketAr : ep.ticketEn})
              </strong>
              <span className="text-slate-700">{isAr ? ep.summaryAr : ep.summaryEn}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-2 text-[8.5px] break-inside-avoid">
          {moaazWhiteboardTimeline.map((st) => (
            <div key={st.year} className="border border-slate-300 rounded p-2 bg-white">
              <strong className="text-blue-800 font-mono block">{st.year}</strong>
              <span className="font-mono font-bold text-emerald-700 block">{st.rev}</span>
              <span className="text-slate-600 block">{isAr ? st.headlineAr : st.headlineEn}</span>
            </div>
          ))}
        </div>

        <div className="border border-slate-200 rounded p-2 bg-slate-50 text-[8.5px] break-inside-avoid">
          <strong className="text-slate-900 block mb-1">
            {isAr ? 'القواعد التنفيذية العشر الأبدية (Infographic Laws):' : '10 Eternal Execution Laws:'}
          </strong>
          <div className="grid grid-cols-2 gap-1">
            {animeTenCommandments.map((c) => (
              <div key={c.num} className="text-slate-700">{isAr ? c.ar : c.en}</div>
            ))}
          </div>
        </div>
      </div>

      {/* PILLAR: Alex Hormozi Complete 6-Book Library Summary */}
      <div className="space-y-4">
        <h2 className="text-base font-black uppercase tracking-wider text-slate-950 border-b-2 border-slate-900 pb-1">
          {isAr
            ? 'مكتبة كتب أليكس هورموزي الكاملة (6 مجلدات والـ 12 دليلاً وخارطة 0–9)'
            : 'Alex Hormozi Complete 6-Book Library & 12 Playbooks Synthesis'}
        </h2>
        <div className="grid grid-cols-2 gap-3 text-[9.5px]">
          {HORMOZI_BOOKS_LIBRARY.map((book) => (
            <div key={book.id} className="border border-slate-300 rounded-lg p-3 bg-white break-inside-avoid space-y-1.5">
              <strong className="text-blue-800 block">
                {book.orderNum} · {isAr ? book.tabLabelAr : book.tabLabelEn} ({book.yearLabel})
              </strong>
              <p className="text-slate-700 italic">{isAr ? book.northStarAr : book.northStarEn}</p>
              <ul className="list-disc ps-4 text-slate-600 space-y-0.5">
                {book.pillars.slice(0, 3).map((p) => (
                  <li key={p.id}>{isAr ? p.titleAr : p.titleEn}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* PILLAR: Alex Hormozi Video Vault, Startup Plans & Scaling Playbooks */}
      <div className="space-y-4">
        <h2 className="text-base font-black uppercase tracking-wider text-slate-950 border-b-2 border-slate-900 pb-1">
          {isAr
            ? 'موسوعة فيديوهات أليكس هورموزي (2026–2027)، خطط البداية من الصفر والتوسع ودليل Rainmaker'
            : 'Alex Hormozi Video Vault, Zero-to-One Startup Plans, Bottleneck Scaling & Rainmaker'}
        </h2>
        <div className="grid grid-cols-2 gap-3 text-[9.5px]">
          {HORMOZI_VIDEOS_VAULT.map((sec) => (
            <div key={sec.id} className="border border-slate-300 rounded-lg p-3 bg-white break-inside-avoid space-y-1.5">
              <strong className="text-blue-800 block">
                {sec.orderNum} · {isAr ? sec.tabLabelAr : sec.tabLabelEn}
              </strong>
              <p className="text-slate-700 italic">{isAr ? sec.northStarAr : sec.northStarEn}</p>
              <ul className="list-disc ps-4 text-slate-600 space-y-0.5">
                {sec.pillars.map((p) => (
                  <li key={p.id}>{isAr ? p.titleAr : p.titleEn}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* PILLAR: Ads Legendary & Marketing Direct Response Encyclopedia (Moaaz OS) */}
      <div className="space-y-4">
        <h2 className="text-base font-black uppercase tracking-wider text-slate-950 border-b-2 border-slate-900 pb-1">
          {isAr
            ? 'موسوعة الإعلانات والتسويق الأسطورية (Ads Legendary — Moaaz OS): خط الإنتاج الـ 12 وبوابات الجودة والـ 40 كتاباً'
            : 'Ads Legendary & Direct-Response Marketing Encyclopedia (Moaaz OS) — 12-Stage Pipeline, 8 Gates & 40 Bibles'}
        </h2>

        {/* 12-Stage Pipeline Summary */}
        <div className="border border-slate-300 rounded-lg p-3 bg-white break-inside-avoid space-y-2 text-[9.5px]">
          <strong className="text-blue-900 block font-bold text-xs">
            {isAr ? '1. خط الإنتاج الإعلاني (12 مرحلة من البحث حتى التحجيم):' : '1. The 12-Stage Creative & Paid Ads Engine:'}
          </strong>
          <div className="grid grid-cols-3 gap-2">
            {PIPELINE_12_STAGES.map((st) => (
              <div key={st.stage} className="border border-slate-200 p-1.5 rounded">
                <span className="font-bold text-slate-900 block">
                  Stage {st.stage}: {isAr ? st.nameAr : st.nameEn} ({st.timeBox})
                </span>
                <p className="text-slate-600 text-[8.5px]">{isAr ? st.objectiveAr : st.objectiveEn}</p>
                <span className="text-amber-800 font-mono text-[8px] block">
                  Artifact: {st.keyArtifact}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 8 Pre-Spend QC Gates */}
        <div className="border border-slate-300 rounded-lg p-3 bg-white break-inside-avoid space-y-2 text-[9.5px]">
          <strong className="text-rose-900 block font-bold text-xs">
            {isAr ? '2. بوابات الجودة الثمانية الصارمة قبل الإنفاق (8/8 Pre-Spend QC Gates):' : '2. 8/8 Pre-Spend Direct Response QC Gates:'}
          </strong>
          <div className="grid grid-cols-2 gap-2">
            {AD_QC_8_GATES.map((gt) => (
              <div key={gt.gateNum} className="border border-slate-200 p-1.5 rounded space-y-1">
                <span className="font-bold text-slate-900 block">
                  Gate {gt.gateNum}: {isAr ? gt.nameAr : gt.nameEn}
                </span>
                <p className="text-emerald-800 text-[8.5px]">
                  <strong>Pass:</strong> {isAr ? gt.passConditionAr : gt.passConditionEn}
                </p>
                <p className="text-rose-800 text-[8.5px]">
                  <strong>Fail:</strong> {isAr ? gt.failConditionAr : gt.failConditionEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 40 Books Distilled */}
        <div className="border border-slate-300 rounded-lg p-3 bg-white break-inside-avoid space-y-2 text-[9.5px]">
          <strong className="text-amber-900 block font-bold text-xs">
            {isAr ? '3. فهرس الزتونة — مصفوفة الـ 40 كتاباً التأسيسية للتسويق والبيع والإعلان والتأثير البصري:' : '3. The 40 Distilled Bibles (Advertising, Marketing, Sales & Visual Mechanics):'}
          </strong>
          <div className="grid grid-cols-4 gap-1.5 text-[8.5px]">
            {DISTILLED_40_BOOKS.map((bk) => (
              <div key={bk.id} className="border border-slate-200 p-1 rounded">
                <span className="font-bold text-slate-900 block">
                  #{bk.number}: {isAr ? bk.titleAr : bk.titleEn}
                </span>
                <span className="text-slate-500 block text-[7.5px]">{isAr ? bk.authorAr : bk.authorEn} ({bk.category})</span>
                <p className="text-blue-900 font-semibold">{isAr ? bk.essenceSummaryAr : bk.essenceSummaryEn}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 10 Dissected Ads & Localized Blueprints */}
        <div className="grid grid-cols-2 gap-3 text-[9.5px]">
          <div className="border border-slate-300 rounded-lg p-3 bg-white break-inside-avoid space-y-1.5">
            <strong className="text-blue-900 block font-bold text-xs">
              {isAr ? '4. تشريح التحف الإعلانية العشر الخالدة:' : '4. 10 Dissected Legendary Campaigns:'}
            </strong>
            <ul className="list-disc ps-4 text-slate-700 space-y-0.5 text-[8.5px]">
              {DISSECTED_10_LEGENDARY_ADS.map((ad) => (
                <li key={ad.id}>
                  <strong>{ad.brand} ({ad.year}):</strong> {isAr ? ad.coreMechanismAr : ad.coreMechanismEn}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-slate-300 rounded-lg p-3 bg-white break-inside-avoid space-y-1.5">
            <strong className="text-emerald-900 block font-bold text-xs">
              {isAr ? '5. نماذج الكاش السريع في السوق المصري والخليجي:' : '5. MENA Direct-Response Fast-Cash Blueprints:'}
            </strong>
            <ul className="list-disc ps-4 text-slate-700 space-y-0.5 text-[8.5px]">
              {LOCALIZED_6_FAST_CASH_BLUEPRINTS.map((bp) => (
                <li key={bp.id}>
                  <strong>{isAr ? bp.nicheAr : bp.nicheEn} ({bp.marketScope}):</strong> {bp.hookAngleAr}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 6. Viral Flywheel & 12 Hook Archetypes */}
        <div className="border border-slate-300 rounded-lg p-3 bg-white break-inside-avoid space-y-2 text-[9.5px]">
          <strong className="text-blue-900 block font-bold text-xs">
            {isAr
              ? '6. محرك الفيروسية وتحويل الانتباه لكاش + خطافات مصر والخليج الـ 12:'
              : '6. Viral Organic-to-Paid Flywheel & 12 Battle-Tested Hook Archetypes:'}
          </strong>
          <div className="grid grid-cols-3 gap-2">
            {VIRAL_FLYWHEEL_LAWS.map((vf) => (
              <div key={vf.id} className="border border-slate-200 p-1.5 rounded">
                <span className="font-bold text-slate-900 block text-[8.5px]">
                  {vf.number}. {isAr ? vf.titleAr : vf.titleEn}
                </span>
                <p className="text-slate-600 text-[8px]">{vf.egyptGulfExecutionAr}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-200 text-[8px]">
            {VIRAL_HOOK_ARCHETYPES.map((vh) => (
              <div key={vh.id} className="border border-slate-200 p-1 rounded">
                <strong className="text-slate-900">
                  #{vh.number} {isAr ? vh.nameAr : vh.nameEn}:
                </strong>{' '}
                <span className="text-slate-700">{isAr ? vh.egyptTemplateAr : vh.englishTemplateEn}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Print Footer */}
      <div className="border-t-2 border-slate-900 pt-4 text-center text-[10px] font-mono text-slate-600">
        <p>
          {isAr
            ? `${BRAND_CORE.brandAr} (${BRAND_CORE.brandEn}) • تغطية 100% للمنهج والتفريغ النصي الكامل ودستور المبيعات والتسويق العالمي`
            : `${BRAND_CORE.brandEn.toUpperCase()} • 100% VERBATIM TRANSCRIPT & GLOBAL SALES/MARKETING MASTERY ARCHIVE`}
        </p>
      </div>
    </div>
  );
};

export default PrintPdfView;
