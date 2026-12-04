/** Recorded app imports inside our database layer, one step per merged PR. Static. */
const COUNTS = [103, 91, 89, 73, 63, 52, 45, 34, 27, 22, 18, 15, 12, 0];
const L = 40, R = 586, T = 26, B = 176, MAX = 110;
const X = (i: number) => L + (i / (COUNTS.length - 1)) * (R - L);
const Y = (v: number) => B - (v / MAX) * (B - T);

export function RatchetFigure() {
  const d = COUNTS.map((v, i) => (i ? `H${X(i).toFixed(1)}V${Y(v).toFixed(1)}` : `M${X(0)},${Y(v).toFixed(1)}`)).join("");
  return (
    <figure>
      <div className="frame"><div className="inner">
        <svg viewBox="0 0 600 212" role="img" aria-label="The lint rule landed with 103 recorded imports. Merged PRs took the count to zero over four days, and it never went up.">
          {[0, 50, 100].map((v) => (
            <g key={v}>
              <line className={v ? "grid" : "axis"} x1={L} x2={R} y1={Y(v)} y2={Y(v)} />
              <text className="ax ya" x={L - 8} y={Y(v) + 3.5}>{v}</text>
            </g>
          ))}
          <path className="line" d={d} />
          {COUNTS.map((v, i) => <circle key={i} className="pt" cx={X(i)} cy={Y(v)} r="3.5" />)}
          <text className="dl" x={X(0) + 8} y={Y(103) - 8}>103 recorded when the rule landed</text>
          <text className="dl" x={R} y="66" textAnchor="end">At 0, the layer became its own TypeScript project</text>
          <text className="small" x={L} y="204">Nov 26</text>
          <text className="small" x={R} y="204" textAnchor="end">Nov 29</text>
          <text className="small" x={(L + R) / 2} y="204" textAnchor="middle">each step is a merged PR</text>
        </svg>
      </div></div>
      <figcaption>Counts from the suppressions file after each merge in our main service. A new import fails lint, so the line can only go down.</figcaption>
    </figure>
  );
}
