import {
  Area,
  ComposedChart,
  Bar,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  exposureByDept,
  inr,
  inrCompact,
  spendByTool,
  spendVsBudget,
} from "@/data/aiConsole";

const axis = {
  stroke: "var(--color-muted-foreground)",
  fontSize: 11,
  tickLine: false,
  axisLine: false,
} as const;

const tooltipStyle = {
  contentStyle: {
    background: "var(--color-popover)",
    border: "1px solid var(--color-border)",
    borderRadius: 10,
    fontSize: 12,
    color: "var(--color-popover-foreground)",
  },
  labelStyle: { color: "var(--color-muted-foreground)", fontSize: 11 },
} as const;

export function SpendVsBudgetChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <ComposedChart data={spendVsBudget} margin={{ left: 4, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="spendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.45} />
            <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} tickFormatter={(v: number) => inrCompact(v)} width={54} />
        <Tooltip {...tooltipStyle} formatter={(v: number) => inr(v)} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Area
          type="monotone"
          dataKey="spend"
          name="AI spend"
          stroke="var(--color-chart-1)"
          strokeWidth={2}
          fill="url(#spendFill)"
        />
        <Line
          type="monotone"
          dataKey="budget"
          name="Approved budget"
          stroke="var(--color-chart-2)"
          strokeWidth={2}
          strokeDasharray="5 4"
          dot={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

export function SpendUtilisationChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={spendByTool} margin={{ left: 4, right: 8, top: 8 }}>
        <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="tool" {...axis} interval={0} tickFormatter={(v: string) => v.split(" ")[0] ?? v} />
        <YAxis yAxisId="spend" {...axis} tickFormatter={(v: number) => inrCompact(v)} width={54} />
        <YAxis
          yAxisId="util"
          orientation="right"
          {...axis}
          domain={[0, 100]}
          tickFormatter={(v: number) => `${v}%`}
          width={38}
        />
        <Tooltip
          {...tooltipStyle}
          formatter={(v: number, name: string) =>
            name === "Seat utilisation" ? `${v}%` : inr(v)
          }
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar yAxisId="spend" dataKey="spend" name="Annual spend" radius={[4, 4, 0, 0]}>
          {spendByTool.map((d) => (
            <Cell
              key={d.tool}
              fill={d.utilisation < 50 ? "var(--color-chart-3)" : "var(--color-chart-1)"}
            />
          ))}
        </Bar>
        <Line
          yAxisId="util"
          type="monotone"
          dataKey="utilisation"
          name="Seat utilisation"
          stroke="var(--color-chart-2)"
          strokeWidth={2}
          dot={{ r: 3 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

export function ExposureByDeptChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={exposureByDept} layout="vertical" margin={{ left: 8, right: 12, top: 8 }}>
        <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" {...axis} />
        <YAxis type="category" dataKey="dept" {...axis} width={92} />
        <Tooltip {...tooltipStyle} formatter={(v: number) => `${v} tools`} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar
          dataKey="approved"
          name="Approved tools"
          stackId="a"
          fill="var(--color-chart-5)"
          radius={[0, 0, 0, 0]}
        />
        <Bar
          dataKey="shadow"
          name="Shadow / unapproved"
          stackId="a"
          fill="var(--color-chart-3)"
          radius={[0, 4, 4, 0]}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
