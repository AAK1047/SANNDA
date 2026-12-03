import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { process } from "@/lib/site";

export default function Process() {
  return (
    <section id="process" className="relative border-y border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <Reveal>
          <SectionLabel>How we work</SectionLabel>
          <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            Discover <span className="text-violet-soft">→</span> Build &amp; Edit{" "}
            <span className="text-violet-soft">→</span> Launch &amp; Boost
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-violet via-violet/40 to-transparent md:block"
          />
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          {process.map((p, i) => (
            <Reveal as="li" key={p.step} delay={i * 120} className="relative">
              <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-violet bg-ink font-display text-sm font-bold text-white shadow-[0_0_24px_-4px_rgba(124,58,237,0.8)]">
                {p.step}
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-white">{p.title}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-mute">{p.text}</p>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
