"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { TopCompetenciaDatum } from "@/features/analytics/api";
import { ChartCard, CHART_AXIS_STYLE, CHART_GRID_COLOR } from "@/components/dashboard/chart-card";

export function TopCompetenciasChart({ data }: { data: TopCompetenciaDatum[] }) {
  return (
    <ChartCard title="Competências mais demandadas">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID_COLOR} horizontal={false} />
            <XAxis type="number" tick={CHART_AXIS_STYLE} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="competencia" tick={CHART_AXIS_STYLE} axisLine={false} tickLine={false} width={130} />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 5,
                fontSize: 12,
              }}
            />
            <Bar dataKey="total" fill="hsl(var(--hub-blue-soft))" radius={[0, 4, 4, 0]} maxBarSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
