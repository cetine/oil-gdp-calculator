"use client";

import React, { useState } from "react";
import { COLORS } from "@/lib/colors";
import { COUNTRIES } from "@/lib/countries";
import { calculateImpact } from "@/lib/calculate";
import { MODEL_SOURCES } from "@/lib/modelSources";

interface ModelPanelProps {
  baseOilPrice: number;
}

export default function ModelPanel({ baseOilPrice }: ModelPanelProps) {
  const [open, setOpen] = useState(false);

  const headerCellStyle: React.CSSProperties = {
    fontFamily: "var(--font-poppins), Arial, sans-serif",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: "uppercase",
    color: COLORS.midGray,
    padding: "8px 6px",
    textAlign: "left",
    borderBottom: `2px solid ${COLORS.lightGray}`,
  };

  const cellStyle: React.CSSProperties = {
    fontFamily: "var(--font-lora), Georgia, serif",
    fontSize: 12,
    color: COLORS.dark,
    padding: "8px 6px",
    borderBottom: `1px solid ${COLORS.lightGray}`,
  };

  return (
    <div style={{ marginBottom: 32 }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          fontFamily: "var(--font-poppins), Arial, sans-serif",
          fontSize: 12,
          fontWeight: 600,
          color: COLORS.orange,
          backgroundColor: "rgba(217, 119, 87, 0.06)",
          border: "1px solid rgba(217, 119, 87, 0.2)",
          borderRadius: 8,
          padding: "12px 20px",
          cursor: "pointer",
          width: "100%",
          textAlign: "left" as const,
        }}
      >
        {open ? "\u25BC" : "\u25B6"} Finanzmodell anzeigen
      </button>

      {open && (
        <div
          style={{
            backgroundColor: "white",
            border: `1px solid ${COLORS.lightGray}`,
            borderRadius: 10,
            padding: 24,
            marginTop: 8,
            boxShadow: "0 1px 4px rgba(20,20,19,0.04)",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 15,
              fontWeight: 700,
              color: COLORS.dark,
              marginTop: 0,
              marginBottom: 16,
            }}
          >
            Transmissionsmodell: Olpreis &rarr; BIP
          </h3>

          <div
            style={{
              backgroundColor: COLORS.light,
              border: `1px solid ${COLORS.lightGray}`,
              borderRadius: 8,
              padding: 16,
              marginBottom: 20,
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: 14,
              lineHeight: 1.8,
            }}
          >
            <span style={{ color: COLORS.orange, fontWeight: 700 }}>&Delta;BIP(%)</span>{" "}
            = <span style={{ color: COLORS.negative, fontWeight: 700 }}>&minus;</span>{" "}
            Olkostenanteil &times; Nettoimportabhangigkeit &times; &Delta;Olpreis(%) &times; Multiplikator
          </div>

          <div
            style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: 13,
              lineHeight: 2,
              color: COLORS.dark,
              marginBottom: 20,
            }}
          >
            <div>
              <span style={{ color: COLORS.orange, fontWeight: 600 }}>Olkostenanteil</span>{" "}
              = (Tagesverbrauch &times; 1.000.000 &times; 365 &times; Olpreis) / BIP
            </div>
            <div>
              <span style={{ color: COLORS.orange, fontWeight: 600 }}>Nettoimportabhangigkeit</span>{" "}
              = Importierter Anteil am Gesamtverbrauch (0-1)
            </div>
            <div>
              <span style={{ color: COLORS.orange, fontWeight: 600 }}>Multiplikator</span>{" "}
              = Zweitrundeneffekte, 1.5 bis 2.5 (IWF WP/17/15, Obstfeld/Arezki 2017)
            </div>
          </div>

          <div style={{ overflowX: "auto" as const }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse" as const,
                minWidth: 500,
              }}
            >
              <thead>
                <tr>
                  <th style={headerCellStyle}>Land</th>
                  <th style={headerCellStyle}>Verbr. (Mb/d)</th>
                  <th style={headerCellStyle}>BIP (Bio.$)</th>
                  <th style={headerCellStyle}>Import %</th>
                  <th style={headerCellStyle}>Multipl.</th>
                  <th style={headerCellStyle}>Olkosten/BIP</th>
                </tr>
              </thead>
              <tbody>
                {COUNTRIES.map((c) => {
                  const result = calculateImpact(c, 0, baseOilPrice);
                  return (
                    <tr key={c.id}>
                      <td style={{ ...cellStyle, color: c.color, fontWeight: 600, fontFamily: "var(--font-poppins), Arial, sans-serif" }}>
                        {c.flag} {c.name}
                      </td>
                      <td style={cellStyle}>{c.consumption.toFixed(1)}</td>
                      <td style={cellStyle}>{c.gdp.toFixed(1)}</td>
                      <td style={cellStyle}>{(c.importDep * 100).toFixed(0)}%</td>
                      <td style={cellStyle}>{c.multiplier.toFixed(1)}</td>
                      <td style={cellStyle}>{result.oilCostShare.toFixed(2)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Sources and methodology */}
          <div
            style={{
              marginTop: 24,
              padding: 16,
              backgroundColor: COLORS.light,
              border: `1px solid ${COLORS.lightGray}`,
              borderRadius: 8,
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
                marginBottom: 14,
              }}
            >
              QUELLEN UND METHODIK
            </div>

            {Object.values(MODEL_SOURCES).map((entry, i) => (
              <div
                key={i}
                style={{
                  marginBottom: i < Object.values(MODEL_SOURCES).length - 1 ? 14 : 0,
                  paddingBottom: i < Object.values(MODEL_SOURCES).length - 1 ? 14 : 0,
                  borderBottom:
                    i < Object.values(MODEL_SOURCES).length - 1
                      ? `1px solid ${COLORS.lightGray}`
                      : "none",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontSize: 12,
                    color: COLORS.dark,
                    lineHeight: 1.6,
                    marginBottom: 4,
                  }}
                >
                  {entry.text}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontSize: 11,
                    color: COLORS.midGray,
                    fontStyle: "italic",
                    lineHeight: 1.5,
                  }}
                >
                  {entry.source}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 16,
              paddingTop: 12,
              borderTop: `1px solid ${COLORS.lightGray}`,
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: 11,
              color: COLORS.midGray,
            }}
          >
            Parameterdaten: IWF World Economic Outlook, OECD Economic Surveys, EIA International Energy Statistics (2024).
          </div>
        </div>
      )}
    </div>
  );
}
