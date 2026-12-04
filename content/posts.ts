export type Post = {
  slug: string;
  title: string;
  /** ISO date the post was published. */
  date: string;
  /** Key of the hover preview pane in components/Peek.tsx. */
  peek: string;
};

/** Every post, newest first. */
export const POSTS: Post[] = [
  { slug: "the-codebase-is-the-prompt", title: "The Codebase Is the Prompt", date: "2026-12-03", peek: "prompt" },
  { slug: "making-ci-fast-again", title: "Making CI Fast Again", date: "2026-12-03", peek: "ci" },
  { slug: "building-a-software-factory", title: "Building a Software Factory", date: "2026-11-12", peek: "factory" },
];

export const postMonth = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
