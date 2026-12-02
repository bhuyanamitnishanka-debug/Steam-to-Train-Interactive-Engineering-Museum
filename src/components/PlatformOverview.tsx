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
      'Browse engineering pioneers and blueprints, try custom simulation formulas, and inspect the live telemetry collected by the running simulator.',
  },
];

const roadmapIdeas = [
  {
    icon: Monitor,
    title: 'Broader access and workflows',
    description:
      'Expanded Hindi and Odia support, CAD collaboration pipelines, lab video capture, and multi-monitor workflows are proposed directions—not claims of complete features.',
  },
  {
    icon: Handshake,
    title: 'Sustainable collaboration',
    description:
      'Institutional licensing, sponsored R&D, and contributor revenue sharing are ideas for exploration. They are not current offers or guaranteed programs.',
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
          engineering-learning experience. Explore what is available in this
          proof of concept and what remains a future direction.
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

      <div>
        <h3 className="px-5 pt-5 text-xs font-semibold uppercase tracking-wider text-[#FBBF24] sm:px-6">
          Proposed roadmap and business concepts
        </h3>
        <div className="grid gap-px bg-[#243654] pt-3 sm:grid-cols-2">
          {roadmapIdeas.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="max-w-3xl text-xs leading-5 text-[#8192AA]">
          The simulator presents educational estimates, not engineering design
          or safety certification. See the README for project details and the
          full proposal context.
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
            href="https://github.com/bhuyanamitnishanka-debug/Steam-to-Train-Interactive-Engineering-Museum"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#7DD3FC] transition hover:text-white"
          >
            View repository <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
