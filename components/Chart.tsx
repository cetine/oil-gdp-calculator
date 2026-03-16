"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";
import { COLORS } from "@/lib/colors";
import type { CountryData, ImpactResult } from "@/lib/calculate";

interface ChartDataItem {
  name: string;
  flag: string;
  gdpImpact: number;
  adjustedGrowth: number;
  absoluteGdpLoss: number;
  oilCostShare: number;
  color: string;
}

interface ChartProps {
  countries: CountryData[];
  results: Map<string, ImpactResult>;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: ChartDataItem }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || !payload[0]) return null;

  const data = payload[0].payload;
  const impactColor = data.gdpImpact < 0 ? COLORS.negative : COLORS.positive;
  const growthColor = data.adjustedGrowth < 0 ? COLORS.negative : COLORS.positive;

  return (
    <div
      style={{
        backgroundColor: "white",
        border: `1px solid ${COLORS.lightGray}`,
        borderRadius: 10,
        padding: 14,
        boxShadow: "0 4px 12px rgba(20,20,19,0.08)",
        minWidth: 180,
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-poppins), Arial, sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: data.color,
          marginBottom: 10,
        }}
      >
        {data.flag} {data.name}
      </div>
      <div style={{ fontFamily: "var(--font-lora), Georgia, serif", fontSize: 12, lineHeight: 1.8 }}>
        <div>
          BIP-Effekt:{" "}
          <span style={{ fontWeight: 700, color: impactColor }}>
            {data.gdpImpact > 0 ? "+" : ""}{data.gdpImpact.toFixed(3)}%
          </span>
        </div>
        <div>
          Neues Wachstum:{" "}
          <span style={{ fontWeight: 700, color: growthColor }}>
            {data.adjustedGrowth > 0 ? "+" : ""}{data.adjustedGrowth.toFixed(2)}%
          </span>
        </div>
        <div>
          Abs. Verlust:{" "}
          <span style={{ fontWeight: 700 }}>
            {data.absoluteGdpLoss > 0 ? "+" : ""}{data.absoluteGdpLoss.toFixed(1)} Mrd.$
          </span>
        </div>
        <div>
          Olkosten/BIP:{" "}
          <span style={{ fontWeight: 700 }}>{data.oilCostShare.toFixed(2)}%</span>
        </div>
      </div>
    </div>
  );
}

export default function Chart({ countries, results }: ChartProps) {
  const chartData: ChartDataItem[] = countries
    .map((c) => {
      const r = results.get(c.id);
      if (!r) return null;
      return {
        name: c.name,
        flag: c.flag,
        gdpImpact: r.gdpImpact,
        adjustedGrowth: r.adjustedGrowth,
        absoluteGdpLoss: r.absoluteGdpLoss,
        oilCostShare: r.oilCostShare,
        color: c.color,
      };
    })
    .filter((d): d is ChartDataItem => d !== null)
    .sort((a, b) => a.gdpImpact - b.gdpImpact);

  return (
    <div
      style={{
        backgroundColor: "white",
        border: `1px solid ${COLORS.lightGray}`,
        borderRadius: 12,
        padding: "20px 16px",
        marginBottom: 32,
        boxShadow: "0 1px 4px rgba(20,20,19,0.04)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-poppins), Arial, sans-serif",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: 2,
          textTransform: "uppercase" as const,
          color: COLORS.midGray,
          marginBottom: 16,
          paddingLeft: 8,
        }}
      >
        BIP-WACHSTUMSEFFEKT NACH LAND (PROZENTPUNKTE)
      </div>

      <ResponsiveContainer width="100%" height={340}>
        <BarChart data={chartData} barCategoryGap="25%">
          <CartesianGrid
            horizontal={true}
            vertical={false}
            strokeDasharray="4 4"
            stroke={COLORS.lightGray}
          />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={{ stroke: COLORS.lightGray }}
            tick={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 12,
              fill: COLORS.dark,
            }}
            tickFormatter={(value: string) => {
              const item = chartData.find((d) => d.name === value);
              return item ? `${item.flag} ${value}` : value;
            }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: 11,
              fill: COLORS.midGray,
            }}
            tickFormatter={(v: number) => `${v > 0 ? "+" : ""}${v.toFixed(1)}%`}
          />
          <ReferenceLine y={0} stroke={COLORS.midGray} strokeOpacity={0.4} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(20,20,19,0.03)" }} />
          <Bar dataKey="gdpImpact" radius={[5, 5, 0, 0]} maxBarSize={56}>
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} fillOpacity={0.85} />
            ))}
            <LabelList
              dataKey="gdpImpact"
              position="top"
              formatter={((v: unknown) => {
                const n = Number(v);
                if (isNaN(n)) return "";
                return `${n > 0 ? "+" : ""}${n.toFixed(2)}%`;
              }) as never}
              style={{
                fontFamily: "var(--font-poppins), Arial, sans-serif",
                fontSize: 11,
                fill: COLORS.midGray,
              }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
