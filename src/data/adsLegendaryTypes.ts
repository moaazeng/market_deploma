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

export interface ViralFlywheelLaw {
  id: string;
  number: string;
  sourceFrameworkEn: string;
  sourceFrameworkAr: string;
  titleEn: string;
  titleAr: string;
  ruleEn: string;
  ruleAr: string;
  formulaEn: string;
  formulaAr: string;
  egyptGulfExecutionAr: string;
  targetMetricAr: string;
}

export interface ViralHookArchetype {
  id: string;
  number: number;
  category: 'shock' | 'contrarian' | 'cash' | 'proof' | 'story' | 'debate';
  nameEn: string;
  nameAr: string;
  mechanismEn: string;
  mechanismAr: string;
  visualFrame0Ar: string;
  visualFrame0En: string;
  egyptTemplateAr: string;
  gulfTemplateAr: string;
  englishTemplateEn: string;
  bestForAr: string;
}

export interface AdFactoryPreset {
  id: string;
  labelAr: string;
  labelEn: string;
  defaultMarket: 'Egypt' | 'Gulf' | 'Both';
  defaultProductAr: string;
  defaultProductEn: string;
  defaultPainAr: string;
  defaultPainEn: string;
  defaultProofAr: string;
  defaultProofEn: string;
  defaultOfferAr: string;
  defaultOfferEn: string;
  defaultGuaranteeAr: string;
  defaultGuaranteeEn: string;
  defaultCtaAr: string;
  defaultCtaEn: string;
}

export interface SchwartzAwarenessOption {
  tier: 1 | 2 | 3 | 4 | 5;
  labelAr: string;
  labelEn: string;
  openerDirectiveAr: string;
  openerDirectiveEn: string;
}

