import { CORE_MODULE_SCENARIOS } from './moduleScenariosCore';
import { ADVANCED_MODULE_SCENARIOS } from './moduleScenariosAdvanced';
import { ADS_LEGENDARY_SCENARIOS } from './moduleScenariosAdsLegendary';

export interface ScenarioOption {
  id: string;
  textEn: string;
  textAr: string;
  isCorrect: boolean;
  winnerRationaleEn: string;
  winnerRationaleAr: string;
  amateurFlawEn: string;
  amateurFlawAr: string;
  principleEn: string;
  principleAr: string;
  psychologicalFlawTagEn?: string;
  psychologicalFlawTagAr?: string;
  psychologicalFlawDeepEn?: string;
  psychologicalFlawDeepAr?: string;
}

export interface ModuleScenarioQuestion {
  id: string;
  moduleId: string;
  titleEn: string;
  titleAr: string;
  dealContextEn: string;
  dealContextAr: string;
  scenarioEn: string;
  scenarioAr: string;
  questionEn: string;
  questionAr: string;
  options: ScenarioOption[];
  isRealDeal?: boolean;
  realDealEntityEn?: string;
  realDealEntityAr?: string;
}

export const MODULE_BATTLE_SCENARIOS: Record<string, ModuleScenarioQuestion[]> = {
  ...CORE_MODULE_SCENARIOS,
  ...ADVANCED_MODULE_SCENARIOS,
  ...ADS_LEGENDARY_SCENARIOS,
};

export function getScenariosForModule(moduleId: string): ModuleScenarioQuestion[] {
  const list = MODULE_BATTLE_SCENARIOS[moduleId];
  if (list && list.length > 0) {
    return list;
  }
  return MODULE_BATTLE_SCENARIOS.curriculum || [];
}
