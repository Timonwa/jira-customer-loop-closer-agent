// Patchwren is the invented product this demo runs for. Swap this file for your own product.

export const product = {
  name: "Patchwren",
  pitch:
    "A changelog tool for software teams: write what you shipped, publish it, and tell your users.",
  plans: {
    starter: "Starter, the free plan",
    team: "Team, $29 a month",
  },
};

export type PlanId = keyof typeof product.plans;
