export default function SectionHeading({ id, title, subtitle, onLight = false }) {
  return (
    <div className="max-w-3xl">
      <h2
        id={id}
        className={`display text-balance text-3xl sm:text-4xl lg:text-5xl ${onLight ? "text-slate-950" : "text-white"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${onLight ? "text-slate-700" : "text-slate-300"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
