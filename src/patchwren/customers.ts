import type { PlanId } from "./product.ts";

// Seeded accounts. In your own product, this is your CRM or billing system.

export type Customer = {
  id: string;
  company: string;
  contact: { name: string; email: string };
  plan: PlanId;
  monthlyRevenue: number;
  owner: string;
};

export const customers: Customer[] = [
  {
    id: "acme",
    company: "Acme Analytics",
    contact: { name: "Priya Shah", email: "priya@acme-analytics.example" },
    plan: "team",
    monthlyRevenue: 290,
    owner: "Maya Chen",
  },
  {
    id: "brightly",
    company: "Brightly",
    contact: { name: "Tom Okafor", email: "tom@brightly.example" },
    plan: "team",
    monthlyRevenue: 145,
    owner: "Maya Chen",
  },
  {
    id: "corvo",
    company: "Corvo Labs",
    contact: { name: "Elena Ruiz", email: "elena@corvolabs.example" },
    plan: "starter",
    monthlyRevenue: 0,
    owner: "Sam Adeyemi",
  },
  {
    id: "northwind",
    company: "Northwind Apps",
    contact: { name: "Jamie Park", email: "jamie@northwind.example" },
    plan: "team",
    monthlyRevenue: 58,
    owner: "Sam Adeyemi",
  },
  {
    id: "fernhill",
    company: "Fernhill",
    contact: { name: "Ade Bello", email: "ade@fernhill.example" },
    plan: "team",
    monthlyRevenue: 87,
    owner: "Maya Chen",
  },
  {
    id: "quillstack",
    company: "Quillstack",
    contact: { name: "Hana Ito", email: "hana@quillstack.example" },
    plan: "starter",
    monthlyRevenue: 0,
    owner: "Sam Adeyemi",
  },
];

export function getCustomer(id: string) {
  return customers.find((customer) => customer.id === id) ?? null;
}
