export type HormoziBookId =
  | 'offers'
  | 'leads'
  | 'money-models'
  | 'lost-chapters'
  | 'gym-launch'
  | 'playbooks-roadmap';

export interface BookPillar {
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

export interface BookStory {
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

export interface BookChecklistItem {
  id: string;
  stepAr: string;
  stepEn: string;
}

export interface BookScriptItem {
  id: string;
  contextAr: string;
  contextEn: string;
  scriptAr: string;
  scriptEn: string;
}

export interface HormoziBookSection {
  id: HormoziBookId;
  unitKey: string;
  orderNum: string;
  yearLabel: string;
  tabLabelAr: string;
  tabLabelEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  northStarAr: string;
  northStarEn: string;
  proofMetrics: {
    value: string;
    labelAr: string;
    labelEn: string;
  }[];
  pillars: BookPillar[];
  stories: BookStory[];
  checklist: BookChecklistItem[];
  scripts: BookScriptItem[];
}
