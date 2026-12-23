// The two Slack Web API calls the approval needs, with the app's bot token (xoxb-...).
async function slack(method: string, body: Record<string, unknown>) {
  const response = await fetch(`https://slack.com/api/${method}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.SLACK_BOT_TOKEN}`,
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(body),
  });
  const result = (await response.json()) as { ok: boolean; error?: string; ts: string; channel: string };
  // Slack answers 200 even when a call fails, with ok: false and the reason in error.
  if (!result.ok) throw new Error(`Slack ${method}: ${result.error}`);
  return result;
}

export function postMessage(channel: string, text: string, blocks: unknown[]) {
  return slack("chat.postMessage", { channel, text, blocks });
}

export function updateMessage(channel: string, ts: string, text: string, blocks: unknown[]) {
  return slack("chat.update", { channel, ts, text, blocks });
}
