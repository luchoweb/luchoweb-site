const VARIANTS = {
  primary: "bg-cyan-300 text-slate-950 hover:bg-cyan-200",
  secondary: "border border-white/25 text-white hover:bg-white/10",
};

/** Link styled as a button. `newTabLabel` opens it in a new tab and announces it to screen readers. */
export default function ButtonLink({ variant = "primary", newTabLabel, className = "", children, ...props }) {
  const newTab = newTabLabel ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      {...newTab}
      {...props}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-5 py-3 text-base font-semibold transition-colors ${VARIANTS[variant]} ${className}`}
    >
      {children}
      {newTabLabel && <span className="sr-only"> {newTabLabel}</span>}
    </a>
  );
}
