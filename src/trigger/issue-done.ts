import { idempotencyKeys, logger, webhook } from "@trigger.dev/sdk";
import { closeTheLoop } from "./close-the-loop.ts";
import { jiraEndpoint } from "./endpoints.ts";

export const issueDone = webhook({
  id: "issue-done",
  endpoint: jiraEndpoint,
  // Every edit to a finished issue matches this, so the status change itself is checked below.
  filter:
    "event.webhookEvent == 'jira:issue_updated' && event.issue.fields.status.statusCategory.key == 'done'",
  onEvent: async ({ event }) => {
    const movedToDone = event.changelog?.items.some((item) => item.field === "status");
    if (!movedToDone) {
      logger.info("A finished issue was edited, not finished", { issue: event.issue.key });
      return;
    }

    // One loop per issue: moving it out of Done and back doesn't email the customers twice.
    await closeTheLoop.trigger(
      { issueKey: event.issue.key },
      { idempotencyKey: await idempotencyKeys.create(event.issue.key, { scope: "global" }) }
    );
  },
});
