export interface BilingualText {
  en: string;
  ar: string;
}

export interface HubPartCatalogItem {
  id: number;
  titleEn: string;
  titleAr: string;
  tagEn: string;
  tagAr: string;
  descEn: string;
  descAr: string;
  keywords: string;
}

export interface HubTaskItem {
  id: string;
  partNum: number;
  textEn: string;
  textAr: string;
}

export interface HubFlashcard {
  id: string;
  frontEn: string;
  frontAr: string;
  backEn: string;
  backAr: string;
}

export interface CloserStepItem {
  letter: string;
  nameEn: string;
  nameAr: string;
  phaseEn: string;
  phaseAr: string;
  goalEn: string;
  goalAr: string;
  scriptEn: string;
  scriptAr: string;
}

export interface TripleAObjection {
  key: 'price' | 'think' | 'partner' | 'time' | 'burned';
  labelEn: string;
  labelAr: string;
  titleEn: string;
  titleAr: string;
  rootEn: string;
  rootAr: string;
  ackEn: string;
  ackAr: string;
  assocEn: string;
  assocAr: string;
  askEn: string;
  askAr: string;
}

export interface CoreFourChannel {
  id: string;
  badgeEn: string;
  badgeAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  ruleTitleEn: string;
  ruleTitleAr: string;
  ruleBodyEn: string;
  ruleBodyAr: string;
}

export interface MoneyModelStage {
  id: string;
  badgeEn: string;
  badgeAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  exampleTitleEn: string;
  exampleTitleAr: string;
  exampleBodyEn: string;
  exampleBodyAr: string;
}

export interface VideoConceptTerm {
  term: string;
  meaningEn: string;
  meaningAr: string;
  actionEn: string;
  actionAr: string;
}

export interface AcademyQuizQuestion {
  id: string;
  questionEn: string;
  questionAr: string;
  optionsEn: string[];
  optionsAr: string[];
  correctIdx: number;
  explanationEn: string;
  explanationAr: string;
}

export interface BizTransformCase {
  key: 'freelancer' | 'clinic' | 'ecom' | 'coach';
  labelEn: string;
  labelAr: string;
  titleEn: string;
  titleAr: string;
  oldListEn: string[];
  oldListAr: string[];
  newListEn: string[];
  newListAr: string[];
  resultEn: string;
  resultAr: string;
}

export interface NicheHook {
  typeEn: string;
  typeAr: string;
  en: string;
  ar: string;
}

export interface DiagnosticStageItem {
  key: 'leads' | 'sales' | 'ltv' | 'scale';
  buttonEn: string;
  buttonAr: string;
  stageEn: string;
  stageAr: string;
  fixEn: string;
  fixAr: string;
  focusEn: string;
  focusAr: string;
}

export interface FastCashScriptItem {
  key: 'nine' | 'pricebump' | 'vip' | 'noshow';
  labelEn: string;
  labelAr: string;
  titleEn: string;
  titleAr: string;
  en: string;
  ar: string;
}

export interface TenStageItem {
  stage: number;
  revenue: string;
  nameEn: string;
  nameAr: string;
  focusEn: string;
  focusAr: string;
  trapEn: string;
  trapAr: string;
}

export interface LostChapterLesson {
  num: number;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  actionEn: string;
  actionAr: string;
}

export interface VslTemplate {
  key: 'b2b' | 'course' | 'local';
  labelEn: string;
  labelAr: string;
  en: string;
  ar: string;
}

export interface DmScenarioTemplate {
  key: 'howmuch' | 'nocall' | 'ghost' | 'justlook';
  labelEn: string;
  labelAr: string;
  en: string;
  ar: string;
}

export interface MicroPricingPlay {
  id: string;
  pct: number;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  defaultChecked?: boolean;
}

export interface Part10TurnaroundCase {
  key: 'cash' | 'emails' | 'ibc' | 'skool' | 'mail';
  labelEn: string;
  labelAr: string;
  titleEn: string;
  titleAr: string;
  stuckEn: string;
  stuckAr: string;
  fixEn: string;
  fixAr: string;
  resEn: string;
  resAr: string;
}

