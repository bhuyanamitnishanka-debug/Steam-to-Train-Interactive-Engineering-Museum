import { ArrowUpRight, Cpu, Gauge, Handshake, Monitor, Sparkles } from 'lucide-react';

const pillars = [
  {
    icon: Gauge,
    title: 'Interactive engineering learning',
    description:
      'Explore four stages of steam-engine evolution through the simulator, with live pressure, temperature, RPM, efficiency, and tractive-force telemetry.',
  },
  {
    icon: Sparkles,
    title: 'Innovation sandbox',
    description:
      'Connect mechanical concepts to experimentation, custom formulas, telemetry exports, and CAD-oriented contribution workflows.',
  },
  {
    icon: Monitor,
    title: 'Accessible, browser-first design',
    description:
      'A client-side learning experience intended to run on everyday computers and support learning across English, Hindi, and Odia.',
  },
  {
    icon: Handshake,
    title: 'Open collaboration, sustainably',
    description:
      'The proposal explores institutional licensing, sponsored R&D, and contributor revenue sharing as possible paths to long-term sustainability.',
  },
];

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
          Steam-to-Train brings mechanical history together with interactive
          thermodynamics, simulation, and an open engineering-workflow concept.
          Explore the simulator above, then discover the ideas behind the platform.
        </p>
      </div>

      <div className="grid gap-px bg-[#243654] sm:grid-cols-2">
        {pillars.map(({ icon: Icon, title, description }) => (
          <article key={title} className="bg-[#101b2b] p-5 sm:p-6">
            <Icon className="mb-3 text-[#38BDF8]" size={20} aria-hidden="true" />
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#A7B6CA]">{description}</p>
          </article>
        ))}
      </div>

      <div className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="max-w-3xl text-xs leading-5 text-[#8192AA]">
          Roadmap note: multilingual expansion, CAD collaboration pipelines,
          lab video capture, and commercial licensing/revenue-sharing are
          proposed directions and may require future development or validation.
        </p>
        <a
          href="https://github.com/bhuyanamitnishanka-debug/Steam-to-Train-Interactive-Engineering-Museum"
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#7DD3FC] transition hover:text-white"
        >
          View the open-source project <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
