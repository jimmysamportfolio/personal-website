/** A before-and-after dot plot, one row per item. Static. */
export type DotRow = { name: string; before: number; after: number };

type Props = {
  rows: DotRow[];
  ticks: number[];
  format: (v: number) => string;
  tickFormat?: (v: number) => string;
  legend: [before: string, after: string];
  aria: string;
  tableCaption: string;
  caption: string;
};

const L = 132, R = 586, TOP = 40, ROW = 30;

export function DotPlot({ rows, ticks, format, tickFormat = format, legend, aria, tableCaption, caption }: Props) {
  const max = ticks[ticks.length - 1];
  const X = (v: number) => L + (v / max) * (R - L);
  const h = TOP + rows.length * ROW + 22;
  return (
    <figure>
      <div className="frame"><div className="inner">
        <svg viewBox={`0 0 600 ${h}`} role="img" aria-label={aria}>
          <circle className="rt-before" cx="6" cy="12" r="5" />
          <text className="lbl" x="16" y="16">{legend[0]}</text>
          <circle className="rt-after" cx="120" cy="12" r="5" />
          <text className="lbl" x="130" y="16">{legend[1]}</text>
          {ticks.map((v) => (
            <g key={v}>
              <line className="grid" x1={X(v)} x2={X(v)} y1={TOP - 8} y2={h - 20} />
              <text className="ax xa" x={X(v)} y={h - 4}>{tickFormat(v)}</text>
            </g>
          ))}
          {rows.map((r, i) => {
            const y = TOP + i * ROW + 6;
            return (
              <g key={r.name}>
                <text className="lbl" x="0" y={y + 4}>{r.name}</text>
                <line className="rt-link" x1={X(r.after)} x2={X(r.before)} y1={y} y2={y} />
                <circle className="rt-before" cx={X(r.before)} cy={y} r="5" />
                <circle className="rt-after" cx={X(r.after)} cy={y} r="5" />
                <text className="dl" x={X(r.after) - 10} y={y + 4} textAnchor="end">{format(r.after)}</text>
              </g>
            );
          })}
        </svg>
        <table className="sr-only">
          <caption>{tableCaption}</caption>
          <thead><tr><th scope="col">Item</th><th scope="col">{legend[0]}</th><th scope="col">{legend[1]}</th></tr></thead>
          <tbody>
            {rows.map((r) => <tr key={r.name}><td>{r.name}</td><td>{format(r.before)}</td><td>{format(r.after)}</td></tr>)}
          </tbody>
        </table>
      </div></div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
