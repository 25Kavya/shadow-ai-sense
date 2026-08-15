export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

export const inrCompact = (n: number) =>
  "₹" +
  new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 }).format(n);

/** Chart 1 — Spend vs Budget over time (expense platform matched to AI vendors) */
export const spendVsBudget = [
  { month: "Sep", spend: 3120000, budget: 4000000 },
  { month: "Oct", spend: 3480000, budget: 4000000 },
  { month: "Nov", spend: 3910000, budget: 4000000 },
  { month: "Dec", spend: 4260000, budget: 4000000 },
  { month: "Jan", spend: 4820000, budget: 4500000 },
  { month: "Feb", spend: 5140000, budget: 4500000 },
  { month: "Mar", spend: 5680000, budget: 5000000 },
  { month: "Apr", spend: 6240000, budget: 5000000 },
];

/** Chart 2 — Spend & seat utilisation by tool (finance + vendor admin APIs) */
export const spendByTool = [
  { tool: "OpenAI Enterprise", spend: 2180000, utilisation: 88, seats: 420, active: 370 },
  { tool: "Anthropic Claude", spend: 1460000, utilisation: 74, seats: 260, active: 192 },
  { tool: "GitHub Copilot", spend: 980000, utilisation: 91, seats: 310, active: 282 },
  { tool: "Midjourney", spend: 640000, utilisation: 38, seats: 90, active: 34 },
  { tool: "Jasper AI", spend: 520000, utilisation: 29, seats: 75, active: 22 },
  { tool: "Perplexity Pro", spend: 460000, utilisation: 52, seats: 120, active: 62 },
];

/** Chart 3 — Shadow AI exposure by department (Okta + CASB joined to Workday) */
export const exposureByDept = [
  { dept: "Engineering", approved: 24, shadow: 11 },
  { dept: "Marketing", approved: 12, shadow: 18 },
  { dept: "Sales", approved: 9, shadow: 14 },
  { dept: "Finance", approved: 6, shadow: 4 },
  { dept: "HR", approved: 5, shadow: 7 },
  { dept: "Legal", approved: 4, shadow: 2 },
];

export const kpis = [
  { label: "AI spend (this month)", value: inr(6240000), delta: "+12.4% vs Mar", tone: "warn" },
  { label: "Budget variance", value: "+" + inr(1240000), delta: "24.8% over ₹50L budget", tone: "bad" },
  { label: "Wasted seat spend", value: inr(1180000), delta: "265 idle paid seats", tone: "warn" },
  { label: "Unapproved AI tools", value: "56", delta: "of 121 tools detected", tone: "bad" },
] as const;

export const riskRegister = [
  {
    tool: "Jasper AI",
    dept: "Marketing",
    users: 34,
    spend: 520000,
    status: "Unapproved",
    signal: "CASB · personal email logins",
    risk: "High",
  },
  {
    tool: "DeepSeek Chat",
    dept: "Engineering",
    users: 19,
    spend: 0,
    status: "Blocked pending review",
    signal: "CASB · domain traffic only",
    risk: "Critical",
  },
  {
    tool: "Perplexity Pro",
    dept: "Sales",
    users: 62,
    spend: 460000,
    status: "Approved",
    signal: "Okta SSO sign-in events",
    risk: "Low",
  },
  {
    tool: "Midjourney",
    dept: "Marketing",
    users: 34,
    spend: 640000,
    status: "Approved · underused",
    signal: "Vendor admin API",
    risk: "Medium",
  },
  {
    tool: "Otter.ai",
    dept: "HR",
    users: 27,
    spend: 145000,
    status: "Unapproved",
    signal: "Card transaction match",
    risk: "High",
  },
] as const;
