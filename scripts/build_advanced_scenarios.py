# -*- coding: utf-8 -*-
import os
import sys

sys.path.append(os.path.dirname(__file__))

from data_cards import CARDS_SCENARIOS
from data_exam import EXAM_SCENARIOS
from data_hormozi_academy import HORMOZI_ACADEMY_SCENARIOS
from data_hormozi_pro_tools import HORMOZI_PRO_TOOLS_SCENARIOS
from data_moaaz_ventures import MOAAZ_VENTURES_SCENARIOS
from data_simulator import SIMULATOR_SCENARIOS
from data_live_voice_studio import LIVE_VOICE_STUDIO_SCENARIOS
from data_closer_game import CLOSER_GAME_SCENARIOS

all_advanced = {
    "cards": CARDS_SCENARIOS,
    "exam": EXAM_SCENARIOS,
    "hormozi-academy": HORMOZI_ACADEMY_SCENARIOS,
    "hormozi-pro-tools": HORMOZI_PRO_TOOLS_SCENARIOS,
    "moaaz-ventures": MOAAZ_VENTURES_SCENARIOS,
    "simulator": SIMULATOR_SCENARIOS,
    "live-voice-studio": LIVE_VOICE_STUDIO_SCENARIOS,
    "closer-game": CLOSER_GAME_SCENARIOS,
}

output_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "../src/data/moduleScenariosAdvanced.ts"))

with open(output_path, "w", encoding="utf-8") as f:
    f.write("// -*- coding: utf-8 -*-\n")
    f.write("import { ModuleScenarioQuestion } from './moduleScenariosData';\n\n")
    f.write("export const ADVANCED_MODULE_SCENARIOS: Record<string, ModuleScenarioQuestion[]> = {\n")
    for mod_id, scenarios in all_advanced.items():
        f.write(f"  '{mod_id}': [\n")
        for sc in scenarios:
            f.write("    {\n")
            f.write(f"      id: {repr(sc.get('id', ''))},\n")
            f.write(f"      moduleId: {repr(sc.get('moduleId', mod_id))},\n")
            f.write(f"      titleEn: {repr(sc.get('titleEn', ''))},\n")
            f.write(f"      titleAr: {repr(sc.get('titleAr', ''))},\n")
            f.write(f"      dealContextEn: {repr(sc.get('dealContextEn', ''))},\n")
            f.write(f"      dealContextAr: {repr(sc.get('dealContextAr', ''))},\n")
            f.write(f"      isRealDeal: {str(sc.get('isRealDeal', False))},\n")
            if sc.get('isRealDeal'):
                f.write(f"      realDealEntityEn: {repr(sc.get('realDealEntityEn', ''))},\n")
                f.write(f"      realDealEntityAr: {repr(sc.get('realDealEntityAr', ''))},\n")
            f.write(f"      scenarioEn: {repr(sc.get('scenarioEn', ''))},\n")
            f.write(f"      scenarioAr: {repr(sc.get('scenarioAr', sc.get('scenarioEn', '')))} ,\n")
            f.write(f"      questionEn: {repr(sc.get('questionEn', ''))},\n")
            f.write(f"      questionAr: {repr(sc.get('questionAr', sc.get('questionEn', '')))} ,\n")
            f.write("      options: [\n")
            for opt in sc.get('options', []):
                f.write("        {\n")
                f.write(f"          id: {repr(opt.get('id', ''))},\n")
                f.write(f"          textEn: {repr(opt.get('textEn', ''))},\n")
                f.write(f"          textAr: {repr(opt.get('textAr', opt.get('textEn', '')))} ,\n")
                f.write(f"          isCorrect: {str(opt.get('isCorrect', False))},\n")
                f.write(f"          winnerRationaleEn: {repr(opt.get('winnerRationaleEn', ''))},\n")
                f.write(f"          winnerRationaleAr: {repr(opt.get('winnerRationaleAr', ''))},\n")
                f.write(f"          amateurFlawEn: {repr(opt.get('amateurFlawEn', ''))},\n")
                f.write(f"          amateurFlawAr: {repr(opt.get('amateurFlawAr', ''))},\n")
                f.write(f"          psychologicalFlawTagEn: {repr(opt.get('psychologicalFlawTagEn', ''))},\n")
                f.write(f"          psychologicalFlawTagAr: {repr(opt.get('psychologicalFlawTagAr', ''))},\n")
                f.write(f"          psychologicalFlawDeepEn: {repr(opt.get('psychologicalFlawDeepEn', ''))},\n")
                f.write(f"          psychologicalFlawDeepAr: {repr(opt.get('psychologicalFlawDeepAr', ''))},\n")
                f.write(f"          principleEn: {repr(opt.get('principleEn', ''))},\n")
                f.write(f"          principleAr: {repr(opt.get('principleAr', ''))},\n")
                f.write("        },\n")
            f.write("      ],\n")
            f.write("    },\n")
        f.write("  ],\n")
    f.write("};\n")

print(f"Successfully generated {output_path} with {sum(len(v) for v in all_advanced.values())} advanced scenarios across {len(all_advanced)} modules.")
