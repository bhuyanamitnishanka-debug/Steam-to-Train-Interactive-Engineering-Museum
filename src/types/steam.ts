export type Language = 'en' | 'hi' | 'or';

export type TabId = 'simulator' | 'pioneers' | 'blueprints' | 'quiz' | 'playground' | 'workstation';

export type StageId = 1 | 2 | 3 | 4;

export type QuizStageId = 1 | 2 | 3;

export type SimulatorSubMode = 'controls' | 'compare' | 'build' | 'challenges';

export type SafetyStatus = 'normal' | 'venting' | 'low-water' | 'stalled';

export interface PhysicsResult {
  pressure: number;
  temperature: number;
  efficiency: number;
  rpm: number;
  tractiveForce: number;
}

export type CustomPhysicsFn = (heat: number, stage: StageId, water?: number) => {
  pressure: number | string;
  efficiency: number | string;
  rpm: number;
  temperature?: number | string;
};

export interface TelemetryPoint {
  timestamp: string;
  elapsedSec: number;
  stage: StageId;
  heat: number;
  water: number;
  pressure: number;
  temperature: number;
  rpm: number;
  efficiency: number;
  tractiveForce: number;
}

export interface EnginePartInfo {
  id: string;
  name: Record<Language, string>;
  material: string;
  functionDesc: Record<Language, string>;
  historicalNote: Record<Language, string>;
  stages: StageId[];
}

export interface StageDefinition {
  id: StageId;
  year: number;
  inventor: string;
  shortTitle: Record<Language, string>;
  fullTitle: Record<Language, string>;
  engineType: Record<Language, string>;
  description: Record<Language, string>;
  previousBottleneck: Record<Language, string>;
  keyBreakthrough: Record<Language, string>;
  maxEfficiencyLabel: string;
  cycleSteps: Record<Language, string[]>;
  comparison: {
    fuelEfficiency: string;
    operatingPressure: string;
    flywheel: boolean;
    separateCondenser: boolean;
    mobility: string;
    primaryApplication: string;
  };
}

export interface Pioneer {
  id: string;
  year: number;
  name: string;
  title: Record<Language, string>;
  lifespan: string;
  location: string;
  simulatorStage: StageId;
  blueprintId: string;
  problem: Record<Language, string>;
  solvedFromPrevious: Record<Language, string>;
  breakthrough: Record<Language, string>;
  impact: Record<Language, string>;
  formula: {
    title: string;
    equation: string;
    explanation: Record<Language, string>;
  };
  beforeAfter: {
    before: Record<Language, string>;
    after: Record<Language, string>;
    gain: Record<Language, string>;
  };
}

export interface BlueprintHotspot {
  id: string;
  xPct: number;
  yPct: number;
  label: Record<Language, string>;
  detail: Record<Language, string>;
}

export interface BlueprintAsset {
  id: string;
  pioneerId: string;
  drawingNo: string;
  scale: string;
  year: number;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  imagePath?: string;
  svgType?: 'savery' | 'newcomen' | 'trevithick';
  notes: {
    before: Record<Language, string>;
    after: Record<Language, string>;
    gain: Record<Language, string>;
  };
  hotspots: BlueprintHotspot[];
}

export interface HistoricalSite {
  id: string;
  name: string;
  region: string;
  year: number;
  pioneer: string;
  x: number;
  y: number;
  significance: Record<Language, string>;
}

export interface QuizStageMeta {
  id: QuizStageId;
  era: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
}

export interface QuizQuestion {
  id: string;
  stage: QuizStageId;
  pioneerRef: string;
  formulaRef: string;
  simulatorStage: StageId;
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correctIndex: number;
  explanation: Record<Language, string>;
}

export interface GlossaryTerm {
  id: string;
  category: 'mechanical' | 'thermodynamic';
  term: Record<Language, string>;
  unit?: string;
  definition: Record<Language, string>;
}
