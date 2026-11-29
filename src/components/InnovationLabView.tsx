import React, { useEffect, useRef, useState } from 'react';
import { Download, Play, RotateCcw, Square, Video } from 'lucide-react';
import { CODE_PRESETS } from '../data/steamData';
import { UI_TRANSLATIONS } from '../data/translations';
import {
  CustomPhysicsFn,
  Language,
  PhysicsResult,
  SafetyStatus,
  StageId,
  TelemetryPoint,
} from '../types/steam';
import { compileCustomPhysics } from '../utils/physicsEngine';
import { EngineCanvas } from './EngineCanvas';

interface InnovationLabViewProps {
  language: Language;
  currentStage: StageId;
  heat: number;
  water: number;
  stats: PhysicsResult;
  safety: SafetyStatus;
  telemetryLog: TelemetryPoint[];
  onApplyCustomFormula: (fn: CustomPhysicsFn | null) => void;
  hasCustomFormula: boolean;
}

export const InnovationLabView: React.FC<InnovationLabViewProps> = ({
  language,
  currentStage,
  heat,
  water,
  stats,
  safety,
  telemetryLog,
  onApplyCustomFormula,
  hasCustomFormula,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [selectedPreset, setSelectedPreset] = useState(CODE_PRESETS[0].id);
  const [code, setCode] = useState(CODE_PRESETS[0].code);
  const [consoleOut, setConsoleOut] = useState<string>(
    'Ready. Edit calculatePhysics(heat, stage) and click Run Formula to drive the live simulator.'
  );
  const [consoleError, setConsoleError] = useState(false);

  // Telemetry Canvas Ref
  const telemetryCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Video Lab Recorder state
  const labCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recError, setRecError] = useState<string | null>(null);

  // Draw live multi-channel telemetry chart on canvas
  useEffect(() => {
    const canvas = telemetryCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
    ctx.lineWidth = 1;
    for (let y = 25; y < h - 20; y += 35) {
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(w - 16, y);
      ctx.stroke();
    }

    const points = telemetryLog.slice(-60);
    if (points.length < 2) {
      ctx.fillStyle = '#94A3B8';
      ctx.font = '12px "IBM Plex Mono", monospace';
      ctx.fillText('Collecting live telemetry samples...', 48, h / 2);
      return;
    }

    const plotSeries = (
      getter: (pt: TelemetryPoint) => number,
      maxVal: number,
      color: string
    ) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      points.forEach((pt, idx) => {
        const x = 40 + (idx / Math.max(1, points.length - 1)) * (w - 60);
        const norm = Math.max(0, Math.min(1, getter(pt) / maxVal));
        const y = h - 24 - norm * (h - 44);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    };

    plotSeries((p) => p.pressure, 240, '#38BDF8');
    plotSeries((p) => p.rpm, 450, '#F97316');
    plotSeries((p) => p.efficiency * 10, 150, '#34D399');

    ctx.fillStyle = '#94A3B8';
    ctx.font = '10px "IBM Plex Mono", monospace';
    ctx.fillText('PSI', 8, 28);
    ctx.fillText('0', 18, h - 20);
  }, [telemetryLog]);

  const handlePresetChange = (presetId: string) => {
    setSelectedPreset(presetId);
    const found = CODE_PRESETS.find((p) => p.id === presetId);
    if (found) setCode(found.code);
  };

  const handleRunCode = () => {
    const result = compileCustomPhysics(code);
    if (result.error || !result.fn) {
      setConsoleError(true);
      setConsoleOut(`Syntax / Validation Error: ${result.error}`);
      return;
    }
    const sample = result.fn(heat, currentStage, water);
    onApplyCustomFormula(result.fn);
    setConsoleError(false);
    setConsoleOut(
      `Applied to live simulator -> Pressure: ${Number(sample.pressure).toFixed(
        1
      )} PSI · Efficiency: ${Number(sample.efficiency).toFixed(1)}% · RPM: ${
        sample.rpm
      }`
    );
  };

  const handleResetFormula = () => {
    onApplyCustomFormula(null);
    setSelectedPreset(CODE_PRESETS[0].id);
    setCode(CODE_PRESETS[0].code);
    setConsoleError(false);
    setConsoleOut('Restored default Museum Physics kernel.');
  };

  const handleExportCsv = () => {
    const headers =
      'Timestamp,ElapsedSec,Stage,HeatPct,WaterPct,PressurePSI,TemperatureC,EfficiencyPct,RPM,TractiveForceKN\n';
    const rows = telemetryLog
      .map(
        (r) =>
          `${r.timestamp},${r.elapsedSec},${r.stage},${r.heat},${r.water},${r.pressure},${r.temperature},${r.efficiency},${r.rpm},${r.tractiveForce}`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'steam_engine_telemetry.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleStartRecording = () => {
    setRecError(null);
    const canvas = labCanvasRef.current;
    if (!canvas || typeof MediaRecorder === 'undefined') {
      setRecError('Browser MediaRecorder canvas capture is not supported here.');
      return;
    }

    try {
      chunksRef.current = [];
      const stream = canvas.captureStream(30);
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const recorder = new MediaRecorder(stream, { mimeType });

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
    } catch (err) {
      setRecError(
        err instanceof Error ? err.message : 'Unable to start canvas recording.'
      );
    }
  };

  const handleStopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-1.5">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
          {t.playground.heading}
        </h2>
        <p className="text-sm sm:text-base text-[#94A3B8]">
          {t.playground.subheading}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Thermodynamics Code Playground + Telemetry Plotter */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label
                htmlFor="preset-select"
                className="text-sm font-semibold text-[#F8FAFC]"
              >
                {t.playground.presetLabel}
              </label>
              <select
                id="preset-select"
                value={selectedPreset}
                onChange={(e) => handlePresetChange(e.target.value)}
                className="bg-[#0B1320] text-[#E2E8F0] border border-[#243654] rounded-md px-3 py-1.5 text-xs sm:text-sm"
              >
                {CODE_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={11}
              spellCheck={false}
              aria-label="Thermodynamic physics JavaScript editor"
              className="w-full bg-[#070D17] text-[#38BDF8] border border-[#243654] rounded-lg p-3.5 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none focus:border-[#38BDF8]"
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleRunCode}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#38BDF8] text-[#0B1320] text-xs font-semibold hover:bg-[#7DD3FC] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.playground.runFormula}</span>
              </button>

              {hasCustomFormula && (
                <button
                  type="button"
                  onClick={handleResetFormula}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1E293B] border border-[#243654] hover:border-[#38BDF8] text-[#CBD5E1] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.playground.resetFormula}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1E293B] border border-[#243654] hover:border-[#F97316] text-[#E2E8F0] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ml-auto"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.playground.exportCsv}</span>
              </button>
            </div>

            <pre
              className={`bg-[#070D17] border rounded-lg p-3 text-xs font-mono whitespace-pre-wrap ${
                consoleError
                  ? 'border-[#EF4444]/60 text-[#FCA5A5]'
                  : 'border-[#243654] text-[#6EE7B7]'
              }`}
            >
              {consoleOut}
            </pre>
          </div>

          {/* Multi-Channel Live Canvas Telemetry */}
          <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                {t.playground.telemetryHeading}
              </h3>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="text-[#38BDF8]">Pressure ({stats.pressure} PSI)</span>
                <span className="text-[#F97316]">RPM ({stats.rpm})</span>
                <span className="text-[#34D399]">Eff ({stats.efficiency}%)</span>
              </div>
            </div>

            <canvas
              ref={telemetryCanvasRef}
              width={640}
              height={170}
              className="w-full h-auto bg-[#070D17] border border-[#243654] rounded-lg"
              aria-label="Real-time pressure, RPM, and thermal efficiency telemetry chart"
            />
          </div>
        </div>

        {/* Right: Synced Simulation Preview & Browser Video Lab Recorder */}
        <div className="lg:col-span-5 bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-[#F8FAFC] flex items-center gap-2">
              <Video className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
              <span>{t.playground.recorderHeading}</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 leading-relaxed">
              {t.playground.recorderSubtitle}
            </p>
          </div>

          <EngineCanvas
            canvasRefExternal={labCanvasRef}
            stage={currentStage}
            heat={heat}
            water={water}
            rpm={stats.rpm}
            isPlaying={true}
            exploded={false}
            energyFlow={true}
            safety={safety}
            selectedPartId={null}
            width={640}
            height={320}
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={isRecording}
              onClick={handleStartRecording}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                isRecording
                  ? 'bg-[#EF4444]/20 text-[#FCA5A5] border border-[#EF4444]/50 cursor-not-allowed'
                  : 'bg-[#38BDF8] text-[#0B1320] hover:bg-[#7DD3FC]'
              }`}
            >
              <span>
                {isRecording ? 'Recording Canvas...' : t.playground.startRecording}
              </span>
            </button>

            <button
              type="button"
              disabled={!isRecording}
              onClick={handleStopRecording}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border text-xs font-semibold whitespace-nowrap shrink-0 ${
                isRecording
                  ? 'bg-[#F97316] text-[#0B1320] border-[#F97316] cursor-pointer'
                  : 'bg-[#1E293B] text-[#64748B] border-[#243654] cursor-not-allowed'
              }`}
            >
              <Square className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.playground.stopRecording}</span>
            </button>
          </div>

          {recError && (
            <p className="text-xs text-[#FCA5A5]">{recError}</p>
          )}

          {recordedUrl && (
            <div className="space-y-2.5 pt-2 border-t border-[#243654]">
              <video
                src={recordedUrl}
                controls
                className="w-full rounded-lg border border-[#243654] bg-black"
              />
              <a
                href={recordedUrl}
                download="steam_innovation_lab_demo.webm"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:underline"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.playground.downloadVideo}</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
