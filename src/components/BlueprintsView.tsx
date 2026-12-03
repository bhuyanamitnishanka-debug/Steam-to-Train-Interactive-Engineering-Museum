import React, { useState } from 'react';
import { ArrowRight, Award, Cpu, Maximize2, Minimize2 } from 'lucide-react';
import { BLUEPRINTS, PIONEERS } from '../data/steamData';
import { UI_TRANSLATIONS } from '../data/translations';
import { BlueprintAsset, Language, StageId } from '../types/steam';

interface BlueprintsViewProps {
  language: Language;
  selectedBlueprintId: string;
  onSelectBlueprint: (id: string) => void;
  onLoadStageInSimulator: (stage: StageId) => void;
  onOpenQuiz: () => void;
}<img
  src={`${import.meta.env.BASE_URL}assets/aistudio/image_67e20be1.png`}
  alt="James Watt Keep the Cylinder Hot concept diagram"
  referrerPolicy="no-referrer"
  onError={() =>
    setImgFailed((prev) => ({ ...prev, 'watt-concept': true }))
  }
  className="w-full max-w-[200px] rounded-md border border-[#243654]"
/>

const VectorBlueprintPlate: React.FC<{ type: NonNullable<BlueprintAsset['svgType']> }> = ({
  type,
}) => {
  if (type === 'savery') {
    return (
      <svg
        viewBox="0 0 800 420"
        className="w-full h-auto bg-[#0D2B4E] rounded-lg border border-[#38BDF8]/30"
        role="img"
        aria-label="Thomas Savery 1698 Miner's Friend steam pump schematic"
      >
        <defs>
          <pattern id="bpGridS" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="420" fill="url(#bpGridS)" />
        <rect x="20" y="20" width="760" height="380" fill="none" stroke="#93C5FD" strokeWidth="1.5" />
        <text x="400" y="54" textAnchor="middle" fill="#F8FAFC" fontSize="18" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          THOMAS SAVERY — MINER&apos;S FRIEND PUMP (1698)
        </text>
        {/* Boiler */}
        <rect x="110" y="180" width="140" height="140" rx="18" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
        <rect x="110" y="320" width="140" height="45" fill="rgba(249,115,22,0.25)" stroke="#F97316" strokeWidth="2" />
        <text x="180" y="255" textAnchor="middle" fill="#E2E8F0" fontSize="13" fontFamily="IBM Plex Mono, monospace">STEAM BOILER</text>
        {/* Receiver Vessels */}
        <ellipse cx="400" cy="210" rx="48" ry="72" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
        <ellipse cx="545" cy="210" rx="48" ry="72" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
        <text x="400" y="214" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontFamily="IBM Plex Mono, monospace">VESSEL A</text>
        <text x="545" y="214" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontFamily="IBM Plex Mono, monospace">VESSEL B</text>
        {/* Steam Supply Pipes */}
        <path d="M 180 180 L 180 115 L 545 115 L 545 138" fill="none" stroke="#F97316" strokeWidth="2.5" />
        <line x1="400" y1="115" x2="400" y2="138" stroke="#F97316" strokeWidth="2.5" />
        {/* Suction & Delivery Pipes */}
        <path d="M 400 282 L 400 355 L 660 355" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
        <line x1="545" y1="282" x2="545" y2="355" stroke="#38BDF8" strokeWidth="2.5" />
        <line x1="660" y1="355" x2="660" y2="95" stroke="#38BDF8" strokeWidth="3" />
        <text x="660" y="84" textAnchor="middle" fill="#7DD3FC" fontSize="12" fontFamily="IBM Plex Mono, monospace">WATER DISCHARGE</text>
        <text x="472" y="378" textAnchor="middle" fill="#7DD3FC" fontSize="12" fontFamily="IBM Plex Mono, monospace">MINE SHAFT SUCTION</text>
      </svg>
    );
  }

  if (type === 'newcomen') {
    return (
      <svg
        viewBox="0 0 800 420"
        className="w-full h-auto bg-[#0D2B4E] rounded-lg border border-[#38BDF8]/30"
        role="img"
        aria-label="Thomas Newcomen 1712 Atmospheric Beam Engine blueprint"
      >
        <defs>
          <pattern id="bpGridN" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="420" fill="url(#bpGridN)" />
        <rect x="20" y="20" width="760" height="380" fill="none" stroke="#93C5FD" strokeWidth="1.5" />
        <text x="400" y="54" textAnchor="middle" fill="#F8FAFC" fontSize="18" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          THOMAS NEWCOMEN — ATMOSPHERIC ENGINE (1712)
        </text>
        {/* Walking Beam */}
        <line x1="400" y1="120" x2="400" y2="365" stroke="#94A3B8" strokeWidth="6" />
        <line x1="210" y1="128" x2="590" y2="108" stroke="#E2E8F0" strokeWidth="10" strokeLinecap="round" />
        <circle cx="400" cy="118" r="9" fill="#F97316" />
        <text x="400" y="92" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontFamily="IBM Plex Mono, monospace">ROCKING TIMBER BEAM</text>
        {/* Open-Top Cylinder & Boiler */}
        <rect x="175" y="190" width="76" height="96" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
        <line x1="213" y1="130" x2="213" y2="232" stroke="#E2E8F0" strokeWidth="3" />
        <rect x="180" y="232" width="66" height="14" fill="#38BDF8" />
        <rect x="155" y="294" width="116" height="72" rx="10" fill="rgba(249,115,22,0.22)" stroke="#F97316" strokeWidth="2" />
        <text x="213" y="335" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontFamily="IBM Plex Mono, monospace">BOILER (1–2 PSI)</text>
        <text x="115" y="236" textAnchor="end" fill="#7DD3FC" fontSize="11" fontFamily="IBM Plex Mono, monospace">COLD SPRAY</text>
        {/* Mine Pump Rod */}
        <line x1="585" y1="110" x2="585" y2="365" stroke="#E2E8F0" strokeWidth="3.5" />
        <rect x="562" y="305" width="46" height="60" fill="none" stroke="#38BDF8" strokeWidth="2" />
        <text x="645" y="250" fill="#7DD3FC" fontSize="12" fontFamily="IBM Plex Mono, monospace">MINE PUMP ROD</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 800 420"
      className="w-full h-auto bg-[#0D2B4E] rounded-lg border border-[#38BDF8]/30"
      role="img"
      aria-label="Richard Trevithick 1804 Penydarren High-Pressure Locomotive blueprint"
    >
      <defs>
        <pattern id="bpGridT" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="420" fill="url(#bpGridT)" />
      <rect x="20" y="20" width="760" height="380" fill="none" stroke="#93C5FD" strokeWidth="1.5" />
      <text x="400" y="54" textAnchor="middle" fill="#F8FAFC" fontSize="18" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        RICHARD TREVITHICK — PENYDARREN LOCOMOTIVE (1804)
      </text>
      {/* Rail & Chassis */}
      <line x1="120" y1="348" x2="680" y2="348" stroke="#94A3B8" strokeWidth="4" />
      <rect x="220" y="160" width="320" height="110" rx="14" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
      {/* Return Flue Tube */}
      <path d="M 245 215 L 495 215 L 495 190 L 260 190" fill="none" stroke="#F97316" strokeWidth="4" />
      <text x="375" y="246" textAnchor="middle" fill="#FDBA74" fontSize="12" fontFamily="IBM Plex Mono, monospace">RETURN-FLUE HIGH-PRESSURE BOILER</text>
      {/* Chimney */}
      <rect x="245" y="75" width="32" height="85" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
      <text x="261" y="68" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontFamily="IBM Plex Mono, monospace">EXHAUST CHIMNEY</text>
      {/* Flywheel & Rail Wheels */}
      <circle cx="560" cy="215" r="70" fill="none" stroke="#38BDF8" strokeWidth="3.5" />
      <text x="642" y="215" fill="#7DD3FC" fontSize="11" fontFamily="IBM Plex Mono, monospace">FLYWHEEL</text>
      <circle cx="275" cy="308" r="40" fill="none" stroke="#E2E8F0" strokeWidth="3" />
      <circle cx="485" cy="308" r="40" fill="none" stroke="#E2E8F0" strokeWidth="3" />
      <text x="380" y="376" textAnchor="middle" fill="#94A3B8" fontSize="12" fontFamily="IBM Plex Mono, monospace">IRON RAIL TRACK (PENYDARREN TRAMWAY)</text>
    </svg>
  );
};

export const BlueprintsView: React.FC<BlueprintsViewProps> = ({
  language,
  selectedBlueprintId,
  onSelectBlueprint,
  onLoadStageInSimulator,
  onOpenQuiz,
}) => {
  const t = UI_TRANSLATIONS[language];
  const activeBp =
    BLUEPRINTS.find((b) => b.id === selectedBlueprintId) ?? BLUEPRINTS[0];
  const linkedPioneer =
    PIONEERS.find((p) => p.id === activeBp.pioneerId) ?? PIONEERS[2];

  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(
    activeBp.hotspots[0]?.id ?? null
  );
  const [zoomed, setZoomed] = useState(false);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const activeHotspot =
    activeBp.hotspots.find((h) => h.id === activeHotspotId) ??
    activeBp.hotspots[0];

  const handleSelectPlate = (bpId: string) => {
    onSelectBlueprint(bpId);
    const next = BLUEPRINTS.find((b) => b.id === bpId);
    setActiveHotspotId(next?.hotspots[0]?.id ?? null);
    setZoomed(false);
  };

  return (
    <div className="space-y-8">
      {/* Header & Plate Selector */}
      <div className="space-y-4">
        <div className="max-w-3xl space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
            {t.blueprints.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            {t.blueprints.subheading}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {BLUEPRINTS.map((bp) => {
            const active = bp.id === activeBp.id;
            return (
              <button
                key={bp.id}
                type="button"
                onClick={() => handleSelectPlate(bp.id)}
                className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#38BDF8] text-[#0B1320] border-[#38BDF8] font-semibold'
                    : 'bg-[#131F33] text-[#CBD5E1] border-[#243654] hover:border-[#38BDF8]'
                }`}
              >
                {bp.year} · {bp.drawingNo}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Accession Blueprint Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Blueprint Frame */}
        <div className="lg:col-span-8 bg-[#131F33] border border-[#243654] rounded-xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs text-[#94A3B8] font-mono">
                {t.blueprints.drawingMeta}: {activeBp.drawingNo} · Scale{' '}
                {activeBp.scale} · {activeBp.year}
              </div>
              <h3 className="text-lg font-semibold text-[#F8FAFC] mt-0.5">
                {activeBp.title[language]}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              {activeBp.imagePath && (
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1E293B] border border-[#243654] hover:border-[#38BDF8] text-xs font-medium text-[#E2E8F0] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {zoomed ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.blueprints.zoomReset}</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.blueprints.zoomIn}</span>
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => onLoadStageInSimulator(linkedPioneer.simulatorStage)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F97316] text-[#0B1320] text-xs font-semibold hover:bg-[#FB923C] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.pioneers.loadSimulator}</span>
              </button>
            </div>
          </div>

          {/* Image or Vector Blueprint Container */}
          <div className="relative overflow-auto rounded-lg border border-[#243654] bg-[#070D17]">
            {activeBp.imagePath && !imgFailed[activeBp.id] ? (
              <div
                className={`relative transition-transform duration-200 origin-top-left ${
                  zoomed ? 'w-[155%]' : 'w-full'
                }`}
              >
                <img
                  src={activeBp.imagePath}
                  alt={activeBp.title[language]}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgFailed((prev) => ({ ...prev, [activeBp.id]: true }))
                  }
                  className="w-full h-auto block rounded-lg"
                />
                {/* Interactive Hotspot Markers */}
                {activeBp.hotspots.map((spot, idx) => {
                  const isSelected = activeHotspot?.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                      aria-label={spot.label[language]}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border-2 font-mono text-xs font-bold flex items-center justify-center shadow-md transition-transform cursor-pointer ${
                        isSelected
                          ? 'bg-[#F97316] text-[#0B1320] border-white scale-110'
                          : 'bg-[#0B1320]/90 text-[#38BDF8] border-[#38BDF8] hover:scale-110'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            ) : activeBp.svgType ? (
              <VectorBlueprintPlate type={activeBp.svgType} />
            ) : (
              <div className="p-12 text-center text-sm text-[#94A3B8]">
                {activeBp.title[language]} · {activeBp.drawingNo}
              </div>
            )}
          </div>

          <p className="text-xs text-[#94A3B8]">{activeBp.subtitle[language]}</p>
        </div>

        {/* Right Column: Hotspot Details + Before/After Notes */}
        <div className="lg:col-span-4 space-y-4">
          {activeBp.hotspots.length > 0 && (
            <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-3">
              <div className="text-xs font-semibold text-[#38BDF8]">
                {t.blueprints.hotspotPrompt}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeBp.hotspots.map((spot, idx) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    className={`px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                      activeHotspot?.id === spot.id
                        ? 'bg-[#F97316] text-[#0B1320] border-[#F97316] font-semibold'
                        : 'bg-[#0B1320] text-[#CBD5E1] border-[#243654] hover:border-[#38BDF8]'
                    }`}
                  >
                    #{idx + 1}
                  </button>
                ))}
              </div>

              {activeHotspot && (
                <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-3.5 space-y-1.5">
                  <h4 className="text-sm font-semibold text-[#F8FAFC]">
                    {activeHotspot.label[language]}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                    {activeHotspot.detail[language]}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Before / After / Gain Curatorial Notes */}
          <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-3">
            <h4 className="text-sm font-semibold text-[#F8FAFC]">
              Engineering Gain Summary
            </h4>
            <div className="space-y-2.5 text-xs leading-relaxed">
              <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-3">
                <span className="font-semibold text-[#94A3B8]">
                  {t.pioneers.beforeLabel}:{' '}
                </span>
                <span className="text-[#CBD5E1]">
                  {activeBp.notes.before[language]}
                </span>
              </div>
              <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-3">
                <span className="font-semibold text-[#38BDF8]">
                  {t.pioneers.afterLabel}:{' '}
                </span>
                <span className="text-[#E2E8F0]">
                  {activeBp.notes.after[language]}
                </span>
              </div>
              <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-3">
                <span className="font-semibold text-[#34D399]">
                  {t.pioneers.gainLabel}:{' '}
                </span>
                <span className="text-[#E2E8F0]">
                  {activeBp.notes.gain[language]}
                </span>
              </div>
            </div>

            {activeBp.pioneerId === 'watt' && !imgFailed['watt-concept'] && (
              <div className="pt-2 border-t border-[#243654]">
                <img
                  src="/assets/aistudio/image_67e20be1.png"
                  alt="James Watt Keep the Cylinder Hot concept diagram"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgFailed((prev) => ({ ...prev, 'watt-concept': true }))
                  }
                  className="w-full max-w-[200px] rounded-md border border-[#243654]"
                />
                <p className="text-[11px] text-[#94A3B8] mt-1.5">
                  Thermal isolation principle: working cylinder remains hot.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Multi-Stage Engineering Quiz Banner */}
      <section className="bg-[#131F33] border border-[#243654] rounded-xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-[#F8FAFC] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
            <span>{t.quizView.heading}</span>
          </h3>
          <p className="text-sm text-[#94A3B8] max-w-2xl">
            {t.quizView.subheading}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenQuiz}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#38BDF8] text-[#0B1320] text-xs font-semibold hover:bg-[#7DD3FC] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{t.tabs.quiz}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
};
