/** Median check time per repo, before and after, as a dot plot. Static. */
const REPOS: { name: string; before: number; after: number }[] = [
  { name: "cedar-service", before: 586, after: 183 },
  { name: "cedar-roots", before: 379, after: 262 },
  { name: "cedar-ui", before: 253, after: 103 },
  { name: "cedar-engine", before: 206, after: 88 },
  { name: "integration suite", before: 200, after: 41 },
  { name: "cedar-chat-engine", before: 166, after: 82 },
];
const L = 132, R = 586, MAX = 600, TOP = 40, ROW = 30;
const X = (s: number) => L + (s / MAX) * (R - L);
const min = (s: number) => `${(s / 60).toFixed(1)} min`;

export function RepoTimesFigure() {
  const h = TOP + REPOS.length * ROW + 22;
  return (
    <figure>
      <div className="frame"><div className="inner">
        <svg viewBox={`0 0 600 ${h}`} role="img" aria-label="Median check time fell in all six repos. cedar-service, our main service, went from about 10 minutes to about 3.">
          <g className="lg-row">
            <circle className="rt-before" cx="6" cy="12" r="5" />
            <text className="lbl" x="16" y="16">Nov 16 to 29</text>
            <circle className="rt-after" cx="120" cy="12" r="5" />
            <text className="lbl" x="130" y="16">Dec 1 to 3</text>
          </g>
          {[0, 120, 240, 360, 480, 600].map((s) => (
            <g key={s}>
              <line className="grid" x1={X(s)} x2={X(s)} y1={TOP - 8} y2={h - 20} />
              <text className="ax xa" x={X(s)} y={h - 4}>{s / 60} min</text>
            </g>
          ))}
          {REPOS.map((r, i) => {
            const y = TOP + i * ROW + 6;
            return (
              <g key={r.name}>
                <text className="lbl" x="0" y={y + 4}>{r.name}</text>
                <line className="rt-link" x1={X(r.after)} x2={X(r.before)} y1={y} y2={y} />
                <circle className="rt-before" cx={X(r.before)} cy={y} r="5" />
                <circle className="rt-after" cx={X(r.after)} cy={y} r="5" />
                <text className="dl" x={X(r.after) - 10} y={y + 4} textAnchor="end">{min(r.after)}</text>
              </g>
            );
          })}
        </svg>
        <table className="sr-only">
          <caption>Median check time per repo</caption>
          <thead><tr><th scope="col">Repo</th><th scope="col">Nov 16 to 29</th><th scope="col">Dec 1 to 3</th></tr></thead>
          <tbody>
            {REPOS.map((r) => <tr key={r.name}><td>{r.name}</td><td>{min(r.before)}</td><td>{min(r.after)}</td></tr>)}
          </tbody>
        </table>
      </div></div>
      <figcaption>Median wall time of successful merge-queue runs, from CircleCI. cedar-roots uses PR runs. cedar-engine and cedar-chat-engine had only a few runs after the change, so treat those two as early.</figcaption>
    </figure>
  );
}
