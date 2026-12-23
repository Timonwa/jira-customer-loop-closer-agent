// Seeded feature requests, in the customers' own words. In your own product, this is your support
// tool, CRM or feedback board. None of them names a Jira issue: matching them is the agent's job.

export type FeatureRequest = {
  id: string;
  customerId: string;
  source: "support email" | "sales call notes" | "live chat";
  date: string;
  text: string;
};

export const requests: FeatureRequest[] = [
  {
    id: "req-01",
    customerId: "acme",
    source: "support email",
    date: "2026-03-12",
    text: "We really need to export our entries to CSV. Our product team builds a quarterly report from them and copying each one by hand takes an afternoon.",
  },
  {
    id: "req-02",
    customerId: "brightly",
    source: "sales call notes",
    date: "2026-04-03",
    text: "Tom said they'd move their whole team over if they could download their data. Burned before by a tool that locked them in.",
  },
  {
    id: "req-03",
    customerId: "corvo",
    source: "live chat",
    date: "2026-05-20",
    text: "Is there a way to get all our changelog posts out as a spreadsheet?",
  },
  {
    id: "req-04",
    customerId: "fernhill",
    source: "support email",
    date: "2026-06-08",
    text: "Before we migrate our docs site we want a backup of every changelog entry we've published, in a format our script can read.",
  },
  {
    id: "req-05",
    customerId: "northwind",
    source: "support email",
    date: "2026-06-30",
    text: "Could you add an API so our CI pipeline can create entries automatically when we tag a release?",
  },
  {
    id: "req-06",
    customerId: "acme",
    source: "live chat",
    date: "2026-07-14",
    text: "Any plans for dark mode on the public changelog page? Our site is dark and the page looks out of place.",
  },
  {
    id: "req-07",
    customerId: "quillstack",
    source: "live chat",
    date: "2026-08-02",
    text: "Can we schedule an entry to publish at a set time? We announce releases at 9am Tokyo time.",
  },
  {
    id: "req-08",
    customerId: "brightly",
    source: "support email",
    date: "2026-08-19",
    text: "Single sign-on with Google Workspace would make it much easier to add the rest of the team.",
  },
  {
    id: "req-09",
    customerId: "northwind",
    source: "sales call notes",
    date: "2026-09-05",
    text: "Jamie asked whether entries could sync from Linear the way they do from GitHub.",
  },
  {
    id: "req-10",
    customerId: "fernhill",
    source: "live chat",
    date: "2026-10-11",
    text: "More widget themes, please. The bell icon clashes with our app.",
  },
];
