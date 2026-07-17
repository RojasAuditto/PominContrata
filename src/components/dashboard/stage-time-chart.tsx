"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { StageTimeDatum } from "@/features/dashboard/api";
import { ChartCard, CHART_AXIS_STYLE, CHART_GRID_COLOR } from "./chart-card";

export function StageTimeChart({ data }: { data: StageTimeDatum[] }) {
  return (
    <ChartCard title="Tempo médio por etapa (dias)">
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: -16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID_COLOR} vertical={false} />
            <XAxis dataKey="etapa" tick={CHART_AXIS_STYLE} axisLine={false} tickLine={false} />
            <YAxis tick={CHART_AXIS_STYLE} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 5,
                fontSize: 12,
              }}
            />
            <Bar dataKey="diasMedio" fill="hsl(var(--hub-blue-soft))" radius={[4, 4, 0, 0]} maxBarSize={44} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
