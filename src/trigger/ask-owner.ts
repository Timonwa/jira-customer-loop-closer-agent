import { schemaTask, webhooks } from "@trigger.dev/sdk";
import { z } from "zod";
import { resend } from "../lib/clients.ts";
import { postMessage, updateMessage } from "../lib/slack.ts";
import { getCustomer } from "../patchwren/customers.ts";
import { requests } from "../patchwren/requests.ts";
import { slackEndpoint } from "./endpoints.ts";

function draftBlocks(intro: string, quotes: string[], subject: string, body: string) {
  return [
    { type: "section", text: { type: "mrkdwn", text: intro } },
    { type: "section", text: { type: "mrkdwn", text: quotes.map((quote) => `> ${quote}`).join("\n") } },
    { type: "section", text: { type: "mrkdwn", text: `*${subject}*\n\n${body}` } },
  ];
}

export const askOwner = schemaTask({
  id: "ask-owner",
  schema: z.object({
    issueKey: z.string(),
    customerId: z.string(),
    requestIds: z.array(z.string()),
    subject: z.string(),
    body: z.string(),
  }),
  run: async ({ issueKey, customerId, requestIds, subject, body }) => {
    const customer = getCustomer(customerId);
    if (!customer) throw new Error(`No customer ${customerId}`);

    const channel = process.env.SLACK_CHANNEL_ID ?? "";
    const owner = process.env.SLACK_OWNER_USER_ID ? `<@${process.env.SLACK_OWNER_USER_ID}>` : customer.owner;
    const quotes = requests.filter((r) => requestIds.includes(r.id)).map((r) => `${r.text} (${r.source}, ${r.date})`);
    const intro = `${owner}, ${issueKey} shipped, and *${customer.company}* asked for it. Here's the update for ${customer.contact.name}:`;
    const blocks = draftBlocks(intro, quotes, subject, body);

    const message = await postMessage(channel, `Update for ${customer.company} to approve`, [
      ...blocks,
      {
        type: "actions",
        elements: [
          { type: "button", action_id: "approve", text: { type: "plain_text", text: "Approve and send" }, style: "primary", value: customerId },
          { type: "button", action_id: "skip", text: { type: "plain_text", text: "Skip" }, value: customerId },
        ],
      },
    ]);

    // Resumes on the next click on this message's buttons. The run uses no compute while it waits.
    const waiter = await webhooks.waiter.create(slackEndpoint, {
      match: { "event.type": "block_actions", "event.container.message_ts": message.ts },
      timeout: "14d",
    });
    const result = await webhooks.waiter.wait(waiter);

    if (!result.ok) {
      await updateMessage(channel, message.ts, "No answer", [...blocks, context("No answer in 14 days, so it wasn't sent.")]);
      return { company: customer.company, outcome: "not sent: no answer from the owner" };
    }

    const click = result.output.event;
    const by = click.user?.id ? `<@${click.user.id}>` : "someone";

    if (click.actions[0]?.action_id !== "approve") {
      await updateMessage(channel, message.ts, "Skipped", [...blocks, context(`Skipped by ${by}.`)]);
      return { company: customer.company, outcome: "skipped by the owner" };
    }

    const { error } = await resend.emails.send({
      from: `${customer.owner} at Patchwren <${process.env.RESEND_FROM_ADDRESS || "onboarding@resend.dev"}>`,
      // Without a domain of your own, Resend only sends to your account's address, so in the demo
      // every customer's email goes there.
      to: process.env.DEMO_CUSTOMER_EMAIL || customer.contact.email,
      subject,
      text: body,
    });
    if (error) throw new Error(error.message);

    await updateMessage(channel, message.ts, "Sent", [...blocks, context(`Approved by ${by} and sent.`)]);
    return { company: customer.company, outcome: "told" };
  },
});

function context(text: string) {
  return { type: "context", elements: [{ type: "mrkdwn", text }] };
}
