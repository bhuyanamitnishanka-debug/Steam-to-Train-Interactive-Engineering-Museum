import React, { useState } from 'react';
import { BookOpen, Code2, Cpu, Monitor, Wrench } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/steamData';
import { UI_TRANSLATIONS } from '../data/translations';
import { Language } from '../types/steam';
<img
  src={`${import.meta.env.BASE_URL}assets/aistudio/image_501e8478.png`}
  alt="Triple-Monitor One-CPU Engineering Workstation running CAD, Steam-to-Train Live Simulator, and source code"
  referrerPolicy="no-referrer"
  onError={() => setImgError(true)}
  className="w-full h-full object-cover min-h-[260px]"
/>
interface WorkstationViewProps {
  language: Language;
}

export const WorkstationView: React.FC<WorkstationViewProps> = ({ language }) => {
  const t = UI_TRANSLATIONS[language];
  const [searchTerm, setSearchTerm] = useState('');
  const [imgError, setImgError] = useState(false);

  const filteredTerms = GLOSSARY_TERMS.filter((item) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      item.term[language].toLowerCase().includes(q) ||
      item.definition[language].toLowerCase().includes(q) ||
      item.category.includes(q)
    );
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="max-w-3xl space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
          {t.workstation.heading}
        </h2>
        <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
          {t.workstation.subheading}
        </p>
      </div>

      {/* Triple-Monitor Workstation Conceptual Hero + 3-Screen Breakdown */}
      <section className="bg-[#131F33] border border-[#243654] rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative bg-[#070D17]">
            {!imgError ? (
              <img
                src="/assets/aistudio/image_501e8478.png"
                alt="Triple-Monitor One-CPU Engineering Workstation running CAD, Steam-to-Train Live Simulator, and source code"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover min-h-[260px]"
              />
            ) : (
              <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center">
                <Monitor className="w-10 h-10 text-[#38BDF8] mb-2" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#F8FAFC]">
                  Triple-Monitor One-CPU Engineering Workstation
                </span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-center gap-4">
            <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-4">
              <div className="text-xs font-mono text-[#F97316] mb-1">
                Screen 01 · Left Display
              </div>
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                3D CAD &amp; Product Design
              </h3>
              <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed">
                AutoCAD (<code className="text-[#38BDF8]">.dwg / .dxf</code>) &amp;
                SolidWorks (<code className="text-[#38BDF8]">.sldprt / .step</code>)
                modeling for multi-tube boilers, pistons, and locomotive linkages.
              </p>
            </div>

            <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-4">
              <div className="text-xs font-mono text-[#38BDF8] mb-1">
                Screen 02 · Center Display
              </div>
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                Live Physics &amp; Telemetry
              </h3>
              <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed">
                Real-time HTML5 Canvas simulation, PSI pressure curves, thermal
                efficiency verification, and browser WebM lab capture.
              </p>
            </div>

            <div className="bg-[#0B1320] border border-[#243654] rounded-lg p-4">
              <div className="text-xs font-mono text-[#34D399] mb-1">
                Screen 03 · Right Display
              </div>
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                Code &amp; GitHub Collaboration
              </h3>
              <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed">
                Single workstation CPU synchronized across browser-native editors
                and AI coding workflows to test thermodynamic modules and submit
                clean Pull Requests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open-Source Contributor Tracks */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-[#F8FAFC]">
          {t.workstation.tracksHeading}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-3">
            <Code2 className="w-5 h-5 text-[#38BDF8]" aria-hidden="true" />
            <h4 className="text-base font-semibold text-[#F8FAFC]">
              Track 01 · Software &amp; Simulation
            </h4>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Contribute thermodynamic calculation kernels, 2D/3D particle renderers,
              telemetry exporters, accessibility controls, and regional translations
              (English, Hindi, Odia, and beyond).
            </p>
            <div className="text-xs font-mono text-[#94A3B8] pt-2 border-t border-[#243654]">
              Zero-backend static bundle · TypeScript + HTML5 Canvas
            </div>
          </div>

          <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-3">
            <Wrench className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
            <h4 className="text-base font-semibold text-[#F8FAFC]">
              Track 02 · Mechanical &amp; CAD Design
            </h4>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Submit AutoCAD (<code className="text-[#38BDF8]">.dwg / .dxf</code>)
              and SolidWorks (<code className="text-[#38BDF8]">.sldprt / .step</code>)
              assemblies under 25 MB alongside exported SVG/PNG blueprint plates for
              browser preview.
            </p>
            <div className="text-xs font-mono text-[#94A3B8] pt-2 border-t border-[#243654]">
              cad-models/autocad/ · cad-models/solidworks/
            </div>
          </div>

          <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-3">
            <Cpu className="w-5 h-5 text-[#34D399]" aria-hidden="true" />
            <h4 className="text-base font-semibold text-[#F8FAFC]">
              Track 03 · Educators &amp; Historians
            </h4>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Author classroom lesson guides, historical source citations, quiz
              assessments, and cause-and-effect engineering problem breakdowns for
              schools, museums, and makerspaces.
            </p>
            <div className="text-xs font-mono text-[#94A3B8] pt-2 border-t border-[#243654]">
              STEM Curriculum · Museum Accession Plates
            </div>
          </div>
        </div>
      </section>

      {/* Searchable Engineering Glossary */}
      <section className="bg-[#131F33] border border-[#243654] rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-[#F8FAFC] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#38BDF8]" aria-hidden="true" />
            <span>{t.workstation.glossaryHeading}</span>
          </h3>

          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.workstation.glossarySearchPlaceholder}
            aria-label={t.workstation.glossaryHeading}
            className="w-full sm:w-72 bg-[#0B1320] border border-[#243654] rounded-md px-3 py-1.5 text-sm text-[#E2E8F0] placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTerms.map((item) => (
            <div
              key={item.id}
              className="bg-[#0B1320] border border-[#243654] rounded-lg p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span className="capitalize">{item.category}</span>
                {item.unit && <span className="font-mono">{item.unit}</span>}
              </div>
              <h4 className="text-sm font-semibold text-[#F8FAFC]">
                {item.term[language]}
              </h4>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                {item.definition[language]}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
