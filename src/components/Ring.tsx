import { formatPercentage } from "../helper";

/** Share of the whole budget already spent, as a ring that draws itself once. */
const Ring = ({ ratio, label }: { ratio: number; label: string }) => {
  const pct = Math.min(1, Math.max(0, ratio));
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className={`ring${ratio > 1 ? " ring--over" : ""}`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="ring-track" cx="60" cy="60" r={r} />
        <circle
          className="ring-fill"
          cx="60"
          cy="60"
          r={r}
          style={{ "--c": c, "--off": c * (1 - pct) } as React.CSSProperties}
        />
      </svg>
      <div className="ring-text">
        <strong>{formatPercentage(ratio)}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
};
export default Ring;
