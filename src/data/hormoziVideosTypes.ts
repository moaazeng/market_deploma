export type HormoziVideoSectionId =
  | 'latest-videos'
  | 'startup-plans'
  | 'scaling-plans'
  | 'rainmaker-viral';

export interface VideoCatalogEntry {
  id: string;
  orderNum: string;
  titleEn: string;
  titleAr: string;
  durationOrFormat: string;
  coreTakeawayAr: string;
  coreTakeawayEn: string;
}

export interface VideoVaultPillar {
  id: string;
  numberLabel: string;
  titleAr: string;
  titleEn: string;
  taglineAr: string;
  taglineEn: string;
  essenceAr: string;
  essenceEn: string;
  bulletsAr: string[];
  bulletsEn: string[];
}

export interface VideoVaultStory {
  id: string;
  titleAr: string;
  titleEn: string;
  metricAr: string;
  metricEn: string;
  storyAr: string;
  storyEn: string;
  takeawayAr: string;
  takeawayEn: string;
}

export interface VideoChecklistItem {
  id: string;
  stepAr: string;
  stepEn: string;
}

export interface VideoScriptItem {
  id: string;
  contextAr: string;
  contextEn: string;
  scriptAr: string;
  scriptEn: string;
}

export interface HormoziVideoSection {
  id: HormoziVideoSectionId;
  unitKey: string;
  orderNum: string;
  scopeLabelAr: string;
  scopeLabelEn: string;
  tabLabelAr: string;
  tabLabelEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  northStarAr: string;
  northStarEn: string;
  transparencyNoteAr?: string;
  transparencyNoteEn?: string;
  proofMetrics: {
    value: string;
    labelAr: string;
    labelEn: string;
  }[];
  pillars: VideoVaultPillar[];
  stories: VideoVaultStory[];
  checklist: VideoChecklistItem[];
  scripts: VideoScriptItem[];
}
