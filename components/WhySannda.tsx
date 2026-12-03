import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { reasons } from "@/lib/site";

export default function WhySannda() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <SectionLabel>Why work with Sannda</SectionLabel>
          <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            One team.
            <br />
            <span className="text-violet-soft">Zero juggling.</span>
          </h2>
          <p className="mt-6 max-w-md text-mute">
            Most brands hire a developer, an editor and an ad agency separately,
            then spend their time keeping them in sync. With us, they already are.
          </p>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line">
          {reasons.map((r, i) => (
            <Reveal
              key={r.title}
              delay={i * 100}
              className="flex flex-col gap-2 bg-ink p-8 transition-colors hover:bg-surface md:flex-row md:items-center md:gap-10 md:p-10"
            >
              <h3 className="font-display text-2xl font-bold text-white md:w-56 md:shrink-0">
                {r.title}
              </h3>
              <p className="text-mute">{r.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
