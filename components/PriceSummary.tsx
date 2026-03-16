"use client";

import React from "react";
import { COLORS } from "@/lib/colors";

interface PriceSummaryProps {
  basePrice: number;
  priceChange: number;
  totalGdpEffect: number;
}

export default function PriceSummary({ basePrice, priceChange, totalGdpEffect }: PriceSummaryProps) {
  const newPrice = Math.round(basePrice * (1 + priceChange / 100));
  const changeColor = priceChange > 0 ? COLORS.negative : priceChange < 0 ? COLORS.positive : COLORS.dark;
  const gdpColor = totalGdpEffect < 0 ? COLORS.negative : totalGdpEffect > 0 ? COLORS.positive : COLORS.dark;

  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--font-poppins), Arial, sans-serif",
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: COLORS.midGray,
    marginBottom: 4,
  };

  const valueStyle: React.CSSProperties = {
    fontFamily: "var(--font-poppins), Arial, sans-serif",
    fontSize: 26,
    fontWeight: 700,
  };

  const arrowStyle: React.CSSProperties = {
    fontFamily: "var(--font-poppins), Arial, sans-serif",
    fontSize: 20,
    color: COLORS.lightGray,
    margin: "0 16px",
    alignSelf: "center",
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: 32,
        padding: "0 16px",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={labelStyle}>AKTUELL</div>
        <div style={{ ...valueStyle, color: COLORS.dark }}>${basePrice}</div>
      </div>

      <span style={arrowStyle}>&rarr;</span>

      <div style={{ textAlign: "center" }}>
        <div style={labelStyle}>NEUER PREIS</div>
        <div style={{ ...valueStyle, color: changeColor }}>${newPrice}</div>
      </div>

      <span style={arrowStyle}>&rarr;</span>

      <div style={{ textAlign: "center" }}>
        <div style={labelStyle}>GESAMT BIP-EFFEKT</div>
        <div style={{ ...valueStyle, color: gdpColor }}>
          {totalGdpEffect > 0 ? "+" : ""}{totalGdpEffect.toFixed(1)} Mrd.$
        </div>
      </div>
    </div>
  );
}
