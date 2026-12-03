type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
};

const styles = {
  primary:
    "bg-violet text-white hover:bg-violet-soft shadow-[0_0_40px_-8px_rgba(124,58,237,0.7)]",
  ghost: "border border-white/25 text-white hover:border-white hover:bg-white/5",
  light: "bg-white text-ink hover:bg-cloud",
};

export default function Button({ href, children, variant = "primary", className = "" }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${styles[variant]} ${className}`}
    >
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}
