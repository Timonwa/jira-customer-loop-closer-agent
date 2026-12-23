import assert from "node:assert/strict";
import { test } from "node:test";
import { adfToText, textToAdf } from "./adf.ts";

test("a Jira description reads as plain text, one line per block", () => {
  const description = {
    type: "doc",
    content: [
      { type: "paragraph", content: [{ type: "text", text: "Teams can export entries." }] },
      {
        type: "bulletList",
        content: [
          { type: "listItem", content: [{ type: "paragraph", content: [{ type: "text", text: "CSV" }] }] },
        ],
      },
    ],
  };
  assert.equal(adfToText(description).trim(), "Teams can export entries.\nCSV");
  assert.equal(adfToText(null), "");
});

test("a comment becomes one ADF paragraph per paragraph of text", () => {
  const doc = textToAdf("First.\n\nSecond.");
  assert.equal(doc.content.length, 2);
  assert.equal(adfToText(doc).trim(), "First.\nSecond.");
});
