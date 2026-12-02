import { useEffect, useMemo, useRef, useState } from 'react';
import { BlueprintsView } from './components/BlueprintsView';
import { Header } from './components/Header';
import { InnovationLabView } from './components/InnovationLabView';
import { PlatformOverview } from './components/PlatformOverview';
import { PioneersView } from './components/PioneersView';
import { QuizView } from './components/QuizView';
import { SimulatorView } from './components/SimulatorView';
import { WorkstationView } from './components/WorkstationView';
import { UI_TRANSLATIONS } from './data/translations';
import {
  CustomPhysicsFn,
  Language,
  StageId,
  TabId,
  TelemetryPoint,
} from './types/steam';
import { computePhysics } from './utils/physicsEngine';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('simulator');
  const [language, setLanguage] = useState<Language>('en');
  const [currentStage, setCurrentStage] = useState<StageId>(1);
  const [heat, setHeat] = useState<number>(55);
  const [water, setWater] = useState<number>(72);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [exploded, setExploded] = useState<boolean>(false);
  const [energyFlow, setEnergyFlow] = useState<boolean>(true);
  const [customFormula, setCustomFormula] = useState<CustomPhysicsFn | null>(null);
  const [selectedBlueprintId, setSelectedBlueprintId] = useState<string>('bp-watt');
  const [telemetryLog, setTelemetryLog] = useState<TelemetryPoint[]>([]);

  const startTimeRef = useRef<number>(Date.now());

  const { stats, safety } = useMemo(
    () => computePhysics(heat, water, currentStage, customFormula),
    [heat, water, currentStage, customFormula]
  );

  // Sample telemetry every 500ms when simulation is running.
  const latestSampleRef = useRef({ currentStage, heat, water, stats, isPlaying });

  useEffect(() => {
    latestSampleRef.current = { currentStage, heat, water, stats, isPlaying };
  }, [currentStage, heat, water, stats, isPlaying]);

  useEffect(() => {
    const id = window.setInterval(() => {
      const sample = latestSampleRef.current;
      if (!sample.isPlaying) return;
      const point: TelemetryPoint = {
        timestamp: new Date().toISOString(),
        elapsedSec: Math.round((Date.now() - startTimeRef.current) / 1000),
        stage: sample.currentStage,
        heat: sample.heat,
        water: sample.water,
        pressure: sample.stats.pressure,
        temperature: sample.stats.temperature,
        rpm: sample.stats.rpm,
        efficiency: sample.stats.efficiency,
        tractiveForce: sample.stats.tractiveForce,
      };
      setTelemetryLog((previous) => [...previous.slice(-359), point]);
    }, 500);

    return () => window.clearInterval(id);
  }, []);

  // Keyboard shortcuts: ← / → stage, Space play/pause, E exploded view.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (event.key === 'ArrowRight') {
        setCurrentStage((previous) => (previous < 4 ? ((previous + 1) as StageId) : 1));
      } else if (event.key === 'ArrowLeft') {
        setCurrentStage((previous) => (previous > 1 ? ((previous - 1) as StageId) : 4));
      } else if (event.key === ' ') {
        event.preventDefault();
        setIsPlaying((playing) => !playing);
      } else if (event.key === 'e' || event.key === 'E') {
        setExploded((isExploded) => !isExploded);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleManualVent = () => setHeat((previous) => Math.max(15, previous - 25));

  const handleResetDefaults = () => {
    setHeat(55);
    setWater(72);
    setExploded(false);
    setEnergyFlow(true);
    setIsPlaying(true);
  };

  const handleLoadStageInSimulator = (stage: StageId) => {
    setCurrentStage(stage);
    setActiveTab('simulator');
  };

  const handleInspectBlueprint = (blueprintId: string) => {
    setSelectedBlueprintId(blueprintId);
    setActiveTab('blueprints');
  };

  const t = UI_TRANSLATIONS[language];

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1320] text-[#E2E8F0]">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        language={language}
        onChangeLanguage={setLanguage}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'simulator' && (
          <>
            <SimulatorView
              language={language}
              currentStage={currentStage}
              onSelectStage={setCurrentStage}
              heat={heat}
              onChangeHeat={setHeat}
              water={water}
              onChangeWater={setWater}
              isPlaying={isPlaying}
              onTogglePlay={() => setIsPlaying((playing) => !playing)}
              exploded={exploded}
              onToggleExploded={() => setExploded((isExploded) => !isExploded)}
              energyFlow={energyFlow}
              onToggleEnergyFlow={() => setEnergyFlow((flow) => !flow)}
              onManualVent={handleManualVent}
              onResetDefaults={handleResetDefaults}
              stats={stats}
              safety={safety}
              hasCustomFormula={Boolean(customFormula)}
              onResetCustomFormula={() => setCustomFormula(null)}
            />
            <PlatformOverview />
          </>
        )}

        {activeTab === 'pioneers' && (
          <PioneersView
            language={language}
            onLoadStageInSimulator={handleLoadStageInSimulator}
            onInspectBlueprint={handleInspectBlueprint}
          />
        )}

        {activeTab === 'blueprints' && (
          <BlueprintsView
            language={language}
            selectedBlueprintId={selectedBlueprintId}
            onSelectBlueprint={setSelectedBlueprintId}
            onLoadStageInSimulator={handleLoadStageInSimulator}
            onOpenQuiz={() => setActiveTab('quiz')}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView language={language} onLoadStageInSimulator={handleLoadStageInSimulator} />
        )}

        {activeTab === 'playground' && (
          <InnovationLabView
            language={language}
            currentStage={currentStage}
            heat={heat}
            water={water}
            stats={stats}
            safety={safety}
            telemetryLog={telemetryLog}
            onApplyCustomFormula={(formula) => setCustomFormula(() => formula)}
            hasCustomFormula={Boolean(customFormula)}
          />
        )}

        {activeTab === 'workstation' && <WorkstationView language={language} />}
      </main>

      <footer className="border-t border-[#243654] bg-[#0B1320]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <span>{t.footerText}</span>
          <span>1698 – 1829 · Savery · Newcomen · Watt · Trevithick · Stephenson</span>
        </div>
      </footer>
    </div>
  );
}
