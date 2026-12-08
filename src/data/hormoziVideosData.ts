import { HORMOZI_VIDEOS_SECTIONS_A, VERIFIED_LATEST_VIDEOS_CATALOG } from './hormoziVideosDataA';
import { HORMOZI_VIDEOS_SECTIONS_B } from './hormoziVideosDataB';
import { HormoziVideoSection } from './hormoziVideosTypes';

export type {
  HormoziVideoSectionId,
  HormoziVideoSection,
  VideoCatalogEntry,
  VideoVaultPillar,
  VideoVaultStory,
  VideoChecklistItem,
  VideoScriptItem,
} from './hormoziVideosTypes';

export { VERIFIED_LATEST_VIDEOS_CATALOG };

export const HORMOZI_VIDEOS_VAULT: HormoziVideoSection[] = [
  ...HORMOZI_VIDEOS_SECTIONS_A,
  ...HORMOZI_VIDEOS_SECTIONS_B,
];
