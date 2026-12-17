export interface PipelineStage {
  stage: number;
  nameEn: string;
  nameAr: string;
  primarySkills: string[];
  timeBox: string;
  objectiveEn: string;
  objectiveAr: string;
  keyArtifact: string;
  exitGateCriteriaEn: string[];
  exitGateCriteriaAr: string[];
  egyptianGulfRuleAr: string;
}

export interface AdQCGate {
  gateNum: number;
  nameEn: string;
  nameAr: string;
  summaryEn: string;
  summaryAr: string;
  passConditionEn: string;
  passConditionAr: string;
  failConditionEn: string;
  failConditionAr: string;
  checklistItemsEn: string[];
  checklistItemsAr: string[];
  egyptGulfPitfallAr: string;
}

export interface DistilledBook {
  id: string;
  category: 'advertising' | 'marketing' | 'sales' | 'visual-engagement';
  number: number;
  titleEn: string;
  titleAr: string;
  authorEn: string;
  authorAr: string;
  year: number;
  bottleneckFixedEn: string;
  bottleneckFixedAr: string;
  essenceSummaryEn: string;
  essenceSummaryAr: string;
  coreFormulaEn: string;
  coreFormulaAr: string;
  actionableRulesEn: string[];
  actionableRulesAr: string[];
  practicalExampleEn: string;
  practicalExampleAr: string;
}

export interface AdMaster {
  id: string;
  number: number;
  nameEn: string;
  nameAr: string;
  era: string;
  signatureDoctrineEn: string;
  signatureDoctrineAr: string;
  bestVideosCount: number;
  videoPlaybookEn: string;
  videoPlaybookAr: string;
  transferableFormulaEn: string;
  transferableFormulaAr: string;
  aiEraPromptRuleAr: string;
}

export interface DissectedAd {
  id: string;
  number: number;
  campaignEn: string;
  campaignAr: string;
  brand: string;
  year: number;
  coreMechanismEn: string;
  coreMechanismAr: string;
  oneLineFormulaEn: string;
  oneLineFormulaAr: string;
  dissectionEn: string;
  dissectionAr: string;
  reportedVsProvenNote: string;
  reusablePromptSkeleton: string;
  egyptGulfAdaptationAr: string;
}

export interface LocalizedFastCashBlueprint {
  id: string;
  nicheEn: string;
  nicheAr: string;
  marketScope: 'Egypt' | 'Gulf' | 'Both';
  targetAudienceAr: string;
  merchantPsychologyAr: string;
  hookAngleAr: string;
  theOfferStackAr: string;
  colloquialScriptAr: string;
  objectionBusterAr: string;
  cashThresholdAr: string;
}
