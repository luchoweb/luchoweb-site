/** How long a project took, what that covers, and how long similar work usually takes. */
export default function BuildTime({ time, scope, typical }) {
  return (
    <p className="border-l-2 border-cyan-300 pl-4 leading-snug">
      <span className="display block text-3xl text-white">{time}</span>{" "}
      <span className="mt-1.5 block text-sm text-slate-300">{scope}</span>{" "}
      <span className="mt-2 block font-semibold text-slate-100">{typical}</span>
    </p>
  );
}
