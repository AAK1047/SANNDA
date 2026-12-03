import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { work } from "@/lib/site";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel>Selected work</SectionLabel>
          <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            Case studies <span className="text-violet-soft">coming soon.</span>
          </h2>
        </div>
        <p className="max-w-sm text-mute">
          We&apos;re just getting started, and your project could be the first one
          featured here.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {work.map((w, i) => (
          <Reveal key={i} delay={i * 100}>
            <a
              href="#contact"
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-all duration-500 hover:border-violet/60"
            >
              <div
                aria-hidden
                className="absolute -right-16 -top-16 size-64 rounded-full border border-violet/30 transition-transform duration-700 group-hover:scale-125"
              />
              <div
                aria-hidden
                className="absolute -right-6 -top-6 size-36 rounded-full bg-violet/80 transition-transform duration-700 group-hover:scale-110"
              />
              <span className="mb-3 w-fit rounded-full border border-white/25 px-3 py-1 text-xs text-white">
                {w.tag}
              </span>
              <h3 className="font-display text-2xl font-bold text-white">{w.title}</h3>
              <span className="mt-2 text-sm text-violet-light transition-transform group-hover:translate-x-1">
                Let&apos;s talk →
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
