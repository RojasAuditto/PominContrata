"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { SlaDatum } from "@/features/dashboard/api";
import { ChartCard } from "./chart-card";

const COLORS: Record<string, string> = {
  "No prazo": "hsl(var(--hub-emerald))",
  Atenção: "hsl(var(--hub-amber))",
  Atrasado: "hsl(var(--hub-rose))",
};

export function SlaChart({ data }: { data: SlaDatum[] }) {
  return (
    <ChartCard title="Distribuição de SLA">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="total" nameKey="status" innerRadius={55} outerRadius={85} paddingAngle={2}>
              {data.map((entry) => (
                <Cell key={entry.status} fill={COLORS[entry.status] ?? "hsl(var(--muted-foreground))"} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 5,
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
        {data.map((entry) => (
          <span key={entry.status} className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: COLORS[entry.status] ?? "hsl(var(--muted-foreground))" }}
            />
            {entry.status} ({entry.total})
          </span>
        ))}
      </div>
    </ChartCard>
  );
}
