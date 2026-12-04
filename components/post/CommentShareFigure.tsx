import { DotPlot } from "./DotPlot";

/** Share of code lines that are comments, per repo, before and after the comment cut. */
export function CommentShareFigure() {
  return (
    <DotPlot
      rows={[
        { name: "Service 3", before: 22.4, after: 3.4 },
        { name: "Web app 1", before: 19.6, after: 2.5 },
        { name: "Service 2", before: 18.5, after: 4.4 },
        { name: "Web app 2", before: 17.2, after: 1.4 },
        { name: "Main service", before: 19.3, after: 19.3 },
      ]}
      ticks={[0, 5, 10, 15, 20, 25]}
      format={(v) => `${v}%`}
      legend={["Before the cut", "After"]}
      aria="Comment share fell from 17 to 22 percent to under 5 percent in four repos. Our main service hasn't started yet."
      tableCaption="Comment lines as a share of code lines"
      caption="Comment lines as a share of TypeScript lines, from the counting scripts committed to each repo. Our main service hasn't started yet."
    />
  );
}
