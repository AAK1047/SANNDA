export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-violet-light">
      {children}
    </p>
  );
}
