export type FeatureImage = {
  label: string;
  src: string;
  alt: string;
};

export type Feature = {
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  shortcuts: string[];
  images: [FeatureImage, FeatureImage];
};

export const features: Feature[] = [
  {
    eyebrow: "Agents edit your notes",
    title: "Messy notes in,",
    accent: "clean pages out.",
    text: "Ask your agent to tidy a page. It reads the note, rewrites it with headings, tables and to-dos, and the change lands right in the editor.",
    shortcuts: ["⌘J", "@ page", "/ commands"],
    images: [
      { label: "Before", src: "/shots/meeting-before.webp", alt: "A messy meeting note written in one long line" },
      { label: "After", src: "/shots/meeting-after.webp", alt: "The same meeting note cleaned up by an agent" },
    ],
  },
  {
    eyebrow: "Study guides",
    title: "Lecture scribbles become",
    accent: "a study guide.",
    text: "Mermaid flowcharts, colored tables, math equations and callouts are built into the editor, so an agent can turn class notes into something you can revise from.",
    shortcuts: ["Mermaid", "Tables", "Math"],
    images: [
      { label: "Flowchart", src: "/shots/study-flowchart.webp", alt: "A biology note with a Mermaid flowchart" },
      { label: "Table", src: "/shots/study-table.webp", alt: "A biology note with a colored key-terms table" },
    ],
  },
  {
    eyebrow: "For developers",
    title: "A bug tracker that",
    accent: "stays on your disk.",
    text: "Keep bug notes as tables with colors and resizable columns, then sketch the flow as a diagram. Code blocks sit right next to them.",
    shortcuts: ["Code blocks", "[[ backlinks", "Diagrams"],
    images: [
      { label: "Table", src: "/shots/bug-table.webp", alt: "A bug tracker table inside Folio Note" },
      { label: "Flow", src: "/shots/bug-flow.webp", alt: "A bug flow diagram inside Folio Note" },
    ],
  },
  {
    eyebrow: "Review every change",
    title: "Nothing changes",
    accent: "without your say.",
    text: "Agent edits wait for you: Keep all, Revert all, or review them one change at a time. In Plan mode the agent only proposes and cannot write.",
    shortcuts: ["Keep all", "Revert", "Plan mode"],
    images: [
      { label: "Working", src: "/shots/agent-working.webp", alt: "An agent reading a page before editing it" },
      { label: "Result", src: "/shots/meeting-table.webp", alt: "A finished page with a table made by an agent" },
    ],
  },
];
