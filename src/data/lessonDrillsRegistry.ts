import { LessonUnitBundle } from './lessonDrillsTypes';
import { CURRICULUM_DRILLS_PART_A } from './lessonDrillsCurriculumA';
import { CURRICULUM_DRILLS_PART_B } from './lessonDrillsCurriculumB';
import { HORMOZI_DRILLS_PART_A } from './lessonDrillsHormoziA';
import { HORMOZI_DRILLS_PART_B } from './lessonDrillsHormoziB';
import { HORMOZI_BOOKS_DRILLS_A } from './lessonDrillsHormoziBooksA';
import { HORMOZI_BOOKS_DRILLS_B } from './lessonDrillsHormoziBooksB';
import { HORMOZI_VIDEOS_DRILLS_A } from './lessonDrillsHormoziVideosA';
import { HORMOZI_VIDEOS_DRILLS_B } from './lessonDrillsHormoziVideosB';
import { KEYNOTE_DRILLS_PART_A } from './lessonDrillsKeynoteA';
import { KEYNOTE_DRILLS_PART_B } from './lessonDrillsKeynoteB';
import { MOAAZ_VENTURES_DRILLS } from './lessonDrillsMoaaz';
import { PITCH_STAGE_DRILLS } from './lessonDrillsPitch';
import { PLAYBOOK_DRILLS } from './lessonDrillsPlaybook';
import { PRO_TOOLS_DRILLS_A } from './lessonDrillsProToolsA';
import { PRO_TOOLS_DRILLS_B } from './lessonDrillsProToolsB';
import { VIEWS_DRILLS_A } from './lessonDrillsViewsA';
import { VIEWS_DRILLS_B } from './lessonDrillsViewsB';
import { ADS_LEGENDARY_DRILLS } from './lessonDrillsAdsLegendary';

export const LESSON_DRILLS_BY_UNIT: Record<string, LessonUnitBundle> = {
  ...HORMOZI_DRILLS_PART_A,
  ...HORMOZI_DRILLS_PART_B,
  ...HORMOZI_BOOKS_DRILLS_A,
  ...HORMOZI_BOOKS_DRILLS_B,
  ...HORMOZI_VIDEOS_DRILLS_A,
  ...HORMOZI_VIDEOS_DRILLS_B,
  ...CURRICULUM_DRILLS_PART_A,
  ...CURRICULUM_DRILLS_PART_B,
  ...KEYNOTE_DRILLS_PART_A,
  ...KEYNOTE_DRILLS_PART_B,
  ...MOAAZ_VENTURES_DRILLS,
  ...PRO_TOOLS_DRILLS_A,
  ...PRO_TOOLS_DRILLS_B,
  ...PLAYBOOK_DRILLS,
  ...PITCH_STAGE_DRILLS,
  ...VIEWS_DRILLS_A,
  ...VIEWS_DRILLS_B,
  ...ADS_LEGENDARY_DRILLS,
};

export const ALL_EXPECTED_UNIT_KEYS: readonly string[] = [
  // Hormozi Academy (13)
  'hormozi-hub',
  'hormozi-part-1',
  'hormozi-part-2',
  'hormozi-part-3',
  'hormozi-part-4',
  'hormozi-part-5',
  'hormozi-part-6',
  'hormozi-part-7',
  'hormozi-part-8',
  'hormozi-part-9',
  'hormozi-part-10',
  'hormozi-part-11',
  'hormozi-part-12',
  // Curriculum Topics (15)
  'inner-outer-game',
  'every-sale-is-the-same',
  'first-4-seconds-rule',
  'sell-me-this-pen',
  'intelligence-gathering-active-listening',
  'straight-line-transition',
  'transference-of-certainty',
  'the-three-tens-combination',
  'objections-as-smoke-screens',
  'straight-line-looping',
  'lowering-action-threshold',
  'the-pain-threshold-trigger',
  'enterprise-discovery-mapping',
  'value-anchoring-basis-points',
  'the-30-day-benchmark-trial',
  // London Keynote Chapters (11)
  'ch-1',
  'ch-2',
  'ch-3',
  'ch-4',
  'ch-5',
  'ch-6',
  'ch-7',
  'ch-8',
  'ch-9',
  'ch-10',
  'ch-11',
  // Moaaz Ventures Hubs (6)
  'moaaz-whiteboard',
  'moaaz-empire',
  'moaaz-basaer',
  'moaaz-tawfiq',
  'moaaz-iron',
  'moaaz-erpnext',
  // Hormozi Pro Tools (7)
  'protool-infographic',
  'protool-prompt-vault',
  'protool-roleplay',
  'protool-pitch-deck',
  'protool-war-room',
  'protool-tycoon',
  'protool-radar',
  // Global Playbook Sub-Tabs (5)
  'playbook-brand-pipeline',
  'playbook-offer-copy',
  'playbook-enterprise-sales',
  'playbook-drills-pdca',
  'playbook-bowtie-gong-loops',
  // Live Pitch Breakdown Stages (6)
  'pitch-stage-1',
  'pitch-stage-2',
  'pitch-stage-3',
  'pitch-stage-4',
  'pitch-stage-5',
  'pitch-stage-6',
  // Single-Focus Views (9)
  'view-training-lab',
  'view-tonalities',
  'view-cultural',
  'view-mindset',
  'view-cards',
  'view-exam',
  'view-simulator',
  'view-live-voice',
  'view-closer-game',
  // Hormozi Complete Books Library (6)
  'hb-offers',
  'hb-leads',
  'hb-money-models',
  'hb-lost-chapters',
  'hb-gym-launch',
  'hb-playbooks-roadmap',
  // Hormozi Video Frameworks, Startup Plans & Scaling Vault (4)
  'hv-latest-videos',
  'hv-startup',
  'hv-scaling',
  'hv-rainmaker',
  // Ads Legendary (Moaaz OS) Hubs (6)
  'al-pipeline',
  'al-qc-gates',
  'al-books',
  'al-masters',
  'al-dissected-ads',
  'al-fast-cash',
];

export function getLessonUnitBundle(unitKey: string): LessonUnitBundle | null {
  return LESSON_DRILLS_BY_UNIT[unitKey] ?? null;
}
