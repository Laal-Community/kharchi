import { formatPercentage } from "../helper";

/** A bar that fills in once when it appears. Over 100% turns red. */
const Progress = ({ value, max }: { value: number; max: number }) => {
  const ratio = max > 0 ? value / max : 0;
  const pct = Math.min(1, Math.max(0, ratio));
  return (
    <div
      className={`bar${ratio > 1 ? " bar--over" : ""}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(ratio * 100)}
      aria-valuetext={formatPercentage(ratio)}
    >
      <span style={{ "--p": pct } as React.CSSProperties} />
    </div>
  );
};
export default Progress;
