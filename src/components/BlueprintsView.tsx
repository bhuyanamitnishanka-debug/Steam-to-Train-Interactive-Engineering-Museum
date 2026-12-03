import React, { useState } from 'react';
import { ArrowRight, Award, Cpu } from 'lucide-react';
import { BLUEPRINTS, PIONEERS } from '../data/steamData';
import { UI_TRANSLATIONS } from '../data/translations';
import { Language, StageId } from '../types/steam';

interface BlueprintsViewProps {
  language: Language;
  selectedBlueprintId: string;
  onSelectBlueprint: (id: string) => void;
  onLoadStageInSimulator: (stage: StageId) => void;
  onOpenQuiz: () => void;
}

export const BlueprintsView: React.FC<BlueprintsViewProps> = ({
  language,
  selectedBlueprintId,
  onSelectBlueprint,
  onLoadStageInSimulator,
  onOpenQuiz,
}) => {
  const t = UI_TRANSLATIONS[language];
  const activeBlueprint =
    BLUEPRINTS.find((blueprint) => blueprint.id === selectedBlueprintId) ?? BLUEPRINTS[0];
  const linkedPioneer =
    PIONEERS.find((pioneer) => pioneer.id === activeBlueprint.pioneerId) ?? PIONEERS[0];
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(
    activeBlueprint.hotspots[0]?.id ?? null
  );
  const activeHotspot =
    activeBlueprint.hotspots.find((hotspot) => hotspot.id === activeHotspotId) ??
    activeBlueprint.hotspots[0];

  const selectBlueprint = (id: string) => {
    onSelectBlueprint(id);
    const nextBlueprint = BLUEPRINTS.find((blueprint) => blueprint.id === id);
    setActiveHotspotId(nextBlueprint?.hotspots[0]?.id ?? null);
  };

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
          {t.blueprints.heading}
        </h2>
        <p className="text-sm sm:text-base text-[#94A3B8]">
          {t.blueprints.subheading}
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {BLUEPRINTS.map((blueprint) => (
          <button
            key={blueprint.id}
            type="button"
            onClick={() => selectBlueprint(blueprint.id)}
            aria-pressed={blueprint.id === activeBlueprint.id}
            className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
              blueprint.id === activeBlueprint.id
                ? 'border-[#38BDF8] bg-[#38BDF8] text-[#0B1320]'
                : 'border-[#243654] bg-[#131F33] text-[#CBD5E1] hover:border-[#38BDF8]'
            }`}
          >
            {blueprint.year} · {blueprint.drawingNo}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="space-y-4 rounded-xl border border-[#243654] bg-[#131F33] p-4 sm:p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-[#94A3B8]">
                {t.blueprints.drawingMeta}: {activeBlueprint.drawingNo} · {activeBlueprint.year}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[#F8FAFC]">
                {activeBlueprint.title[language]}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onLoadStageInSimulator(linkedPioneer.simulatorStage)}
              className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-3 py-2 text-xs font-semibold text-[#0B1320] hover:bg-[#FB923C]"
            >
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>{t.pioneers.loadSimulator}</span>
            </button>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#243654] bg-[#070D17]">
            {activeBlueprint.imagePath ? (
              <img
                src={activeBlueprint.imagePath}
                alt={activeBlueprint.title[language]}
                className="block h-auto w-full"
              />
            ) : (
              <div className="flex min-h-56 items-center justify-center p-8 text-center text-sm text-[#94A3B8]">
                {activeBlueprint.title[language]} · {activeBlueprint.drawingNo}
              </div>
            )}
          </div>
          <p className="text-xs text-[#94A3B8]">{activeBlueprint.subtitle[language]}</p>
        </section>

        <aside className="space-y-4 lg:col-span-4">
          {activeBlueprint.hotspots.length > 0 && (
            <section className="space-y-3 rounded-xl border border-[#243654] bg-[#131F33] p-5">
              <h3 className="text-sm font-semibold text-[#38BDF8]">
                {t.blueprints.hotspotPrompt}
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeBlueprint.hotspots.map((hotspot, index) => (
                  <button
                    key={hotspot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(hotspot.id)}
                    aria-pressed={activeHotspot?.id === hotspot.id}
                    className={`rounded-md border px-2.5 py-1 text-xs ${
                      activeHotspot?.id === hotspot.id
                        ? 'border-[#F97316] bg-[#F97316] text-[#0B1320]'
                        : 'border-[#243654] bg-[#0B1320] text-[#CBD5E1] hover:border-[#38BDF8]'
                    }`}
                  >
                    #{index + 1}
                  </button>
                ))}
              </div>
              {activeHotspot && (
                <div className="space-y-1 rounded-lg border border-[#243654] bg-[#0B1320] p-3.5">
                  <h4 className="text-sm font-semibold text-[#F8FAFC]">
                    {activeHotspot.label[language]}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#CBD5E1]">
                    {activeHotspot.detail[language]}
                  </p>
                </div>
              )}
            </section>
          )}

          <section className="space-y-3 rounded-xl border border-[#243654] bg-[#131F33] p-5">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Engineering Gain Summary</h3>
            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              <strong className="text-[#94A3B8]">{t.pioneers.beforeLabel}: </strong>
              {activeBlueprint.notes.before[language]}
            </p>
            <p className="text-sm leading-relaxed text-[#E2E8F0]">
              <strong className="text-[#38BDF8]">{t.pioneers.afterLabel}: </strong>
              {activeBlueprint.notes.after[language]}
            </p>
            <p className="text-sm leading-relaxed text-[#E2E8F0]">
              <strong className="text-[#34D399]">{t.pioneers.gainLabel}: </strong>
              {activeBlueprint.notes.gain[language]}
            </p>
          </section>
        </aside>
      </div>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#243654] bg-[#131F33] p-5 sm:p-6">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-[#F8FAFC]">
            <Award className="h-5 w-5 text-[#F97316]" aria-hidden="true" />
            {t.quizView.heading}
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-[#94A3B8]">{t.quizView.subheading}</p>
        </div>
        <button
          type="button"
          onClick={onOpenQuiz}
          className="inline-flex items-center gap-2 rounded-md bg-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-[#0B1320] hover:bg-[#7DD3FC]"
        >
          <span>{t.tabs.quiz}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
};
