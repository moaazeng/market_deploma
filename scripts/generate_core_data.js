import fs from 'fs';

// Node script to generate src/data/moduleScenariosCore.ts
// Contains 48 scenarios (6 per module for modules 1-8)

import { execSync } from 'child_process';
console.log('Generating Core Module Scenarios...');
