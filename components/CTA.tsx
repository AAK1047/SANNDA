import Button from "./Button";
import Reveal from "./Reveal";
import { mailto, site, whatsappLink } from "@/lib/site";

export default function CTA() {
  return (
    <section id="contact" className="px-4 pb-6 md:px-6">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-violet px-6 py-20 md:px-16 md:py-28">
          <div aria-hidden className="absolute -right-32 -top-32 -z-10 size-96 rounded-full border border-white/25" />
          <div aria-hidden className="absolute -bottom-40 -left-20 -z-10 size-[28rem] rounded-full bg-white/10" />

          <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                Got a project?
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.02] text-white md:text-7xl">
                Let&apos;s build something great.
              </h2>
              <p className="mt-5 text-lg text-white/80">
                Talk to our team about your next project. We usually reply within a day.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href={whatsappLink} variant="light">
                  {site.contact.whatsapp ? "Chat on WhatsApp" : "Start a project"}
                </Button>
                <Button href={mailto} variant="ghost" className="border-white/50">
                  Email us
                </Button>
              </div>
            </div>

            <ul className="space-y-2 text-right font-semibold text-white max-lg:text-left">
              <li>
                <a href={mailto} className="hover:underline">
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={site.url} className="hover:underline">
                  {site.url.replace(/^https?:\/\//, "")}
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${site.contact.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  @{site.contact.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
