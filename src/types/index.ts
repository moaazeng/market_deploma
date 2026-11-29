export type Language = 'en' | 'ar';

export interface WorldMaster {
  name: string;
  nameAr: string;
  role: string;
  roleAr: string;
  sourceWork?: string;
  sourceWorkAr?: string;
  quote: string;
  quoteAr: string;
  synthesis: string;
  synthesisAr: string;
  actionableDrill: string;
  actionableDrillAr: string;
}

export interface CurriculumTopic {
  id: string;
  title: string;
  titleAr: string;
  videoTimestamp?: string;
  summary: string;
  summaryAr: string;
  deepExplanation: string;
  deepExplanationAr: string;
  keyInsights: string[];
  keyInsightsAr: string[];
  top3Masters: [WorldMaster, WorldMaster, WorldMaster];
  interviewApplication: string;
  interviewApplicationAr: string;
  verbatimScript?: string;
  verbatimScriptAr?: string;
}

export interface CurriculumModule {
  id: string;
  number: number;
  title: string;
  titleAr: string;
  tagline: string;
  taglineAr: string;
  description: string;
  descriptionAr: string;
  iconName: string;
  videoTimestamp?: string;
  topics: CurriculumTopic[];
}

export interface Tonality {
  id: string;
  number: number;
  name: string;
  nameAr: string;
  acousticProfile: string;
  acousticProfileAr: string;
  subconsciousMessage: string;
  subconsciousMessageAr: string;
  whenToUse: string;
  whenToUseAr: string;
  exampleScript: string;
  exampleScriptAr: string;
  videoReference: string;
  pitchFrequency: 'low' | 'mid' | 'whisper-power' | 'rising-inflection' | 'assertive';
}

export interface SafeCrackingNumber {
  number: number;
  name: string;
  nameAr: string;
  concept: string;
  conceptAr: string;
  howToAchieve10: string;
  howToAchieve10Ar: string;
  dangerSign: string;
  dangerSignAr: string;
  expertInsight: string;
  expertInsightAr: string;
}

export interface Flashcard {
  id: string;
  category:
    | 'straight-line'
    | 'tonality'
    | 'psychology'
    | 'egyptian-market'
    | 'interview-defense'
    | 'marketing-growth'
    | 'enterprise-closer';
  categoryTitle: string;
  categoryTitleAr: string;
  question: string;
  questionAr: string;
  coreAnswer: string;
  coreAnswerAr: string;
  proTip: string;
  proTipAr: string;
  worldMasterPerspective: string;
  worldMasterPerspectiveAr: string;
}

export interface ExamQuestion {
  id: string;
  question: string;
  questionAr: string;
  category: string;
  categoryAr: string;
  scenario: string;
  scenarioAr: string;
  options: {
    text: string;
    textAr: string;
    isCorrect: boolean;
    explanation: string;
    explanationAr: string;
  }[];
}

export interface CulturalDealComparison {
  id: string;
  scenarioName: string;
  scenarioNameAr: string;
  internationalApproach: {
    mindset: string;
    mindsetAr: string;
    openingLine: string;
    openingLineAr: string;
    objectionHandling: string;
    objectionHandlingAr: string;
    closingMechanism: string;
    closingMechanismAr: string;
    criticalRule: string;
    criticalRuleAr: string;
  };
  egyptianApproach: {
    mindset: string;
    mindsetAr: string;
    openingLine: string;
    openingLineAr: string;
    objectionHandling: string;
    objectionHandlingAr: string;
    closingMechanism: string;
    closingMechanismAr: string;
    criticalRule: string;
    criticalRuleAr: string;
  };
}

export interface TranscriptLine {
  timestamp: string;
  text: string;
}

export interface TranscriptChapter {
  id: string;
  number: number;
  timeRange: string;
  title: string;
  titleAr: string;
  keyTakeaway: string;
  keyTakeawayAr: string;
  lines: TranscriptLine[];
}

export interface KeynoteConceptLesson {
  title: string;
  titleAr: string;
  explanation: string;
  explanationAr: string;
  practicalExample: string;
  practicalExampleAr: string;
}

export interface KeynoteQuickCheck {
  question: string;
  questionAr: string;
  options: string[];
  optionsAr: string[];
  correctIndex: number;
  whyCorrect: string;
  whyCorrectAr: string;
}

export interface LondonChapterStudyGuide {
  chapterId: string;
  number: number;
  timeRange: string;
  title: string;
  titleAr: string;
  headlineHook: string;
  headlineHookAr: string;
  simpleSummary: string;
  simpleSummaryAr: string;
  storyAnalogyTitle: string;
  storyAnalogyTitleAr: string;
  storyAnalogyBody: string;
  storyAnalogyBodyAr: string;
  coreLessons: KeynoteConceptLesson[];
  amateurMistake: string;
  amateurMistakeAr: string;
  sovereignFix: string;
  sovereignFixAr: string;
  interviewTakeaway: string;
  interviewTakeawayAr: string;
  quickCheck: KeynoteQuickCheck;
}

