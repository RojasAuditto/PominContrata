"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { HiresBySourceDatum } from "@/features/analytics/api";
import { ChartCard } from "@/components/dashboard/chart-card";

const COLORS = [
  "hsl(var(--hub-blue))",
  "hsl(var(--hub-emerald))",
  "hsl(var(--hub-amber))",
  "hsl(var(--hub-indigo))",
  "hsl(var(--hub-rose))",
];

export function HiresBySourceChart({ data }: { data: HiresBySourceDatum[] }) {
  return (
    <ChartCard title="Contratações por origem">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="contratados" nameKey="origem" innerRadius={55} outerRadius={85} paddingAngle={2}>
              {data.map((entry, idx) => (
                <Cell key={entry.origem} fill={COLORS[idx % COLORS.length]} />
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
        {data.map((entry, idx) => (
          <span key={entry.origem} className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
            {entry.origem} ({entry.contratados})
          </span>
        ))}
      </div>
    </ChartCard>
  );
}
