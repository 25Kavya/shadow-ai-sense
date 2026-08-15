import { Badge } from "@/components/ui/badge";
import { deptRiskRanking, inr } from "@/data/aiConsole";

const bandClass: Record<string, string> = {
  Critical: "border-destructive/40 bg-destructive/15 text-destructive",
  High: "border-destructive/30 bg-destructive/10 text-destructive",
  Medium: "border-warning/30 bg-warning/10 text-warning",
  Low: "border-success/30 bg-success/10 text-success",
};

const barColor: Record<string, string> = {
  Critical: "var(--color-destructive)",
  High: "var(--color-chart-3)",
  Medium: "var(--color-warning)",
  Low: "var(--color-success)",
};

export function DeptRiskRanking() {
  return (
    <div className="space-y-3">
      {deptRiskRanking.map((d, i) => (
        <div
          key={d.dept}
          className="rounded-lg border border-border/60 bg-secondary/25 p-4 transition-colors hover:bg-secondary/40"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-background/70 font-mono text-xs text-muted-foreground">
              {i + 1}
            </span>
            <p className="font-medium">{d.dept}</p>
            <Badge variant="outline" className={bandClass[d.band]}>
              {d.band}
            </Badge>
            <span className="ml-auto font-mono text-sm">
              {d.score}
              <span className="text-xs text-muted-foreground">/100</span>
            </span>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-background/70">
            <div
              className="h-full rounded-full"
              style={{ width: `${d.score}%`, backgroundColor: barColor[d.band] }}
            />
          </div>

          <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
            <p>
              <span className="font-mono text-foreground">{d.shadowTools}</span> shadow tools
            </p>
            <p>
              <span className="font-mono text-foreground">{d.shadowUsers}</span> unmanaged users
            </p>
            <p>
              <span className="font-mono text-foreground">
                {d.unbudgetedSpend ? inr(d.unbudgetedSpend) : "₹0"}
              </span>{" "}
              unbudgeted spend
            </p>
          </div>

          <p className="mt-2 text-xs text-muted-foreground">Top signal: {d.topSignal}</p>
        </div>
      ))}
    </div>
  );
}
