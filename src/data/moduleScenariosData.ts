import { CORE_MODULE_SCENARIOS } from './moduleScenariosCore';
import { ADVANCED_MODULE_SCENARIOS } from './moduleScenariosAdvanced';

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
}

export const MODULE_BATTLE_SCENARIOS: Record<string, ModuleScenarioQuestion[]> = {
  ...CORE_MODULE_SCENARIOS,
  ...ADVANCED_MODULE_SCENARIOS,
};

export function getScenariosForModule(moduleId: string): ModuleScenarioQuestion[] {
  const list = MODULE_BATTLE_SCENARIOS[moduleId];
  if (list && list.length > 0) {
    return list;
  }
  return MODULE_BATTLE_SCENARIOS.curriculum || [];
}
