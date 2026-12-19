import type { ModuleScenarioQuestion } from './moduleScenariosData';

type ScenariosPack = Record<string, ModuleScenarioQuestion[]>;
type PackKey = 'core' | 'advanced' | 'ads';

const ADVANCED_MODULES = new Set([
  'cards',
  'exam',
  'hormozi-academy',
  'hormozi-pro-tools',
  'moaaz-ventures',
  'simulator',
  'live-voice-studio',
  'closer-game',
  'hormozi-books',
  'hormozi-videos-playbooks',
]);

const packCache = new Map<PackKey, ScenariosPack>();
const inflightPack = new Map<PackKey, Promise<ScenariosPack>>();

function getPackKey(moduleId: string): PackKey {
  if (moduleId === 'ads-legendary') return 'ads';
  if (ADVANCED_MODULES.has(moduleId)) return 'advanced';
  return 'core';
}

function loadPack(key: PackKey): Promise<ScenariosPack> {
  const cached = packCache.get(key);
  if (cached) return Promise.resolve(cached);

  const pending = inflightPack.get(key);
  if (pending) return pending;

  const promise = (
    key === 'ads'
      ? import('./moduleScenariosAdsLegendary').then((m) => m.ADS_LEGENDARY_SCENARIOS)
      : key === 'advanced'
      ? import('./moduleScenariosAdvanced').then((m) => m.ADVANCED_MODULE_SCENARIOS)
      : import('./moduleScenariosCore').then((m) => m.CORE_MODULE_SCENARIOS)
  ).then((pack) => {
    packCache.set(key, pack);
    inflightPack.delete(key);
    return pack;
  });

  inflightPack.set(key, promise);
  return promise;
}

export function getCachedScenariosForModule(moduleId: string): ModuleScenarioQuestion[] | null {
  const key = getPackKey(moduleId);
  const pack = packCache.get(key);
  if (!pack) return null;
  const list = pack[moduleId];
  if (list && list.length > 0) return list;
  const core = packCache.get('core');
  return core?.curriculum ?? null;
}

export async function loadScenariosForModule(moduleId: string): Promise<ModuleScenarioQuestion[]> {
  const key = getPackKey(moduleId);
  const pack = await loadPack(key);
  const list = pack[moduleId];
  if (list && list.length > 0) return list;
  const core = await loadPack('core');
  return core.curriculum || [];
}
