/** Where a repeated agent mistake should be fixed, widest layer first, with one real example per layer. Static. */
const LAYERS = [
  { name: "Architecture", ex: "The database layer stopped importing app code" },
  { name: "Types", ex: "Shared shapes imported from one place, not restated" },
  { name: "Lint", ex: "A new violation fails, and the message names the fix" },
  { name: "Tests", ex: "A spec fails if config imports more than 25 files" },
  { name: "Docs", ex: "Always-loaded rules cut from 1,177 lines to 60" },
];
const TOP = 8, H = 38, GAP = 6, W0 = 236, W1 = 92, CX = 124;

export function PyramidFigure() {
  const n = LAYERS.length;
  const w = (i: number) => W0 - ((W0 - W1) * i) / (n - 1);
  return (
    <figure>
      <div className="frame"><div className="inner">
        <svg viewBox={`0 0 600 ${TOP + n * (H + GAP)}`} role="img" aria-label="An upside-down pyramid. Fix a repeated mistake in the widest layer that can hold it: architecture first, then types, then lint, then tests, and docs last.">
          {LAYERS.map((l, i) => {
            const y = TOP + i * (H + GAP), a = w(i) / 2, b = (i < n - 1 ? w(i + 1) : W1 * 0.8) / 2;
            return (
              <g key={l.name}>
                <path className={i === 0 ? "py py-top" : "py"} d={`M${CX - a},${y} H${CX + a} L${CX + b},${y + H} H${CX - b} Z`} />
                <text className={i === 0 ? "py-t on" : "py-t"} x={CX} y={y + H / 2 + 4.5} textAnchor="middle">{l.name}</text>
                <line className="py-rule" x1={CX + a + 10} x2={262} y1={y + H / 2} y2={y + H / 2} />
                <text className="lbl" x="272" y={y + H / 2 + 4.5}>{l.ex}</text>
              </g>
            );
          })}
        </svg>
        <ol className="sr-only">
          {LAYERS.map((l) => <li key={l.name}>{l.name}: {l.ex}</li>)}
        </ol>
      </div></div>
      <figcaption>Lauren Tan&apos;s inverse pyramid, as pstack teaches it. Each example on the right is a change we made in the last two weeks.</figcaption>
    </figure>
  );
}
