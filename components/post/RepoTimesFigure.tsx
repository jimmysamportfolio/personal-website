import { DotPlot } from "./DotPlot";

/** Median check time per repo, before and after the CI work. */
export function RepoTimesFigure() {
  return (
    <DotPlot
      rows={[
        { name: "Main service", before: 586, after: 183 },
        { name: "Web app 2", before: 379, after: 262 },
        { name: "Web app 1", before: 253, after: 103 },
        { name: "Service 2", before: 206, after: 88 },
        { name: "Integration tests", before: 200, after: 41 },
        { name: "Service 3", before: 166, after: 82 },
      ]}
      ticks={[0, 120, 240, 360, 480, 600]}
      format={(s) => `${(s / 60).toFixed(1)} min`}
      tickFormat={(s) => `${s / 60} min`}
      legend={["Nov 16 to 29", "Dec 1 to 3"]}
      aria="Median check time fell in all six repos. Our main service went from about 10 minutes to about 3."
      tableCaption="Median check time per repo"
      caption="Median wall time of successful merge-queue runs, from CircleCI. Web app 2 uses PR runs. Services 2 and 3 had only a few runs after the change, so treat those two as early."
    />
  );
}
