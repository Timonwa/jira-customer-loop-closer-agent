// Jira Cloud's REST API v3 writes rich text as Atlassian Document Format (ADF), a tree of nodes.

type AdfNode = { type: string; text?: string; content?: AdfNode[] };

const BLOCKS = new Set(["paragraph", "heading", "listItem", "codeBlock", "blockquote"]);

export function adfToText(node: AdfNode | null | undefined): string {
  if (!node) return "";
  if (node.type === "text") return node.text ?? "";
  if (node.type === "hardBreak") return "\n";
  const inner = (node.content ?? []).map(adfToText).join("");
  return BLOCKS.has(node.type) ? `${inner}\n` : inner;
}

export function textToAdf(text: string) {
  return {
    type: "doc",
    version: 1,
    content: text.split("\n\n").map((paragraph) => ({
      type: "paragraph",
      content: [{ type: "text", text: paragraph }],
    })),
  };
}
