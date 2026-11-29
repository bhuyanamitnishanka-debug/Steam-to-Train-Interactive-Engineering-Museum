import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  Gauge,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Wind,
  Wrench,
} from 'lucide-react';
import { ENGINE_PARTS, STAGES } from '../data/steamData';
import { UI_TRANSLATIONS } from '../data/translations';
import {
  Language,
  PhysicsResult,
  SafetyStatus,
  SimulatorSubMode,
  StageId,
} from '../types/steam';
import { EngineCanvas } from './EngineCanvas';

interface SimulatorViewProps {
  language: Language;
  currentStage: StageId;
  onSelectStage: (stage: StageId) => void;
  heat: number;
  onChangeHeat: (v: number) => void;
  water: number;
  onChangeWater: (v: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  exploded: boolean;
  onToggleExploded: () => void;
  energyFlow: boolean;
  onToggleEnergyFlow: () => void;
  onManualVent: () => void;
  onResetDefaults: () => void;
  stats: PhysicsResult;
  safety: SafetyStatus;
  hasCustomFormula: boolean;
  onResetCustomFormula: () => void;
}

const RadialArc: React.FC<{ value: number; max: number; accent: string }> = ({
  value,
  max,
  accent,
}) => {
  const pct = Math.max(0, Math.min(1, value / max));
  const r = 18;
  const circ = 2 * Math.PI * r;
  const dash = circ * 0.75;
  const offset = dash * (1 - pct);

  return (
    <svg width="46" height="40" viewBox="0 0 48 44" aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r={r}
        fill="none"
        stroke="#1E293B"
        strokeWidth="4"
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        transform="rotate(135 24 24)"
      />
      <circle
        cx="24"
        cy="24"
        r={r}
        fill="none"
        stroke={accent}
        strokeWidth="4"
        strokeDasharray={`${dash} ${circ}`}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(135 24 24)"
      />
    </svg>
  );
};

export const SimulatorView: React.FC<SimulatorViewProps> = ({
  language,
  currentStage,
  onSelectStage,
  heat,
  onChangeHeat,
  water,
  onChangeWater,
  isPlaying,
  onTogglePlay,
  exploded,
  onToggleExploded,
  energyFlow,
  onToggleEnergyFlow,
  onManualVent,
  onResetDefaults,
  stats,
  safety,
  hasCustomFormula,
  onResetCustomFormula,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [subMode, setSubMode] = useState<SimulatorSubMode>('controls');
  const [selectedPartId, setSelectedPartId] = useState<string | null>('boiler');

  // Compare mode state
  const [compareLeft, setCompareLeft] = useState<StageId>(1);
  const [compareRight, setCompareRight] = useState<StageId>(2);

  // Build-the-Engine puzzle state
  const [placedParts, setPlacedParts] = useState<Record<string, boolean>>({});
  const [activeBuildPart, setActiveBuildPart] = useState<string>('boiler');

  const stageDef = STAGES.find((s) => s.id === currentStage) ?? STAGES[0];
  const stageParts = ENGINE_PARTS.filter((p) => p.stages.includes(currentStage));
  const inspectedPart =
    stageParts.find((p) => p.id === selectedPartId) ?? stageParts[0];

  const safetyText =
    safety === 'low-water'
      ? t.sim.statusLowWater
      : safety === 'venting'
      ? t.sim.statusVenting
      : safety === 'stalled'
      ? t.sim.statusStalled
      : t.sim.statusNormal;

  const isWarning = safety === 'low-water' || safety === 'venting';

  const leftStage = STAGES.find((s) => s.id === compareLeft) ?? STAGES[0];
  const rightStage = STAGES.find((s) => s.id === compareRight) ?? STAGES[1];

  const allStagePartsPlaced = stageParts.every((p) => placedParts[p.id]);

  // Live Challenge Evaluations
  const challenge1Pass =
    (currentStage === 1 || currentStage === 2) &&
    stats.pressure >= 30 &&
    water >= 40 &&
    safety === 'normal';
  const challenge2Pass =
    heat <= 78 && water >= 35 && stats.pressure >= 25 && safety === 'normal';
  const challenge3Pass =
    currentStage === 4 &&
    stats.rpm >= 90 &&
    stats.efficiency >= 9 &&
    safety === 'normal';

  return (
    <div className="space-y-6">
      {/* Stage Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {STAGES.map((stage) => {
          const active = stage.id === currentStage;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage.id)}
              className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                active
                  ? 'bg-[#17253B] border-[#F97316] text-[#F8FAFC]'
                  : 'bg-[#131F33] border-[#243654] text-[#CBD5E1] hover:border-[#38BDF8]/60'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-1">
                <span>{stage.inventor}</span>
                <span className="font-mono tabular-nums">{stage.year}</span>
              </div>
              <div
                className={`text-sm font-semibold truncate ${
                  active ? 'text-[#F97316]' : 'text-[#F8FAFC]'
                }`}
              >
                {stage.shortTitle[language]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Sub-Mode Switcher + Custom Physics Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Simulator modes"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#131F33] border border-[#243654] rounded-lg"
        >
          {(
            [
              ['controls', t.sim.controlsTab],
              ['compare', t.sim.compareTab],
              ['build', t.sim.buildTab],
              ['challenges', t.sim.challengesTab],
            ] as [SimulatorSubMode, string][]
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={subMode === mode}
              onClick={() => setSubMode(mode)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subMode === mode
                  ? 'bg-[#38BDF8] text-[#0B1320] font-semibold'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {hasCustomFormula && (
            <div className="flex items-center gap-2 text-xs text-[#38BDF8]">
              <span>{t.playground.activeCustomNotice}</span>
              <button
                type="button"
                onClick={onResetCustomFormula}
                className="underline hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.sim.reset}
              </button>
            </div>
          )}
          <span className="hidden xl:inline text-xs text-[#94A3B8]">
            {t.sim.keyboardHint}
          </span>
        </div>
      </div>

      {/* Main Two-Zone Stage + Controls (Controls Mode) */}
      {subMode === 'controls' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Zone (~65%): Live Engine Canvas + Thermodynamic Cycle */}
            <div className="lg:col-span-8 bg-[#131F33] border border-[#243654] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                    {stageDef.fullTitle[language]}
                  </h2>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {stageDef.engineType[language]} · {stageDef.maxEfficiencyLabel}
                  </p>
                </div>

                <div
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-mono font-semibold whitespace-nowrap shrink-0 ${
                    isWarning
                      ? 'bg-[#EF4444]/15 border-[#EF4444]/50 text-[#FCA5A5]'
                      : safety === 'stalled'
                      ? 'bg-[#F59E0B]/15 border-[#F59E0B]/50 text-[#FCD34D]'
                      : 'bg-[#10B981]/15 border-[#10B981]/40 text-[#6EE7B7]'
                  }`}
                >
                  {isWarning ? (
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {t.sim.safetyLabel}: {safetyText}
                  </span>
                </div>
              </div>

              <EngineCanvas
                stage={currentStage}
                heat={heat}
                water={water}
                rpm={stats.rpm}
                isPlaying={isPlaying}
                exploded={exploded}
                energyFlow={energyFlow}
                safety={safety}
                selectedPartId={selectedPartId}
                onSelectPart={(id) => setSelectedPartId(id)}
              />

              {/* Cycle Sequence Strip */}
              <div className="pt-2 border-t border-[#243654]">
                <div className="text-xs font-semibold text-[#94A3B8] mb-2">
                  {t.sim.cycleTitle}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {stageDef.cycleSteps[language].map((step, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0B1320] border border-[#243654] rounded-lg px-3 py-2 text-xs text-[#CBD5E1] leading-relaxed"
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Zone (~35%): Controls & Component Inspector */}
            <div className="lg:col-span-4 bg-[#131F33] border border-[#243654] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-[#F8FAFC]">
                    {t.sim.controlsTab}
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onTogglePlay}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1E293B] border border-[#243654] hover:border-[#38BDF8] text-xs font-medium text-[#F8FAFC] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.sim.pause}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.sim.play}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={onResetDefaults}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#1E293B] border border-[#243654] hover:border-[#38BDF8] text-xs font-medium text-[#CBD5E1] whitespace-nowrap shrink-0 cursor-pointer"
                      aria-label={t.sim.reset}
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Coal / Heat Slider */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <label
                      htmlFor="heat-slider"
                      className="text-[#CBD5E1] font-medium"
                    >
                      {t.sim.heatInput}
                    </label>
                    <span className="font-mono tabular-nums text-[#F97316] font-semibold">
                      {heat}%
                    </span>
                  </div>
                  <input
                    id="heat-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={heat}
                    onChange={(e) => onChangeHeat(Number(e.target.value))}
                    className="w-full accent-[#F97316] cursor-pointer"
                  />
                </div>

                {/* Water Level Slider */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <label
                      htmlFor="water-slider"
                      className="text-[#CBD5E1] font-medium"
                    >
                      {t.sim.waterLevel}
                    </label>
                    <span
                      className={`font-mono tabular-nums font-semibold ${
                        water < 18 ? 'text-[#FCA5A5]' : 'text-[#38BDF8]'
                      }`}
                    >
                      {water}%
                    </span>
                  </div>
                  <input
                    id="water-slider"
                    type="range"
                    min={5}
                    max={100}
                    value={water}
                    onChange={(e) => onChangeWater(Number(e.target.value))}
                    className="w-full accent-[#38BDF8] cursor-pointer"
                  />
                </div>

                {/* Interactive Action Toggles */}
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onToggleExploded}
                    aria-pressed={exploded}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      exploded
                        ? 'bg-[#38BDF8] text-[#0B1320] border-[#38BDF8]'
                        : 'bg-[#1E293B] text-[#E2E8F0] border-[#243654] hover:border-[#38BDF8]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.sim.explodedView}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleEnergyFlow}
                    aria-pressed={energyFlow}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      energyFlow
                        ? 'bg-[#38BDF8] text-[#0B1320] border-[#38BDF8]'
                        : 'bg-[#1E293B] text-[#E2E8F0] border-[#243654] hover:border-[#38BDF8]'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.sim.energyFlow}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onManualVent}
                    className="xl:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[#1E293B] border border-[#F97316]/60 text-[#FDBA74] hover:bg-[#F97316]/15 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Wind className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.sim.manualVent}</span>
                  </button>
                </div>
              </div>

              {/* Engineering Description & Component Inspector */}
              <div className="space-y-3 pt-4 border-t border-[#243654]">
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {stageDef.description[language]}
                </p>

                <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#38BDF8]">
                      {t.sim.partInspectorTitle}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {stageParts.map((part) => (
                        <button
                          key={part.id}
                          type="button"
                          onClick={() => setSelectedPartId(part.id)}
                          className={`px-2 py-0.5 text-[11px] rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            inspectedPart?.id === part.id
                              ? 'border-[#F97316] text-[#F97316] bg-[#F97316]/10'
                              : 'border-[#243654] text-[#94A3B8] hover:text-[#E2E8F0]'
                          }`}
                        >
                          {part.name[language].split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {inspectedPart ? (
                    <div className="space-y-1 text-xs">
                      <div className="font-semibold text-[#F8FAFC]">
                        {inspectedPart.name[language]} ·{' '}
                        <span className="text-[#94A3B8] font-normal">
                          {inspectedPart.material}
                        </span>
                      </div>
                      <p className="text-[#CBD5E1] leading-relaxed">
                        {inspectedPart.functionDesc[language]}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-[#94A3B8]">
                      {t.sim.partInspectorHint}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 5-KPI Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="bg-[#131F33] border border-[#243654] rounded-xl p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs text-[#94A3B8]">{t.sim.boilerPressure}</div>
                <div className="text-xl font-mono tabular-nums font-semibold text-[#38BDF8] mt-1">
                  {stats.pressure} <span className="text-xs text-[#94A3B8]">PSI</span>
                </div>
              </div>
              <RadialArc value={stats.pressure} max={240} accent="#38BDF8" />
            </div>

            <div className="bg-[#131F33] border border-[#243654] rounded-xl p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs text-[#94A3B8]">{t.sim.steamTemp}</div>
                <div className="text-xl font-mono tabular-nums font-semibold text-[#F97316] mt-1">
                  {stats.temperature} <span className="text-xs text-[#94A3B8]">°C</span>
                </div>
              </div>
              <RadialArc value={stats.temperature} max={420} accent="#F97316" />
            </div>

            <div className="bg-[#131F33] border border-[#243654] rounded-xl p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs text-[#94A3B8]">{t.sim.wheelRpm}</div>
                <div className="text-xl font-mono tabular-nums font-semibold text-[#38BDF8] mt-1">
                  {stats.rpm} <span className="text-xs text-[#94A3B8]">RPM</span>
                </div>
              </div>
              <RadialArc value={stats.rpm} max={450} accent="#38BDF8" />
            </div>

            <div className="bg-[#131F33] border border-[#243654] rounded-xl p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs text-[#94A3B8]">{t.sim.thermalEfficiency}</div>
                <div className="text-xl font-mono tabular-nums font-semibold text-[#34D399] mt-1">
                  {stats.efficiency} <span className="text-xs text-[#94A3B8]">%</span>
                </div>
              </div>
              <RadialArc value={stats.efficiency} max={15} accent="#34D399" />
            </div>

            <div className="col-span-2 sm:col-span-1 bg-[#131F33] border border-[#243654] rounded-xl p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs text-[#94A3B8]">{t.sim.tractiveForce}</div>
                <div className="text-xl font-mono tabular-nums font-semibold text-[#F8FAFC] mt-1">
                  {stats.tractiveForce} <span className="text-xs text-[#94A3B8]">kN</span>
                </div>
              </div>
              <Gauge className="w-6 h-6 text-[#94A3B8]" aria-hidden="true" />
            </div>
          </div>
        </>
      )}

      {/* Sub-Mode 2: Compare Engines Side-by-Side */}
      {subMode === 'compare' && (
        <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-[#F8FAFC]">
              {t.sim.compareTitle}
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={compareLeft}
                onChange={(e) => setCompareLeft(Number(e.target.value) as StageId)}
                className="bg-[#0B1320] border border-[#243654] rounded-md px-3 py-1.5 text-sm text-[#E2E8F0]"
                aria-label="Select left engine to compare"
              >
                {STAGES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.inventor} ({s.year})
                  </option>
                ))}
              </select>
              <span className="text-xs text-[#94A3B8]">vs</span>
              <select
                value={compareRight}
                onChange={(e) => setCompareRight(Number(e.target.value) as StageId)}
                className="bg-[#0B1320] border border-[#243654] rounded-md px-3 py-1.5 text-sm text-[#E2E8F0]"
                aria-label="Select right engine to compare"
              >
                {STAGES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.inventor} ({s.year})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#243654] text-[#94A3B8]">
                  <th className="py-3 pr-4 font-medium">Engineering Metric</th>
                  <th className="py-3 px-4 font-semibold text-[#38BDF8]">
                    {leftStage.inventor} ({leftStage.year})
                  </th>
                  <th className="py-3 pl-4 font-semibold text-[#F97316]">
                    {rightStage.inventor} ({rightStage.year})
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#243654]/60 text-[#E2E8F0]">
                <tr>
                  <td className="py-3 pr-4 text-[#94A3B8]">Engine Architecture</td>
                  <td className="py-3 px-4">{leftStage.engineType[language]}</td>
                  <td className="py-3 pl-4">{rightStage.engineType[language]}</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#94A3B8]">Operating Pressure</td>
                  <td className="py-3 px-4 font-mono tabular-nums">
                    {leftStage.comparison.operatingPressure}
                  </td>
                  <td className="py-3 pl-4 font-mono tabular-nums">
                    {rightStage.comparison.operatingPressure}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#94A3B8]">Fuel Efficiency</td>
                  <td className="py-3 px-4 font-mono tabular-nums">
                    {leftStage.comparison.fuelEfficiency}
                  </td>
                  <td className="py-3 pl-4 font-mono tabular-nums">
                    {rightStage.comparison.fuelEfficiency}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#94A3B8]">Separate Condenser</td>
                  <td className="py-3 px-4">
                    {leftStage.comparison.separateCondenser ? 'Yes' : 'No'}
                  </td>
                  <td className="py-3 pl-4">
                    {rightStage.comparison.separateCondenser ? 'Yes' : 'No'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#94A3B8]">Flywheel</td>
                  <td className="py-3 px-4">
                    {leftStage.comparison.flywheel ? 'Yes' : 'No (Direct Drive)'}
                  </td>
                  <td className="py-3 pl-4">
                    {rightStage.comparison.flywheel ? 'Yes' : 'No (Direct Drive)'}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#94A3B8]">Mobility</td>
                  <td className="py-3 px-4">{leftStage.comparison.mobility}</td>
                  <td className="py-3 pl-4">{rightStage.comparison.mobility}</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-[#94A3B8]">Key Breakthrough</td>
                  <td className="py-3 px-4 text-[#CBD5E1]">
                    {leftStage.keyBreakthrough[language]}
                  </td>
                  <td className="py-3 pl-4 text-[#CBD5E1]">
                    {rightStage.keyBreakthrough[language]}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sub-Mode 3: Build the Engine Interactive Assembly */}
      {subMode === 'build' && (
        <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-[#F8FAFC]">
                {t.sim.buildTitle} · {stageDef.shortTitle[language]}
              </h2>
              <p className="text-sm text-[#94A3B8] mt-1">{t.sim.buildSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setPlacedParts({})}
              className="px-3 py-1.5 rounded-md bg-[#1E293B] border border-[#243654] text-xs font-medium text-[#CBD5E1] hover:border-[#38BDF8] cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.sim.reset}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Palette of Parts */}
            <div className="lg:col-span-4 space-y-2.5">
              <div className="text-xs font-semibold text-[#94A3B8]">
                1. Select Component
              </div>
              {stageParts.map((part) => {
                const isPlaced = Boolean(placedParts[part.id]);
                const isSelected = activeBuildPart === part.id;
                return (
                  <button
                    key={part.id}
                    type="button"
                    disabled={isPlaced}
                    onClick={() => setActiveBuildPart(part.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                      isPlaced
                        ? 'bg-[#10B981]/10 border-[#10B981]/40 text-[#6EE7B7] cursor-default'
                        : isSelected
                        ? 'bg-[#17253B] border-[#38BDF8] text-[#F8FAFC]'
                        : 'bg-[#0B1320] border-[#243654] text-[#CBD5E1] hover:border-[#38BDF8]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-sm font-semibold">
                      <span>{part.name[language]}</span>
                      <span className="text-xs font-mono">
                        {isPlaced ? 'INSTALLED' : isSelected ? 'SELECTED' : 'PLACE'}
                      </span>
                    </div>
                    <div className="text-xs text-[#94A3B8] mt-1">
                      {part.material}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Target Assembly Slots */}
            <div className="lg:col-span-8 bg-[#0B1320] border border-[#243654] rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="text-xs font-semibold text-[#94A3B8]">
                2. Click Matching Chassis Slot
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stageParts.map((slot) => {
                  const isPlaced = Boolean(placedParts[slot.id]);
                  const matches = activeBuildPart === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => {
                        if (matches) {
                          setPlacedParts((prev) => ({ ...prev, [slot.id]: true }));
                          const nextUnplaced = stageParts.find(
                            (p) => p.id !== slot.id && !placedParts[p.id]
                          );
                          if (nextUnplaced) setActiveBuildPart(nextUnplaced.id);
                        }
                      }}
                      className={`p-4 rounded-lg border-2 border-dashed text-left transition-colors cursor-pointer ${
                        isPlaced
                          ? 'border-solid border-[#10B981] bg-[#10B981]/10'
                          : matches
                          ? 'border-[#38BDF8] bg-[#38BDF8]/10'
                          : 'border-[#243654] bg-[#131F33]/50 hover:border-[#94A3B8]'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
                        <Wrench className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                        <span>Slot: {slot.name[language]}</span>
                      </div>
                      <p className="text-xs text-[#94A3B8] mt-1.5">
                        {isPlaced
                          ? slot.functionDesc[language]
                          : matches
                          ? 'Click here to install selected component.'
                          : 'Select matching component on the left first.'}
                      </p>
                    </button>
                  );
                })}
              </div>

              {allStagePartsPlaced && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#243654]">
                  <span className="text-sm font-semibold text-[#6EE7B7]">
                    Assembly Complete: All {stageParts.length} subsystems verified.
                  </span>
                  <button
                    type="button"
                    onClick={() => setSubMode('controls')}
                    className="px-4 py-2 rounded-md bg-[#F97316] text-[#0B1320] text-xs font-semibold hover:bg-[#FB923C] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Run Assembled Engine in Simulator
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sub-Mode 4: Engineering Challenges */}
      {subMode === 'challenges' && (
        <div className="space-y-4">
          <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5">
            <h2 className="text-lg font-semibold text-[#F8FAFC]">
              {t.sim.challengesTitle}
            </h2>
            <p className="text-sm text-[#94A3B8] mt-1">
              Use the simulator controls to satisfy real thermodynamic targets simultaneously.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
              <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-4 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-[#38BDF8] font-semibold">Challenge 01</span>
                    <span
                      className={`font-mono font-semibold ${
                        challenge1Pass ? 'text-[#6EE7B7]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {challenge1Pass ? 'PASSED' : 'ACTIVE'}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#F8FAFC]">
                    Flooded Mine Drainage
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                    Run Stage 1 or Stage 2 at ≥ 30 PSI boiler pressure with ≥ 40% water level and NORMAL safety valve.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectStage(1);
                    setSubMode('controls');
                  }}
                  className="px-3 py-2 rounded-md bg-[#1E293B] border border-[#243654] hover:border-[#38BDF8] text-xs font-semibold text-[#E2E8F0] cursor-pointer"
                >
                  Open in Controls
                </button>
              </div>

              <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-4 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-[#F97316] font-semibold">Challenge 02</span>
                    <span
                      className={`font-mono font-semibold ${
                        challenge2Pass ? 'text-[#6EE7B7]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {challenge2Pass ? 'PASSED' : 'ACTIVE'}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#F8FAFC]">
                    Prevent Boiler Overpressure
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                    Stabilize heat ≤ 78%, water ≥ 35%, and pressure ≥ 25 PSI with zero safety-valve venting.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onChangeHeat(92);
                    setSubMode('controls');
                  }}
                  className="px-3 py-2 rounded-md bg-[#1E293B] border border-[#243654] hover:border-[#F97316] text-xs font-semibold text-[#E2E8F0] cursor-pointer"
                >
                  Trigger High Heat & Stabilize
                </button>
              </div>

              <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-4 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-[#38BDF8] font-semibold">Challenge 03</span>
                    <span
                      className={`font-mono font-semibold ${
                        challenge3Pass ? 'text-[#6EE7B7]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {challenge3Pass ? 'PASSED' : 'ACTIVE'}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#F8FAFC]">
                    Rainhill 30 MPH Trial
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                    Select Stage 4 (Stephenson Rocket) and sustain ≥ 90 RPM and ≥ 9% thermal efficiency safely.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectStage(4);
                    setSubMode('controls');
                  }}
                  className="px-3 py-2 rounded-md bg-[#1E293B] border border-[#243654] hover:border-[#38BDF8] text-xs font-semibold text-[#E2E8F0] cursor-pointer"
                >
                  Launch Stage 4 Trial
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
