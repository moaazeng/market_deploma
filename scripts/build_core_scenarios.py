# -*- coding: utf-8 -*-
import json
import os
import sys

# Import all 8 core modules
from data_curriculum import CURRICULUM_SCENARIOS
from data_transcript import TRANSCRIPT_SCENARIOS
from data_live_pitch import LIVE_PITCH_SCENARIOS
from data_tonalities import TONALITIES_SCENARIOS
from data_mindset import MINDSET_SCENARIOS
from data_global_playbook import GLOBAL_PLAYBOOK_SCENARIOS
from data_cultural import CULTURAL_SCENARIOS
from data_training_lab import TRAINING_LAB_SCENARIOS

CORE_MODULE_SCENARIOS = {
    "curriculum": CURRICULUM_SCENARIOS,
    "transcript": TRANSCRIPT_SCENARIOS,
    "live-pitch": LIVE_PITCH_SCENARIOS,
    "tonalities": TONALITIES_SCENARIOS,
    "mindset": MINDSET_SCENARIOS,
    "global-playbook": GLOBAL_PLAYBOOK_SCENARIOS,
    "cultural": CULTURAL_SCENARIOS,
    "training-lab": TRAINING_LAB_SCENARIOS,
}

total_scenarios = sum(len(sc) for sc in CORE_MODULE_SCENARIOS.values())
print(f"Loaded {len(CORE_MODULE_SCENARIOS)} core modules with {total_scenarios} scenarios.")

for mod, sc_list in CORE_MODULE_SCENARIOS.items():
    if len(sc_list) != 6:
        print(f"ERROR: Module {mod} has {len(sc_list)} scenarios instead of 6!")
        sys.exit(1)
    for sc in sc_list:
        if len(sc["options"]) != 4:
            print(f"ERROR: Scenario {sc['id']} has {len(sc['options'])} options instead of 4!")
            sys.exit(1)
        correct_count = sum(1 for o in sc["options"] if o["isCorrect"])
        if correct_count != 1:
            print(f"ERROR: Scenario {sc['id']} has {correct_count} correct options instead of 1!")
            sys.exit(1)

output_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "../src/data/moduleScenariosCore.ts"))

ts_content = """import type { ModuleScenarioQuestion } from './moduleScenariosData';

export const CORE_MODULE_SCENARIOS: Record<string, ModuleScenarioQuestion[]> = """ + json.dumps(CORE_MODULE_SCENARIOS, ensure_ascii=False, indent=2) + ";\n"

with open(output_path, "w", encoding="utf-8") as f:
    f.write(ts_content)

print(f"Successfully generated {output_path} ({os.path.getsize(output_path)} bytes)")
