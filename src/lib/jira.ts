import { adfToText, textToAdf } from "./adf.ts";

// Jira Cloud's REST API, with an API token from id.atlassian.com/manage-profile/security/api-tokens.
async function jira(path: string, init: RequestInit = {}): Promise<any> {
  const auth = Buffer.from(`${process.env.JIRA_EMAIL}:${process.env.JIRA_API_TOKEN}`).toString("base64");
  const response = await fetch(`${process.env.JIRA_BASE_URL}/rest/api/3${path}`, {
    ...init,
    headers: {
      Authorization: `Basic ${auth}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!response.ok) throw new Error(`Jira ${path}: ${response.status} ${await response.text()}`);
  return response.status === 204 ? null : response.json();
}

export async function getIssue(key: string) {
  const issue = await jira(`/issue/${key}?fields=summary,description,status`);
  return {
    key: issue.key as string,
    summary: issue.fields.summary as string,
    description: adfToText(issue.fields.description).trim(),
    status: issue.fields.status.name as string,
  };
}

export async function addComment(key: string, text: string) {
  await jira(`/issue/${key}/comment`, {
    method: "POST",
    body: JSON.stringify({ body: textToAdf(text) }),
  });
}

export async function createIssue(projectKey: string, summary: string, description: string) {
  const issue = await jira("/issue", {
    method: "POST",
    body: JSON.stringify({
      fields: {
        project: { key: projectKey },
        issuetype: { name: "Task" },
        summary,
        description: textToAdf(description),
      },
    }),
  });
  return issue.key as string;
}
