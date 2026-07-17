"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { FunnelDatum } from "@/features/dashboard/api";
import { ChartCard, CHART_AXIS_STYLE, CHART_GRID_COLOR } from "./chart-card";

export function FunnelChart({ data }: { data: FunnelDatum[] }) {
  return (
    <ChartCard title="Funil de contratação">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID_COLOR} horizontal={false} />
            <XAxis type="number" tick={CHART_AXIS_STYLE} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="etapa" tick={CHART_AXIS_STYLE} axisLine={false} tickLine={false} width={110} />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 5,
                fontSize: 12,
              }}
            />
            <Bar dataKey="total" fill="hsl(var(--hub-blue))" radius={[0, 4, 4, 0]} maxBarSize={22} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
