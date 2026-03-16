"use client";

import React from "react";
import { COLORS } from "@/lib/colors";
import type { CountryData, ImpactResult } from "@/lib/calculate";

interface CountryCardProps {
  country: CountryData;
  result: ImpactResult;
  isStrongest: boolean;
}

export default function CountryCard({ country, result, isStrongest }: CountryCardProps) {
  const impactColor = result.gdpImpact < 0 ? COLORS.negative : COLORS.positive;
  const growthColor = result.adjustedGrowth < 0 ? COLORS.negative : COLORS.positive;

  return (
    <div
      style={{
        backgroundColor: isStrongest ? "rgba(217, 119, 87, 0.06)" : "white",
        border: `1px solid ${isStrongest ? "rgba(217, 119, 87, 0.3)" : COLORS.lightGray}`,
        borderRadius: 10,
        padding: 16,
        position: "relative" as const,
        boxShadow: "0 1px 4px rgba(20,20,19,0.04)",
      }}
    >
      {isStrongest && (
        <div
          style={{
            position: "absolute" as const,
            top: 8,
            right: 10,
            fontFamily: "var(--font-poppins), Arial, sans-serif",
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: 1,
            textTransform: "uppercase" as const,
            color: COLORS.negative,
          }}
        >
          STARKSTER EFFEKT
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <span style={{ fontSize: 24 }}>{country.flag}</span>
        <div>
          <div
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: COLORS.dark,
            }}
          >
            {country.name}
          </div>
          <div
            style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: 11,
              color: COLORS.midGray,
            }}
          >
            Basis-Wachstum: {country.baseGrowth}%
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <div>
          <div
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: 1,
              textTransform: "uppercase" as const,
              color: COLORS.midGray,
              marginBottom: 2,
            }}
          >
            BIP-Effekt
          </div>
          <div
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 18,
              fontWeight: 700,
              color: impactColor,
            }}
          >
            {result.gdpImpact > 0 ? "+" : ""}{result.gdpImpact.toFixed(2)}%
          </div>
        </div>
        <div>
          <div
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: 1,
              textTransform: "uppercase" as const,
              color: COLORS.midGray,
              marginBottom: 2,
            }}
          >
            Neues Wachstum
          </div>
          <div
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 18,
              fontWeight: 700,
              color: growthColor,
            }}
          >
            {result.adjustedGrowth > 0 ? "+" : ""}{result.adjustedGrowth.toFixed(2)}%
          </div>
        </div>
      </div>
    </div>
  );
}
