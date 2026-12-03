const words = [
  "Websites",
  "Mobile Apps",
  "Reels & Shorts",
  "Brand Films",
  "Meta Ads",
  "SEO",
  "Social Media",
  "UI / UX",
  "E-commerce",
  "Motion Graphics",
];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-line bg-surface/50 py-6 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
    >
      <div className="animate-marquee flex w-max gap-10">
        {row.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-2xl font-semibold text-white/80 md:text-3xl"
          >
            {w}
            <span className="size-2.5 rounded-[3px] bg-violet" />
          </span>
        ))}
      </div>
    </div>
  );
}
