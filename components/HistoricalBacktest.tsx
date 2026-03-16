"use client";

import React from "react";
import { COLORS } from "@/lib/colors";
import { COUNTRIES } from "@/lib/countries";
import { calculateImpact } from "@/lib/calculate";
import { HISTORICAL_SHOCKS, SHOCK_COMMENTS } from "@/lib/historicalShocks";
import type { HistoricalShock } from "@/lib/historicalShocks";

type CountryKey = "usa" | "de" | "fr" | "uk" | "cn" | "eu";

const COUNTRY_LABELS: Record<CountryKey, string> = {
  usa: "USA",
  de: "DE",
  fr: "FR",
  uk: "UK",
  cn: "CN",
  eu: "EU",
};

function getAccuracyColor(modelValue: number, realValue: number | null): string {
  if (realValue === null) return COLORS.midGray;
  const sameDirection =
    (modelValue >= 0 && realValue >= 0) || (modelValue < 0 && realValue < 0);
  if (!sameDirection) return COLORS.negative;
  const ratio =
    Math.abs(realValue) > 0.01
      ? Math.abs(modelValue) / Math.abs(realValue)
      : Math.abs(modelValue) < 0.01
        ? 1
        : 10;
  if (ratio >= 0.5 && ratio <= 2.0) return COLORS.positive;
  return COLORS.orange;
}

function getAccuracyLabel(modelValue: number, realValue: number | null): string {
  if (realValue === null) return "k.A.";
  const sameDirection =
    (modelValue >= 0 && realValue >= 0) || (modelValue < 0 && realValue < 0);
  if (!sameDirection) return "Nicht anwendbar";
  const ratio =
    Math.abs(realValue) > 0.01
      ? Math.abs(modelValue) / Math.abs(realValue)
      : Math.abs(modelValue) < 0.01
        ? 1
        : 10;
  if (ratio >= 0.5 && ratio <= 2.0) return "Gute Ubereinstimmung";
  return "Richtung stimmt";
}

