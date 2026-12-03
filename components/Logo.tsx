export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight ${className}`}
    >
      <span aria-hidden className="size-3.5 rounded-[5px] bg-violet" />
      <span className="text-cloud">sannda</span>
      <span className="text-violet-soft">STUDIO.</span>
    </span>
  );
}
