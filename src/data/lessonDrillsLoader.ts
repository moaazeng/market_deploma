import type { LessonUnitBundle } from './lessonDrillsTypes';

type DrillPackLoader = () => Promise<Record<string, LessonUnitBundle>>;

const PACK_LOADERS: Record<string, DrillPackLoader> = {
  hormoziA: () => import('./lessonDrillsHormoziA').then((m) => m.HORMOZI_DRILLS_PART_A),
  hormoziB: () => import('./lessonDrillsHormoziB').then((m) => m.HORMOZI_DRILLS_PART_B),
  hormoziBooksA: () => import('./lessonDrillsHormoziBooksA').then((m) => m.HORMOZI_BOOKS_DRILLS_A),
  hormoziBooksB: () => import('./lessonDrillsHormoziBooksB').then((m) => m.HORMOZI_BOOKS_DRILLS_B),
  hormoziVideosA: () => import('./lessonDrillsHormoziVideosA').then((m) => m.HORMOZI_VIDEOS_DRILLS_A),
  hormoziVideosB: () => import('./lessonDrillsHormoziVideosB').then((m) => m.HORMOZI_VIDEOS_DRILLS_B),
  curriculumA: () => import('./lessonDrillsCurriculumA').then((m) => m.CURRICULUM_DRILLS_PART_A),
  curriculumB: () => import('./lessonDrillsCurriculumB').then((m) => m.CURRICULUM_DRILLS_PART_B),
  keynoteA: () => import('./lessonDrillsKeynoteA').then((m) => m.KEYNOTE_DRILLS_PART_A),
  keynoteB: () => import('./lessonDrillsKeynoteB').then((m) => m.KEYNOTE_DRILLS_PART_B),
  moaaz: () => import('./lessonDrillsMoaaz').then((m) => m.MOAAZ_VENTURES_DRILLS),
  pitch: () => import('./lessonDrillsPitch').then((m) => m.PITCH_STAGE_DRILLS),
  playbook: () => import('./lessonDrillsPlaybook').then((m) => m.PLAYBOOK_DRILLS),
  proToolsA: () => import('./lessonDrillsProToolsA').then((m) => m.PRO_TOOLS_DRILLS_A),
  proToolsB: () => import('./lessonDrillsProToolsB').then((m) => m.PRO_TOOLS_DRILLS_B),
  viewsA: () => import('./lessonDrillsViewsA').then((m) => m.VIEWS_DRILLS_A),
  viewsB: () => import('./lessonDrillsViewsB').then((m) => m.VIEWS_DRILLS_B),
  adsLegendary: () => import('./lessonDrillsAdsLegendary').then((m) => m.ADS_LEGENDARY_DRILLS),
};