export interface Part11CaseStudy {
  num: string;
  cat: 'local' | 'b2b' | 'ecom';
  catNameEn: string;
  catNameAr: string;
  titleEn: string;
  titleAr: string;
  beforeEn: string;
  beforeAr: string;
  pivotEn: string;
  pivotAr: string;
  afterEn: string;
  afterAr: string;
  whyEn: string;
  whyAr: string;
}

export interface Part11InversionCard {
  id: number;
  poorEn: string;
  poorAr: string;
  richEn: string;
  richAr: string;
}

export interface Part12CrisisItem {
  id: number;
  titleEn: string;
  titleAr: string;
  tags: string;
  partEn: string;
  partAr: string;
  fixEn: string;
  fixAr: string;
}

export interface Part12Commandment {
  lawNum: string;
  titleEn: string;
  titleAr: string;
  bodyEn: string;
  bodyAr: string;
}

/* ---------- 7 PRO TOOLS ---------- */
export interface AiMethodTemplate {
  id: string;
  partEn: string;
  partAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  btnEn: string;
  btnAr: string;
  defaultInput: string;
  instructionEn: string;
  instructionAr: string;
}

export interface RoleplayOption {
  labelEn: string;
  labelAr: string;
  next: string | 'END';
  tDelta: number;
  pDelta: number;
  coachEn: string;
  coachAr: string;
}

export interface RoleplayStep {
  clientEn: string;
  clientAr: string;
  opts: RoleplayOption[];
}

export interface RoleplayScenario {
  key: 'clinic' | 'whatsapp' | 'ecom' | 'refund';
  labelEn: string;
  labelAr: string;
  clientNameEn: string;
  clientNameAr: string;
  roleEn: string;
  roleAr: string;
  initTrust: number;
  initPain: number;
  steps: Record<string, RoleplayStep>;
}

export interface PitchPresetData {
  key: 'clinic' | 'ecom';
  clientNameEn: string;
  clientNameAr: string;
  dreamEn: string;
  dreamAr: string;
  painEn: string;
  painAr: string;
  mechanismEn: string;
  mechanismAr: string;
  price: number;
  totalValue: number;
  monthlyBleed: number;
  guaranteeEn: string;
  guaranteeAr: string;
  stackItemsEn: string[];
  stackItemsAr: string[];
}

export interface FunnelLogEntry {
  id: string;
  date: string;
  spend: number;
  leads: number;
  booked: number;
  shows: number;
  closed: number;
  cash: number;
  roas: string;
  bottleneck: string;
}

export interface TycoonEventChoice {
  labelEn: string;
  labelAr: string;
  cashDelta: number;
  mrrDelta: number;
  clientsDelta: number;
  churnDelta: number;
  feedbackEn: string;
  feedbackAr: string;
}

export interface TycoonEventCard {
  id: number;
  titleEn: string;
  titleAr: string;
  storyEn: string;
  storyAr: string;
  choices: [TycoonEventChoice, TycoonEventChoice, TycoonEventChoice];
}

export interface CompetitorAxis {
  key: string;
  labelEn: string;
  labelAr: string;
  descEn: string;
  descAr: string;
  youDefault: number;
  comp1Default: number;
  comp2Default: number;
}

/* ---------- MOAAZ & 4 VENTURE OS ---------- */
export interface MoaazTimelineStage {
  year: string;
  rev: string;
  ebitda: string;
  clients: string;
  headlineEn: string;
  headlineAr: string;
  eventEn: string;
  eventAr: string;
  feelingTitleEn: string;
  feelingTitleAr: string;
  feelingBodyEn: string;
  feelingBodyAr: string;
}

export interface EmpireProjectCard {
  id: 'erp' | 'iron' | 'basaer' | 'tawfiq';
  nameEn: string;
  nameAr: string;
  roleEn: string;
  roleAr: string;
  engineType: 'cash' | 'equity';
  cashHorizonEn: string;
  cashHorizonAr: string;
  ticketEn: string;
  ticketAr: string;
  summaryEn: string;
  summaryAr: string;
  monthlyTargetEgp: number;
}

export interface VentureObjection {
  id: string;
  category?: string;
  quoteEn: string;
  quoteAr: string;
  rebuttalEn: string;
  rebuttalAr: string;
}

export interface VentureChecklistDayGroup {
  phaseTitleEn: string;
  phaseTitleAr: string;
  tasks: { id: string; textEn: string; textAr: string }[];
}
