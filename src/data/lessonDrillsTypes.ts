export interface LessonDrillOption {
  id: string;
  textEn: string;
  textAr: string;
  isCorrect: boolean;
  winnerRationaleEn: string;
  winnerRationaleAr: string;
  amateurFlawEn: string;
  amateurFlawAr: string;
  psychologicalFlawTagEn: string;
  psychologicalFlawTagAr: string;
  psychologicalFlawDeepEn: string;
  psychologicalFlawDeepAr: string;
  principleEn: string;
  principleAr: string;
}

export interface LessonDrillItem {
  id: string;
  unitKey: string;
  dealContextEn: string;
  dealContextAr: string;
  titleEn: string;
  titleAr: string;
  visualizationCueEn: string;
  visualizationCueAr: string;
  isRealDeal: boolean;
  realDealEntityEn?: string;
  realDealEntityAr?: string;
  scenarioEn: string;
  scenarioAr: string;
  questionEn: string;
  questionAr: string;
  options: [LessonDrillOption, LessonDrillOption, LessonDrillOption, LessonDrillOption];
}

export interface LessonDevotionalAnchor {
  unitKey: string;
  kickerEn: string;
  kickerAr: string;
  titleEn: string;
  titleAr: string;
  quranVerseAr: string;
  quranVerseEn: string;
  quranRefAr: string;
  quranRefEn: string;
  realityLawAr: string;
  realityLawEn: string;
  whatAllahWantsAr: string;
  whatAllahWantsEn: string;
  companionNameAr: string;
  companionNameEn: string;
  companion2026Ar: string;
  companion2026En: string;
  duaPrayerAr: string;
  duaPrayerEn: string;
  hookId: string;
  hookHeadlineAr: string;
  hookHeadlineEn: string;
  hookActionAr: string;
  hookActionEn: string;
}

export interface LessonUnitBundle {
  unitKey: string;
  drills: LessonDrillItem[];
  devotional: LessonDevotionalAnchor;
}
