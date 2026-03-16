"use client";

import React from "react";
import { COLORS } from "@/lib/colors";

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  color: string;
  onChange: (value: number) => void;
  colorBySign?: boolean;
}

export default function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  color,
  onChange,
  colorBySign,
}: SliderProps) {
  const range = max - min;
  const zeroOffset = min < 0 ? ((0 - min) / range) * 100 : 0;
  const valueOffset = ((value - min) / range) * 100;

  let fillColor = color;
  if (colorBySign) {
    fillColor = value > 0 ? COLORS.negative : value < 0 ? COLORS.positive : COLORS.midGray;
  }

  const fillLeft = min < 0 ? Math.min(zeroOffset, valueOffset) : 0;
  const fillWidth = min < 0 ? Math.abs(valueOffset - zeroOffset) : valueOffset;

  const displayValue = unit === "%"
    ? `${value > 0 ? "+" : ""}${value}%`
    : `$${value}`;

  return (
    <div style={{ flex: 1, minWidth: 280 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 12,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-poppins), Arial, sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: "uppercase" as const,
            color: COLORS.midGray,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: "var(--font-poppins), Arial, sans-serif",
            fontSize: 22,
            fontWeight: 700,
            color: fillColor,
          }}
        >
          {displayValue}
        </span>
      </div>
      <div
        style={{
          position: "relative" as const,
          height: 24,
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            position: "absolute" as const,
            left: 0,
            right: 0,
            height: 4,
            backgroundColor: COLORS.lightGray,
            borderRadius: 2,
          }}
        />
        <div
          style={{
            position: "absolute" as const,
            left: `${fillLeft}%`,
            width: `${fillWidth}%`,
            height: 4,
            backgroundColor: fillColor,
            borderRadius: 2,
            transition: "left 0.05s, width 0.05s",
          }}
        />
        <div
          style={{
            position: "absolute" as const,
            left: `calc(${valueOffset}% - 8px)`,
            width: 16,
            height: 16,
            borderRadius: "50%",
            backgroundColor: fillColor,
            border: `3px solid ${COLORS.light}`,
            boxShadow: "0 1px 4px rgba(20,20,19,0.15)",
            transition: "left 0.05s",
            pointerEvents: "none" as const,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            position: "absolute" as const,
            left: 0,
            width: "100%",
            height: 24,
            opacity: 0,
            cursor: "pointer",
            margin: 0,
          }}
        />
      </div>
    </div>
  );
}
