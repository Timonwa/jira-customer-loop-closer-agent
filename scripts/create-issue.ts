import { createIssue } from "../src/lib/jira.ts";

// Creates the issue the demo ships. Move it to Done in Jira to start the agent.
const key = await createIssue(
  process.env.JIRA_PROJECT_KEY ?? "",
  "Export changelog entries to CSV and JSON",
  [
    "Teams can download every changelog entry they've published, with its title, date, tags and text.",
    "To export: Settings > Export, choose CSV or JSON, then Download. The file has every entry, newest first.",
    "Available on the Team plan. Starter workspaces see the Export page with an upgrade prompt.",
  ].join("\n\n")
);

console.log(`Created ${key}: ${process.env.JIRA_BASE_URL}/browse/${key}`);