const UNIT_TO_PACK: Record<string, keyof typeof PACK_LOADERS> = {
  // Hormozi A
  'hormozi-hub': 'hormoziA',
  'hormozi-part-1': 'hormoziA',
  'hormozi-part-2': 'hormoziA',
  'hormozi-part-3': 'hormoziA',
  'hormozi-part-4': 'hormoziA',
  'hormozi-part-5': 'hormoziA',
  'hormozi-part-6': 'hormoziA',
  // Hormozi B
  'hormozi-part-7': 'hormoziB',
  'hormozi-part-8': 'hormoziB',
  'hormozi-part-9': 'hormoziB',
  'hormozi-part-10': 'hormoziB',
  'hormozi-part-11': 'hormoziB',
  'hormozi-part-12': 'hormoziB',
  // Hormozi Books A & B
  'hb-offers': 'hormoziBooksA',
  'hb-leads': 'hormoziBooksA',
  'hb-money-models': 'hormoziBooksA',
  'hb-lost-chapters': 'hormoziBooksB',
  'hb-gym-launch': 'hormoziBooksB',
  'hb-playbooks-roadmap': 'hormoziBooksB',
  // Hormozi Videos A & B
  'hv-latest-videos': 'hormoziVideosA',
  'hv-startup': 'hormoziVideosA',
  'hv-scaling': 'hormoziVideosB',
  'hv-rainmaker': 'hormoziVideosB',
  // Curriculum A & B
  'inner-outer-game': 'curriculumA',
  'every-sale-is-the-same': 'curriculumA',
  'first-4-seconds-rule': 'curriculumA',
  'sell-me-this-pen': 'curriculumA',
  'intelligence-gathering-active-listening': 'curriculumA',
  'straight-line-transition': 'curriculumA',
  'transference-of-certainty': 'curriculumA',
  'the-three-tens-combination': 'curriculumB',
  'objections-as-smoke-screens': 'curriculumB',
  'straight-line-looping': 'curriculumB',
  'lowering-action-threshold': 'curriculumB',
  'the-pain-threshold-trigger': 'curriculumB',
  'enterprise-discovery-mapping': 'curriculumB',
  'value-anchoring-basis-points': 'curriculumB',
  'the-30-day-benchmark-trial': 'curriculumB',
  // Keynote A & B
  'ch-1': 'keynoteA',
  'ch-2': 'keynoteA',
  'ch-3': 'keynoteA',
  'ch-4': 'keynoteA',
  'ch-5': 'keynoteA',
  'ch-6': 'keynoteA',
  'ch-7': 'keynoteB',
  'ch-8': 'keynoteB',
  'ch-9': 'keynoteB',
  'ch-10': 'keynoteB',
  'ch-11': 'keynoteB',
  // Moaaz Ventures
  'moaaz-whiteboard': 'moaaz',
  'moaaz-empire': 'moaaz',
  'moaaz-basaer': 'moaaz',
  'moaaz-tawfiq': 'moaaz',
  'moaaz-iron': 'moaaz',
  'moaaz-erpnext': 'moaaz',
  // Pitch Stages
  'pitch-stage-1': 'pitch',
  'pitch-stage-2': 'pitch',
  'pitch-stage-3': 'pitch',
  'pitch-stage-4': 'pitch',
  'pitch-stage-5': 'pitch',
  'pitch-stage-6': 'pitch',
  // Playbook
  'playbook-brand-pipeline': 'playbook',
  'playbook-offer-copy': 'playbook',
  'playbook-enterprise-sales': 'playbook',
  'playbook-drills-pdca': 'playbook',
  'playbook-bowtie-gong-loops': 'playbook',
  // Pro Tools A & B
  'protool-infographic': 'proToolsA',
  'protool-prompt-vault': 'proToolsA',
  'protool-roleplay': 'proToolsA',
  'protool-pitch-deck': 'proToolsA',
  'protool-war-room': 'proToolsB',
  'protool-tycoon': 'proToolsB',
  'protool-radar': 'proToolsB',
  // Views A & B
  'view-training-lab': 'viewsA',
  'view-tonalities': 'viewsA',
  'view-cultural': 'viewsA',
  'view-mindset': 'viewsA',
  'view-cards': 'viewsA',
  'view-exam': 'viewsB',
  'view-simulator': 'viewsB',
  'view-live-voice': 'viewsB',
  'view-closer-game': 'viewsB',
  // Ads Legendary
  'al-pipeline': 'adsLegendary',
  'al-qc-gates': 'adsLegendary',
  'al-books': 'adsLegendary',
  'al-masters': 'adsLegendary',
  'al-dissected-ads': 'adsLegendary',
  'al-fast-cash': 'adsLegendary',
};

const packCache = new Map<string, Record<string, LessonUnitBundle>>();
const inflightPack = new Map<string, Promise<Record<string, LessonUnitBundle>>>();

export function getCachedLessonUnitBundle(unitKey: string): LessonUnitBundle | null {
  const packName = UNIT_TO_PACK[unitKey];
  if (!packName) return null;
  const cached = packCache.get(packName);
  return cached?.[unitKey] ?? null;
}

export async function loadLessonUnitBundle(unitKey: string): Promise<LessonUnitBundle | null> {
  const packName = UNIT_TO_PACK[unitKey];
  if (!packName) return null;

  const cached = packCache.get(packName);
  if (cached) return cached[unitKey] ?? null;

  let pending = inflightPack.get(packName);
  if (!pending) {
    pending = PACK_LOADERS[packName]().then((pack) => {
      packCache.set(packName, pack);
      inflightPack.delete(packName);
      return pack;
    });
    inflightPack.set(packName, pending);
  }

  const pack = await pending;
  return pack[unitKey] ?? null;
}
