"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { HiresDatum } from "@/features/dashboard/api";
import { ChartCard, CHART_AXIS_STYLE, CHART_GRID_COLOR } from "./chart-card";

export function HiresChart({ data }: { data: HiresDatum[] }) {
  return (
    <ChartCard title="Contratações ao longo do tempo">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: -16 }}>
            <defs>
              <linearGradient id="hiresGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--hub-blue))" stopOpacity={0.35} />
                <stop offset="100%" stopColor="hsl(var(--hub-blue))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID_COLOR} vertical={false} />
            <XAxis dataKey="mes" tick={CHART_AXIS_STYLE} axisLine={false} tickLine={false} />
            <YAxis tick={CHART_AXIS_STYLE} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 5,
                fontSize: 12,
              }}
            />
            <Area
              type="monotone"
              dataKey="contratacoes"
              stroke="hsl(var(--hub-blue))"
              strokeWidth={2}
              fill="url(#hiresGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
