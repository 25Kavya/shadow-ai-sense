import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, TrendingDown, TrendingUp } from "lucide-react";
import { DeptRiskRanking } from "@/components/console/DeptRiskRanking";
import { ConsoleHeader } from "@/components/console/ConsoleHeader";
import {
  ExposureByDeptChart,
  SpendUtilisationChart,
  SpendVsBudgetChart,
} from "@/components/console/Charts";
import { inr, kpis, riskRegister } from "@/data/aiConsole";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Administration Console — Spend, Usage & Shadow AI Risk" },
      {
        name: "description",
        content:
          "Centralised view of AI spend against budget in INR, seat utilisation by tool, and shadow AI exposure by department.",
      },
      { property: "og:title", content: "AI Administration Console" },
      {
        property: "og:description",
        content:
          "Track AI spend vs budget, seat utilisation and unapproved AI usage across every department.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Console,
});

const toneClass: Record<string, string> = {
  bad: "text-destructive",
  warn: "text-warning",
  good: "text-success",
};

const riskClass: Record<string, string> = {
  Critical: "border-destructive/40 bg-destructive/15 text-destructive",
  High: "border-destructive/30 bg-destructive/10 text-destructive",
  Medium: "border-warning/30 bg-warning/10 text-warning",
  Low: "border-success/30 bg-success/10 text-success",
};

function Panel({
  title,
  subtitle,
  insight,
  children,
  className = "",
}: {
  title: string;
  subtitle: string;
  insight: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`panel p-5 ${className}`}>
      <div className="mb-4">
        <h2 className="text-base font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
      </div>
      {children}
      <p className="mt-4 border-t border-border/70 pt-3 text-xs leading-relaxed text-muted-foreground">
        <span className="font-medium text-foreground">Read: </span>
        {insight}
      </p>
    </section>
  );
}

function Console() {
  return (
    <div className="min-h-screen">
      <ConsoleHeader />

      <main className="mx-auto max-w-[1400px] space-y-6 px-6 py-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="panel p-5">
              <p className="label-eyebrow">{k.label}</p>
              <p className={`mt-2 text-2xl font-semibold tracking-tight ${toneClass[k.tone]}`}>
                {k.value}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                {k.tone === "bad" ? (
                  <TrendingUp className="size-3.5 text-destructive" />
                ) : (
                  <TrendingDown className="size-3.5 text-warning" />
                )}
                {k.delta}
              </p>
            </div>
          ))}
        </div>

        <Panel
          title="Spend vs. Budget Over Time"
          subtitle="Company card and expense transactions matched to known AI vendors, plotted against the approved monthly budget."
          insight="AI spend crossed budget in December and the gap is widening — April is 24.8% over at ₹62.4L against a ₹50L budget. The inflection point is the month new tools were added without a budget revision."
        >
          <SpendVsBudgetChart />
        </Panel>

        <div className="grid gap-6 xl:grid-cols-2">
          <Panel
            title="Spend & Seat Utilisation by Tool"
            subtitle="Finance spend joined with vendor admin APIs (seat counts vs. active seats)."
            insight="Copilot and OpenAI are expensive but well used. Jasper (29%) and Midjourney (38%) are the reclaim targets — roughly ₹11.8L a year is paying for seats nobody signs into."
          >
            <SpendUtilisationChart />
          </Panel>

          <Panel
            title="Shadow AI Exposure by Department"
            subtitle="Okta sign-in events and CASB domain traffic joined to Workday department ownership."
            insight="Marketing and Sales run more unapproved tools than approved ones — that is where security should start. CASB shows destination domains only, never content."
          >
            <ExposureByDeptChart />
          </Panel>
        </div>

        <Panel
          title="Department-wise Risk Ranking"
          subtitle="Composite risk score per department: shadow tool count, unmanaged users and unbudgeted AI spend, weighted by data sensitivity."
          insight="Marketing ranks critical at 87/100 and should be remediated first, followed by Sales. Legal is effectively clean — every AI request there already goes through an approved tool."
        >
          <DeptRiskRanking />
        </Panel>

        <section className="panel overflow-hidden">
          <div className="flex flex-wrap items-center gap-3 border-b border-border/70 px-5 py-4">
            <AlertTriangle className="size-4 text-warning" />
            <h2 className="text-base font-semibold tracking-tight">Risk register</h2>
            <p className="text-xs text-muted-foreground">
              Highest-exposure tools awaiting an approval decision
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/70 text-left">
                  {["Tool", "Department", "Users", "Annual spend", "Status", "Detected via", "Risk"].map(
                    (h) => (
                      <th key={h} className="label-eyebrow px-5 py-3 font-medium">
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {riskRegister.map((r) => (
                  <tr key={r.tool} className="border-b border-border/40 last:border-0">
                    <td className="px-5 py-3 font-medium">{r.tool}</td>
                    <td className="px-5 py-3 text-muted-foreground">{r.dept}</td>
                    <td className="px-5 py-3 font-mono text-xs">{r.users}</td>
                    <td className="px-5 py-3 font-mono text-xs">
                      {r.spend ? inr(r.spend) : "—"}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">{r.status}</td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{r.signal}</td>
                    <td className="px-5 py-3">
                      <Badge variant="outline" className={riskClass[r.risk]}>
                        {r.risk}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
