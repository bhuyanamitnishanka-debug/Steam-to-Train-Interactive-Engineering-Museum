import React, { useState } from 'react';
import { ArrowRight, Compass, Cpu, FileText } from 'lucide-react';
import { HISTORICAL_SITES, PIONEERS } from '../data/steamData';
import { UI_TRANSLATIONS } from '../data/translations';
import { Language, StageId } from '../types/steam';

interface PioneersViewProps {
  language: Language;
  onLoadStageInSimulator: (stage: StageId) => void;
  onInspectBlueprint: (blueprintId: string) => void;
}

export const PioneersView: React.FC<PioneersViewProps> = ({
  language,
  onLoadStageInSimulator,
  onInspectBlueprint,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [activeSiteId, setActiveSiteId] = useState<string>(HISTORICAL_SITES[0].id);

  const activeSite =
    HISTORICAL_SITES.find((s) => s.id === activeSiteId) ?? HISTORICAL_SITES[0];

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="max-w-3xl space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
          {t.pioneers.heading}
        </h2>
        <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
          {t.pioneers.subheading}
        </p>
      </div>

      {/* Chronological Pioneers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {PIONEERS.map((pioneer, idx) => (
          <article
            key={pioneer.id}
            className="bg-[#131F33] border border-[#243654] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
                <span>
                  0{idx + 1} · {pioneer.lifespan} · {pioneer.location}
                </span>
                <span className="font-mono tabular-nums font-semibold text-[#F97316]">
                  {pioneer.year}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#F8FAFC]">
                  {pioneer.name}
                </h3>
                <p className="text-sm text-[#38BDF8] font-medium mt-0.5">
                  {pioneer.title[language]}
                </p>
              </div>

              {/* Cause-and-effect narrative */}
              <div className="space-y-3 text-sm leading-relaxed">
                <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-3.5">
                  <div className="text-xs font-semibold text-[#F97316] mb-1">
                    {t.pioneers.problemSolvedLabel}
                  </div>
                  <p className="text-[#CBD5E1]">
                    {pioneer.solvedFromPrevious[language]}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-semibold text-[#94A3B8] mb-1">
                    {t.pioneers.breakthroughLabel}
                  </div>
                  <p className="text-[#E2E8F0]">{pioneer.breakthrough[language]}</p>
                </div>

                <div>
                  <div className="text-xs font-semibold text-[#94A3B8] mb-1">
                    {t.pioneers.impactLabel}
                  </div>
                  <p className="text-[#CBD5E1]">{pioneer.impact[language]}</p>
                </div>
              </div>

              {/* Formula Box */}
              <div className="bg-[#070D17] border border-[#243654] rounded-lg p-3.5 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#94A3B8]">
                    {pioneer.formula.title}
                  </span>
                  <code className="text-sm font-mono font-semibold text-[#34D399]">
                    {pioneer.formula.equation}
                  </code>
                </div>
                <p className="text-xs text-[#94A3B8]">
                  {pioneer.formula.explanation[language]}
                </p>
              </div>

              {/* Before vs After Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs pt-1">
                <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-2.5">
                  <div className="text-[#94A3B8] font-semibold mb-1">
                    {t.pioneers.beforeLabel}
                  </div>
                  <div className="text-[#CBD5E1]">
                    {pioneer.beforeAfter.before[language]}
                  </div>
                </div>
                <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-2.5">
                  <div className="text-[#38BDF8] font-semibold mb-1">
                    {t.pioneers.afterLabel}
                  </div>
                  <div className="text-[#E2E8F0]">
                    {pioneer.beforeAfter.after[language]}
                  </div>
                </div>
                <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-2.5">
                  <div className="text-[#34D399] font-semibold mb-1">
                    {t.pioneers.gainLabel}
                  </div>
                  <div className="text-[#E2E8F0]">
                    {pioneer.beforeAfter.gain[language]}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#243654]">
              <button
                type="button"
                onClick={() => onLoadStageInSimulator(pioneer.simulatorStage)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-[#38BDF8] text-[#0B1320] text-xs font-semibold hover:bg-[#7DD3FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.pioneers.loadSimulator}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onInspectBlueprint(pioneer.blueprintId)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-[#1E293B] border border-[#243654] hover:border-[#F97316] text-[#E2E8F0] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.pioneers.inspectBlueprint}</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Historical Geography of Steam Innovation */}
      <section className="bg-[#131F33] border border-[#243654] rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-semibold text-[#F8FAFC] flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#38BDF8]" aria-hidden="true" />
              <span>{t.pioneers.mapTitle}</span>
            </h3>
            <p className="text-sm text-[#94A3B8] mt-1">{t.pioneers.mapSubtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Stylised SVG Britain Engineering Corridor Map */}
          <div className="lg:col-span-6 bg-[#070D17] border border-[#243654] rounded-xl p-4 relative">
            <svg
              viewBox="0 0 100 100"
              className="w-full max-h-[320px] mx-auto"
              role="img"
              aria-label="Map of Britain showing key steam engineering sites"
            >
              {/* Simplified Great Britain outline */}
              <path
                d="M 38 14 L 52 12 L 58 24 L 62 36 L 68 50 L 74 62 L 69 78 L 54 82 L 38 84 L 18 88 L 28 76 L 34 68 L 32 58 L 42 52 L 38 40 L 34 26 Z"
                fill="#131F33"
                stroke="#243654"
                strokeWidth="1.2"
              />
              {/* Railway / Industrial Corridor Lines */}
              <polyline
                points="24,84 39,68 47,57 54,60 48,44"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.35"
                strokeWidth="0.9"
                strokeDasharray="2 2"
              />
              {HISTORICAL_SITES.map((site) => {
                const isSelected = site.id === activeSite.id;
                return (
                  <g
                    key={site.id}
                    className="cursor-pointer"
                    onClick={() => setActiveSiteId(site.id)}
                  >
                    <circle
                      cx={site.x}
                      cy={site.y}
                      r={isSelected ? 3.8 : 2.6}
                      fill={isSelected ? '#F97316' : '#38BDF8'}
                      stroke="#0B1320"
                      strokeWidth="1"
                    />
                    <text
                      x={site.x + 4.5}
                      y={site.y + 1}
                      fill={isSelected ? '#FDBA74' : '#94A3B8'}
                      fontSize="3.4"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {site.name.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Site Selector & Details */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap gap-2">
              {HISTORICAL_SITES.map((site) => (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => setActiveSiteId(site.id)}
                  className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    site.id === activeSite.id
                      ? 'bg-[#F97316] text-[#0B1320] border-[#F97316] font-semibold'
                      : 'bg-[#0B1320] text-[#CBD5E1] border-[#243654] hover:border-[#38BDF8]'
                  }`}
                >
                  {site.name} ({site.year})
                </button>
              ))}
            </div>

            <div className="bg-[#0B1320] border border-[#243654] rounded-xl p-5 space-y-2">
              <div className="text-xs text-[#94A3B8]">
                {activeSite.region} · {activeSite.pioneer} ·{' '}
                <span className="font-mono tabular-nums text-[#F97316]">
                  {activeSite.year}
                </span>
              </div>
              <h4 className="text-lg font-semibold text-[#F8FAFC]">
                {activeSite.name}
              </h4>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                {activeSite.significance[language]}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
