import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { services } from "@/lib/site";

const icons: Record<string, React.ReactNode> = {
  Websites: (
    <path d="M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01" />
  ),
  Apps: (
    <path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2" />
  ),
  "Video Editing": (
    <path d="M3 6h13v12H3zM16 10l5-3v10l-5-3" />
  ),
  "Digital Marketing": (
    <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
  ),
};

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel>What we do</SectionLabel>
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            Everything your brand needs online
          </h2>
        </div>
        <p className="max-w-sm text-mute">
          From the first line of code to the last frame of video to the ad that
          brings customers in, one team handles all of it.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 90}>
            <article className="card-top group relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-all duration-500 hover:-translate-y-1 hover:border-violet/50 md:p-10">
              <div
                aria-hidden
                className="absolute -right-24 -top-24 size-56 rounded-full bg-violet opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
              />
              <div className="flex items-start justify-between">
                <span className="text-sm font-semibold text-violet-light">{s.no}</span>
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="size-9 fill-none stroke-violet-soft transition-transform duration-500 group-hover:scale-110"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icons[s.title]}
                </svg>
              </div>
              <h3 className="mt-6 font-display text-3xl font-bold text-white">{s.title}</h3>
              <p className="mt-3 text-mute">{s.blurb}</p>
              <ul className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-cloud">
                    <span aria-hidden className="size-1.5 rounded-full bg-violet-soft" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
