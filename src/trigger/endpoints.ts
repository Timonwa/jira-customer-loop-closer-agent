import { webhooks } from "@trigger.dev/sdk";
import { type SlackBlockActions, webhookSource } from "@trigger.dev/slack";

// Only the fields this agent reads from Jira's jira:issue_updated event.
export type JiraIssueEvent = {
  webhookEvent: string;
  issue: {
    key: string;
    fields: { summary: string; status: { name: string; statusCategory: { key: string } } };
  };
  changelog?: { items: Array<{ field: string; toString: string | null }> };
};

export const jiraEndpoint = webhooks.endpoint.define({
  id: "jira",
  source: webhooks.jira<JiraIssueEvent>(),
});

// Slack's interactivity requests: a click on an Approve or Skip button.
export const slackEndpoint = webhooks.endpoint.define({
  id: "slack",
  source: webhookSource<SlackBlockActions>(),
});
