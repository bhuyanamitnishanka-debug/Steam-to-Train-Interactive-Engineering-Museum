import { ArrowUpRight, Cpu, Gauge, Handshake, Monitor, Sparkles } from 'lucide-react';

const availableFeatures = [
  {
    icon: Gauge,
    title: 'Interactive steam-engine simulator',
    description:
      'Explore four historical stages and adjust simulation controls. The app displays pressure, temperature, RPM, efficiency, and tractive-force estimates.',
  },
  {
    icon: Sparkles,
    title: 'Engineering learning workspace',
    description:
      'Browse engineering pioneers and blueprints, try custom simulation formulas, take a quiz, and inspect live telemetry from the simulator.',
  },
];

const roadmapIdeas = [
  {
    icon: Monitor,
    title: 'Broader access and workflows',
    description:
      'Expanded Hindi and Odia support, CAD collaboration pipelines, lab video capture, and multi-monitor workflows are proposals—not claims of complete features.',
  },
  {
    icon: Handshake,
    title: 'Sustainable collaboration',
    description:
      'Institutional licensing, sponsored R&D, and contributor revenue sharing are concepts for exploration, not current offers or guaranteed programs.',
  },
];

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Gauge;
  title: string;
  description: string;
}) {
  return (
    <article className="bg-[#101b2b] p-5 sm:p-6">
      <Icon className="mb-3 text-[#38BDF8]" size={20} aria-hidden="true" />
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#A7B6CA]">{description}</p>
    </article>
  );
}

export function PlatformOverview() {
  return (
    <section
      aria-labelledby="platform-overview-title"
      className="mt-8 overflow-hidden rounded-2xl border border-[#243654] bg-gradient-to-br from-[#101d30] to-[#0d1726]"
    >
      <div className="border-b border-[#243654] px-5 py-6 sm:px-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-3 py-1 text-xs font-medium text-[#7DD3FC]">
          <Cpu size={14} aria-hidden="true" />
          Browser-first EdTech & engineering innovation
        </div>
        <h2 id="platform-overview-title" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          From steam history to hands-on engineering
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[#B8C6D9] sm:text-base">
          Steam-to-Train connects mechanical history with an interactive
          engineering-learning experience. This overview follows the README:
          what the proof of concept does today, what remains proposed, and the
          broader project context.
        </p>
      </div>

      <div className="border-b border-[#243654]">
        <h3 className="px-5 pt-5 text-xs font-semibold uppercase tracking-wider text-[#7DD3FC] sm:px-6">
          Available in this proof of concept
        </h3>
        <div className="grid gap-px bg-[#243654] pt-3 sm:grid-cols-2">
          {availableFeatures.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>

      <div className="border-b border-[#243654]">
        <h3 className="px-5 pt-5 text-xs font-semibold uppercase tracking-wider text-[#FBBF24] sm:px-6">
          Proposed roadmap and business concepts
        </h3>
        <div className="grid gap-px bg-[#243654] pt-3 sm:grid-cols-2">
          {roadmapIdeas.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>

      <details className="group border-b border-[#243654] px-5 py-5 sm:px-8">
        <summary className="cursor-pointer text-sm font-semibold text-[#7DD3FC] marker:text-[#7DD3FC]">
          Read the project and proposal notes
        </summary>
        <div className="mt-5 grid gap-6 text-sm leading-6 text-[#B8C6D9] md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-white">Purpose and problem</h3>
            <p className="mt-2">
              The project aims to make mechanical-engineering concepts easier
              to explore through browser-based learning, simulation controls,
              historical context, and accessible experimentation—without
              requiring learners to install specialized desktop simulation
              software for this proof of concept.
            </p>
            <h3 className="mt-5 font-semibold text-white">Technology today</h3>
            <p className="mt-2">
              The current application uses React, TypeScript, Vite, Tailwind
              CSS, and browser APIs. It is not a Vanilla JavaScript-only app.
              The simulator provides educational estimates, not validated
              engineering design or safety certification.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white">Clean-tech portfolio concept</h3>
            <p className="mt-2">
              The founder describes a separate Biogas-Ghati-Yantra CCHP data
              center concept involving biogas steam generation, mechanical
              water-pumping loops, and absorption cooling. It is distinct from
              this software project and requires independent engineering,
              performance, and safety validation.
            </p>
            <h3 className="mt-5 font-semibold text-white">SelectUSA inquiry draft</h3>
            <p className="mt-2">
              The README includes a customizable founder inquiry letter about
              potential U.S. R&D partnerships and startup pathways. Verify
              personal details, eligibility, and technical claims before use.
            </p>
          </div>
          <blockquote className="border-l-2 border-[#38BDF8] pl-4 text-[#D4E1F0] md:col-span-2">
            Steam-to-Train turns the history of steam power into an interactive
            browser-based learning sandbox. Learners can explore four stages of
            engine development, study pioneering engineers, and experiment
            with simulation controls and telemetry.
            <footer className="mt-2 text-xs text-[#8192AA]">30-second project pitch</footer>
          </blockquote>
        </div>
      </details>

      <div className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="max-w-3xl text-xs leading-5 text-[#8192AA]">
          Roadmap, licensing, revenue-sharing, and clean-tech statements describe
          proposals or separate concepts, not guaranteed services or validated
          engineering outcomes. See the README for the full proposal letter and
          project details.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a
            href="https://bhuyanamitnishanka-debug.github.io/Steam-to-Train-Interactive-Engineering-Museum/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#7DD3FC] transition hover:text-white"
          >
            Open live site <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a
            href="https://github.com/bhuyanamitnishanka-debug/Steam-to-Train-Interactive-Engineering-Museum/blob/main/README.md"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#7DD3FC] transition hover:text-white"
          >
            Read full README <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
