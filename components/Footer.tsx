import Logo from "./Logo";
import { instagramLink, mailto, services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-10">
      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo className="text-2xl" />
          <p className="mt-4 max-w-xs text-sm text-mute">{site.tagline}.</p>
          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-white/60">
            {site.location} · Est. {site.established}
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-light">
            Services
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-mute">
            {services.map((s) => (
              <li key={s.title}>
                <a href="#services" className="hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-light">
            Contact
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-mute">
            <li>
              <a href={mailto} className="hover:text-white">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Instagram @{site.contact.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        aria-hidden
        className="mt-20 select-none text-center font-display text-[22vw] font-bold leading-[0.8] tracking-tighter text-white/[0.04] lg:text-[16rem]"
      >
        sannda
      </div>

      <div className="mt-6 flex flex-col justify-between gap-3 border-t border-line pt-6 text-xs text-mute sm:flex-row">
        <p>© {new Date().getFullYear()} Sannda Studio. All rights reserved.</p>
        <p>Build. Edit. Grow.</p>
      </div>
    </footer>
  );
}
