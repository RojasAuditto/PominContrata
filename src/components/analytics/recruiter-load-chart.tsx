"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { RecruiterLoadDatum } from "@/features/analytics/api";
import { ChartCard, CHART_AXIS_STYLE, CHART_GRID_COLOR } from "@/components/dashboard/chart-card";

export function RecruiterLoadChart({ data }: { data: RecruiterLoadDatum[] }) {
  return (
    <ChartCard title="Carga de trabalho por recrutador">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: -16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID_COLOR} vertical={false} />
            <XAxis dataKey="recrutador" tick={CHART_AXIS_STYLE} axisLine={false} tickLine={false} />
            <YAxis tick={CHART_AXIS_STYLE} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 5,
                fontSize: 12,
              }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="ativos" name="Ativos" fill="hsl(var(--hub-blue))" radius={[4, 4, 0, 0]} maxBarSize={28} />
            <Bar
              dataKey="contratados"
              name="Contratados"
              fill="hsl(var(--hub-emerald))"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
