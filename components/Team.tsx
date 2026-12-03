import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { team } from "@/lib/site";

export default function Team() {
  return (
    <section id="team" className="relative overflow-hidden border-y border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <Reveal className="text-center">
          <SectionLabel>The team</SectionLabel>
          <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            Six people. <span className="text-violet-soft">One name.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-mute">
            Sannda isn&apos;t just a name. It&apos;s us: every letter is the first
            initial of one of the six founders.
          </p>
        </Reveal>

        {/* Big letters spelling the name */}
        <Reveal
          delay={100}
          className="mt-14 flex justify-center gap-1 font-display text-[18vw] font-bold leading-none tracking-tight md:text-[10rem]"
        >
          {team.map((m, i) => (
            <span
              key={i}
              aria-hidden
              className="text-cloud transition-colors duration-300 hover:text-violet-soft"
            >
              {m.letter.toLowerCase()}
            </span>
          ))}
          <span className="sr-only">sannda</span>
        </Reveal>

        <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {team.map((m, i) => (
            <Reveal as="li" key={i} delay={i * 80}>
              <article className="card-top group h-full rounded-3xl border border-line bg-ink p-5 text-center transition-all duration-500 hover:-translate-y-1.5 hover:border-violet/60">
                <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-br from-violet/30 via-surface-2 to-surface">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={m.photo}
                      alt={m.name}
                      className="size-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center font-display text-7xl font-bold text-white/90 transition-transform duration-500 group-hover:scale-110">
                      {m.letter}
                    </span>
                  )}
                  <span className="absolute left-3 top-3 flex size-7 items-center justify-center rounded-lg bg-violet font-display text-sm font-bold text-white">
                    {m.letter}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{m.name}</h3>
                <p className="mt-1 text-xs text-mute">{m.role}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
