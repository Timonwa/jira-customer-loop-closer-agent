# Jira customer loop closer agent

Customers ask for features in support emails, sales calls and live chat. The team files one Jira issue for the work, and by the time an engineer finishes it, nobody remembers who asked. This agent closes that loop. When a Jira issue moves to Done, an AI agent on Trigger.dev finds every customer whose request it answers, drafts a personal update to each, and asks the customer's account owner to approve it in Slack before Resend sends it. Then it comments on the Jira issue with who was told.

It's the example project for a Trigger.dev post on building a customer loop closer agent with Jira webhooks. Patchwren, the changelog tool in the demo data, is invented.

**You're on the `starter` branch.** It has everything except the agent. Follow the Trigger.dev guide to add it, or check out `main` for the finished project.

## Branches

| Branch    | What's in it                                                                                                                                                                 |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `starter` | The project without the agent: Patchwren's seeded customers and feature requests, the Jira, Slack and Resend clients, the demo issue script and the Slack app manifest. The Trigger.dev guide starts here. |
| `main`    | The finished project, with the Trigger.dev webhooks, the loop closer agent and the Slack approvals.                                                                          |

## How it works

1. An engineer moves a Jira issue to Done. Jira sends `jira:issue_updated` to a Trigger.dev webhook task ([`src/trigger/issue-done.ts`](src/trigger/issue-done.ts)), which checks the status changed and starts one run for the issue.
2. The agent reads the issue from Jira's API and every feature request customers have made ([`src/patchwren/requests.ts`](src/patchwren/requests.ts)), and matches them by meaning, not keywords ([`src/trigger/close-the-loop.ts`](src/trigger/close-the-loop.ts)). A request the work only partly answers is skipped, with the reason in the run trace.
3. It drafts one email per customer, from a fixed template, using only what the issue says. A customer whose plan doesn't include the feature is told which plan does.
4. Each draft goes to a child run ([`src/trigger/ask-owner.ts`](src/trigger/ask-owner.ts)) that posts it to Slack with **Approve and send** and **Skip** buttons, then pauses on a webhook waiter until the account owner clicks. The run uses no compute while it waits.
5. On Approve, Resend sends the email. When every owner has answered, the agent comments on the Jira issue with who was told and who was skipped.

## Quickstart

You need Node.js 26 (see [`.nvmrc`](.nvmrc)), pnpm, a free [Jira Cloud](https://www.atlassian.com/software/jira/free) site and a [Resend](https://resend.com) account.

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Copy the environment file and fill in the Jira and Resend values (see the table below):

   ```bash
   cp .env.example .env
   ```

3. Check that Jira is connected by creating the demo issue:

   ```bash
   pnpm create-issue
   ```

The Trigger.dev guide adds the rest: the webhooks, the agent, and the Slack approvals.

## Environment variables

| Variable                       | Where to find it                                                                                                     |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `JIRA_BASE_URL`                | Your Jira site's URL, e.g. `https://your-team.atlassian.net`                                                         |
| `JIRA_EMAIL`                   | The email you sign in to Jira with                                                                                   |
| `JIRA_API_TOKEN`               | [id.atlassian.com/manage-profile/security/api-tokens](https://id.atlassian.com/manage-profile/security/api-tokens)    |
| `JIRA_PROJECT_KEY`             | The key of the project the demo issue goes in, shown before each issue number, e.g. `PAT`                            |
| `SLACK_BOT_TOKEN`              | The Slack app's **OAuth & Permissions** page, after installing it. Starts with `xoxb-`.                              |
| `SLACK_CHANNEL_ID`             | In Slack, open the channel's details. The ID is at the bottom and starts with `C`.                                   |
| `SLACK_OWNER_USER_ID`          | Optional. Your Slack member ID (your profile > **Copy member ID**), so the approvals tag you.                        |
| `RESEND_API_KEY`               | Resend → **API keys**                                                                                                |
| `TEST_CUSTOMER_EMAIL`          | The email address on your Resend account. Without a domain of your own, Resend sends only to that address.           |
| `RESEND_FROM`                  | Optional. Defaults to `Patchwren <onboarding@resend.dev>`. Change it once you've verified a domain in Resend.        |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google AI Studio → **Get API key**                                                                                   |
| `GEMINI_MODEL`                 | Optional. Defaults to `gemini-3.8-flash`.                                                                            |

## How it's built

- **Trigger.dev** for both webhooks, the agent run and the waiting. A webhook waiter matches the Slack message an owner clicks on, so each approval resumes exactly the run that posted it.
- **AI SDK** with **Gemini**. The agent calls two tools, then returns its drafts as structured output. Every model and tool call shows as a span in the Trigger.dev run trace.
- **One template per email**, in the system prompt, so the model fills in slots instead of deciding the shape.
- **Jira's REST API** reads the issue and writes the comment, with an API token.
- **Slack** for the approvals, through a small app with one scope, `chat:write`.
- **Resend** sends the approved emails.
- **The customers and their requests** are seeded files in [`src/patchwren/`](src/patchwren/). In your own product, these are your CRM and your support tool.

## Scripts

| Script              | What it does                                                   |
| ------------------- | -------------------------------------------------------------- |
| `pnpm create-issue` | Creates the demo issue in your Jira project                    |
| `pnpm typecheck`    | Type-checks the project                                        |
| `pnpm test`         | Runs the tests for reading and writing Jira's rich text format |

## Tested with

Node.js 26.14, pnpm 11.1.1, `@trigger.dev/sdk` 4.9.10, `@trigger.dev/slack` 4.9.10, `ai` 7.1.19, `@ai-sdk/google` 4.0.149 with `gemini-3.8-flash` and `resend` 6.51.2. Not yet run end to end.

## License

Apache 2.0