function ShockCard({ shock }: { shock: HistoricalShock }) {
  const changeColor = shock.priceChange > 0 ? COLORS.negative : COLORS.positive;
  const comment = SHOCK_COMMENTS[shock.id] || "";

  const countryKeys: CountryKey[] = ["usa", "de", "eu", "fr", "uk", "cn"];

  const modelPredictions: Record<string, number> = {};
  for (const key of countryKeys) {
    const country = COUNTRIES.find((c) => c.id === key);
    if (country) {
      const result = calculateImpact(country, shock.priceChange, shock.oilPriceBefore);
      modelPredictions[key] = result.gdpImpact;
    }
  }

  const headerCell: React.CSSProperties = {
    fontFamily: "var(--font-poppins), Arial, sans-serif",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: "uppercase",
    color: COLORS.midGray,
    padding: "6px 5px",
    textAlign: "right",
    borderBottom: `2px solid ${COLORS.lightGray}`,
  };

  const dataCell: React.CSSProperties = {
    fontFamily: "var(--font-lora), Georgia, serif",
    fontSize: 12,
    padding: "5px 5px",
    textAlign: "right",
    borderBottom: `1px solid ${COLORS.lightGray}`,
  };

  return (
    <div
      style={{
        backgroundColor: "white",
        border: `1px solid ${COLORS.lightGray}`,
        borderRadius: 12,
        padding: 20,
        marginBottom: 16,
        boxShadow: "0 1px 4px rgba(20,20,19,0.04)",
      }}
    >
      {/* Top row: meta + price change */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
          alignItems: "flex-start",
          marginBottom: 16,
        }}
      >
        {/* Left: name, year, trigger */}
        <div style={{ flex: "1 1 220px", minWidth: 200 }}>
          <div
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 16,
              fontWeight: 700,
              color: COLORS.dark,
              marginBottom: 2,
            }}
          >
            {shock.name}
          </div>
          <div
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 11,
              fontWeight: 600,
              color: COLORS.midGray,
              marginBottom: 6,
            }}
          >
            {shock.year}
          </div>
          <div
            style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: 12,
              color: COLORS.midGray,
              lineHeight: 1.5,
            }}
          >
            {shock.trigger}
          </div>
        </div>

        {/* Right: price change */}
        <div
          style={{
            flex: "0 0 auto",
            textAlign: "center",
            padding: "8px 16px",
            backgroundColor: COLORS.light,
            borderRadius: 10,
            border: `1px solid ${COLORS.lightGray}`,
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 24,
              fontWeight: 800,
              color: changeColor,
              lineHeight: 1.2,
            }}
          >
            {shock.priceChange > 0 ? "+" : ""}{shock.priceChange}%
          </div>
          <div
            style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: 12,
              color: COLORS.midGray,
              marginTop: 4,
            }}
          >
            ${shock.oilPriceBefore} &rarr; ${shock.oilPriceAfter}
          </div>
        </div>
      </div>

      {/* Comparison table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 400 }}>
          <thead>
            <tr>
              <th style={{ ...headerCell, textAlign: "left" }}>Land</th>
              {countryKeys.map((key) => (
                <th key={key} style={headerCell}>
                  {COUNTRY_LABELS[key]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                style={{
                  ...dataCell,
                  textAlign: "left",
                  fontFamily: "var(--font-poppins), Arial, sans-serif",
                  fontWeight: 600,
                  fontSize: 10,
                  letterSpacing: 1,
                  textTransform: "uppercase" as const,
                  color: COLORS.orange,
                }}
              >
                Modell
              </td>
              {countryKeys.map((key) => {
                const val = modelPredictions[key];
                const realVal = shock.actualGdpImpacts[key];
                if (val === undefined) {
                  return <td key={key} style={{ ...dataCell, color: COLORS.midGray }}>-</td>;
                }
                const color = getAccuracyColor(val, realVal);
                return (
                  <td key={key} style={{ ...dataCell, color, fontWeight: 600 }}>
                    {val > 0 ? "+" : ""}{val.toFixed(1)}%
                  </td>
                );
              })}
            </tr>
            <tr>
              <td
                style={{
                  ...dataCell,
                  textAlign: "left",
                  fontFamily: "var(--font-poppins), Arial, sans-serif",
                  fontWeight: 600,
                  fontSize: 10,
                  letterSpacing: 1,
                  textTransform: "uppercase" as const,
                  color: COLORS.dark,
                }}
              >
                Real
              </td>
              {countryKeys.map((key) => {
                const val = shock.actualGdpImpacts[key];
                if (val === null) {
                  return (
                    <td key={key} style={{ ...dataCell, color: COLORS.midGray, fontStyle: "italic" }}>
                      k.A.
                    </td>
                  );
                }
                const valColor = val < 0 ? COLORS.negative : COLORS.positive;
                return (
                  <td key={key} style={{ ...dataCell, color: valColor, fontWeight: 600 }}>
                    {val > 0 ? "+" : ""}{val.toFixed(1)}%
                  </td>
                );
              })}
            </tr>
            <tr>
              <td
                style={{
                  ...dataCell,
                  textAlign: "left",
                  fontFamily: "var(--font-poppins), Arial, sans-serif",
                  fontWeight: 600,
                  fontSize: 9,
                  letterSpacing: 1,
                  textTransform: "uppercase" as const,
                  color: COLORS.midGray,
                  borderBottom: "none",
                }}
              >
                Bewertung
              </td>
              {countryKeys.map((key) => {
                const modelVal = modelPredictions[key];
                const realVal = shock.actualGdpImpacts[key];
                if (modelVal === undefined) {
                  return <td key={key} style={{ ...dataCell, borderBottom: "none" }}>-</td>;
                }
                const color = getAccuracyColor(modelVal, realVal);
                const label = getAccuracyLabel(modelVal, realVal);
                return (
                  <td
                    key={key}
                    style={{
                      ...dataCell,
                      fontSize: 9,
                      fontFamily: "var(--font-poppins), Arial, sans-serif",
                      fontWeight: 600,
                      color,
                      borderBottom: "none",
                    }}
                  >
                    {label}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Comment */}
      {comment && (
        <div
          style={{
            marginTop: 14,
            padding: "10px 14px",
            backgroundColor: COLORS.light,
            borderRadius: 8,
            border: `1px solid ${COLORS.lightGray}`,
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: 12,
            lineHeight: 1.6,
            color: COLORS.dark,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: "uppercase" as const,
              color: COLORS.orange,
              marginRight: 8,
            }}
          >
            ABWEICHUNG
          </span>
          {comment}
        </div>
      )}

      {/* Source */}
      <div
        style={{
          marginTop: 10,
          fontFamily: "var(--font-lora), Georgia, serif",
          fontSize: 10,
          color: COLORS.midGray,
          fontStyle: "italic",
        }}
      >
        Quellen: {shock.source}
      </div>
    </div>
  );
}

export default function HistoricalBacktest() {
  return (
    <div style={{ marginBottom: 32 }}>
      <h2
        style={{
          fontFamily: "var(--font-poppins), Arial, sans-serif",
          fontSize: 18,
          fontWeight: 700,
          color: COLORS.dark,
          marginBottom: 4,
        }}
      >
        Modell vs. Realitat: Historische Olschocks
      </h2>
      <p
        style={{
          fontFamily: "var(--font-lora), Georgia, serif",
          fontSize: 14,
          color: COLORS.midGray,
          marginBottom: 20,
          lineHeight: 1.5,
        }}
      >
        Was hatte unser Modell vorhergesagt, und was ist wirklich passiert?
      </p>

      {HISTORICAL_SHOCKS.map((shock) => (
        <ShockCard key={shock.id} shock={shock} />
      ))}

      <div
        style={{
          fontFamily: "var(--font-lora), Georgia, serif",
          fontSize: 11,
          color: COLORS.midGray,
          fontStyle: "italic",
          lineHeight: 1.6,
          padding: "12px 0",
          borderTop: `1px solid ${COLORS.lightGray}`,
        }}
      >
        Hinweis: Die Modellvorhersagen verwenden die heutigen Landerparameter (Verbrauch, BIP, Importabhangigkeit)
        als Annaherung. Die tatsachlichen Werte waren zum Zeitpunkt der Schocks teilweise deutlich anders.
        Die Kommentare erklaren jeweils die wichtigsten Abweichungsursachen.
      </div>
    </div>
  );
}
