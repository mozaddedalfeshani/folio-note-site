export const agents = [
  {
    name: "Claude Code",
    detail: "Uses your own Claude Code login.",
    tag: "CLI",
  },
  {
    name: "Antigravity",
    detail: "Gemini, signed in with your own Google login.",
    tag: "Gemini",
  },
  {
    name: "OpenRouter",
    detail: "Bring your own API key. It is stored in a plain file on your computer and only ever sent to OpenRouter.",
    tag: "Your key",
  },
];

export const mcpNote =
  "Agents work through a local MCP server built into the app, so any MCP client, like Claude Code or Codex, can read and write your notes too.";

export const chatMock = {
  note: "standup: ana fixes login by fri?? export bug w images. me: pricing page. next mtg tues",
  request: "Turn this into a table with owner and due date",
  reply: "Done. I rewrote the page as a table. Review the change:",
  columns: ["Task", "Owner", "Due"],
  rows: [
    ["Fix login", "Ana", "Fri"],
    ["Export with images", "—", "—"],
    ["Pricing page", "Me", "—"],
  ],
};
