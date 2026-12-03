import Button from "./Button";
import { services, site, whatsappLink } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-20 pt-32 md:items-center md:pb-24"
    >
      {/* Brochure-style orb + rings */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float absolute -right-[18vw] -top-[22vw] size-[62vw] max-h-[820px] max-w-[820px] rounded-full bg-violet md:-right-[8vw] md:-top-[14vw] md:size-[46vw]" />
        <div className="absolute -right-[30vw] -top-[34vw] size-[86vw] max-h-[1100px] max-w-[1100px] rounded-full border border-violet/25 md:-right-[16vw] md:-top-[24vw] md:size-[64vw]" />
        <div className="animate-spin-slow absolute -right-[30vw] -top-[34vw] size-[86vw] max-h-[1100px] max-w-[1100px] md:-right-[16vw] md:-top-[24vw] md:size-[64vw]">
          <span className="absolute left-[14%] top-[86%] size-2 rounded-full bg-violet-light shadow-[0_0_16px_4px_rgba(167,139,250,0.6)]" />
        </div>
        <div className="absolute -bottom-[30vw] -left-[20vw] size-[50vw] rounded-full border border-violet/20 md:-bottom-[18vw] md:-left-[10vw] md:size-[30vw]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <p className="reveal is-visible text-xs font-semibold uppercase tracking-[0.3em] text-violet-light">
          Digital Studio · {site.location} · Est. {site.established}
        </p>

        <h1 className="mt-6 font-display text-[19vw] font-bold leading-[0.9] tracking-tight text-white sm:text-8xl md:text-[9rem] lg:text-[11rem]">
          <span className="block">Build.</span>
          <span className="block">Edit.</span>
          <span className="block text-violet-soft">Grow.</span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-lg leading-relaxed text-mute md:text-xl">
              {site.tagline}. Websites, apps, videos and brand growth,{" "}
              <span className="text-white">all under one roof.</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={whatsappLink}>Start a project</Button>
              <Button href="#services" variant="ghost">
                What we do
              </Button>
            </div>
          </div>

          <ul className="flex flex-wrap gap-2.5 md:max-w-md md:justify-end">
            {services.map((s) => (
              <li key={s.title}>
                <a
                  href="#services"
                  className="inline-block rounded-full border border-white/30 px-5 py-2 text-sm text-white transition-colors hover:border-violet hover:bg-violet"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
