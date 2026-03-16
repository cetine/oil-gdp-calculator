"use client";

import React, { useState, useMemo } from "react";
import { COLORS } from "@/lib/colors";
import { COUNTRIES } from "@/lib/countries";
import { calculateImpact } from "@/lib/calculate";
import Slider from "./Slider";
import LivePriceButton from "./LivePriceButton";
import PriceSummary from "./PriceSummary";
import Chart from "./Chart";
import CountryCard from "./CountryCard";
import ModelPanel from "./ModelPanel";
import HistoricalBacktest from "./HistoricalBacktest";

export default function Calculator() {
  const [oilPriceChange, setOilPriceChange] = useState(30);
  const [baseOilPrice, setBaseOilPrice] = useState(75);

  const results = useMemo(() => {
    const map = new Map<string, ReturnType<typeof calculateImpact>>();
    for (const country of COUNTRIES) {
      map.set(country.id, calculateImpact(country, oilPriceChange, baseOilPrice));
    }
    return map;
  }, [oilPriceChange, baseOilPrice]);

  const totalGdpEffect = useMemo(() => {
    let total = 0;
    for (const [, result] of results) {
      total += result.absoluteGdpLoss;
    }
    return total;
  }, [results]);

  const strongestId = useMemo(() => {
    let minImpact = 0;
    let id = "";
    for (const [countryId, result] of results) {
      if (Math.abs(result.gdpImpact) > Math.abs(minImpact)) {
        minImpact = result.gdpImpact;
        id = countryId;
      }
    }
    return id;
  }, [results]);

  return (
    <div
      style={{
        backgroundColor: COLORS.light,
        minHeight: "100vh",
        padding: "48px 24px 64px",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Header */}
        <header style={{ textAlign: "center" as const, marginBottom: 40 }}>
          <div
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase" as const,
              color: COLORS.orange,
              marginBottom: 12,
            }}
          >
            MAKROOKONOMISCHES MODELL
          </div>
          <h1
            style={{
              fontFamily: "var(--font-poppins), Arial, sans-serif",
              fontSize: 38,
              fontWeight: 800,
              lineHeight: 1.15,
              color: COLORS.dark,
              margin: "0 0 16px",
            }}
          >
            Olpreis &rarr; BIP
            <br />
            <span style={{ color: COLORS.orange }}>Wirkungsrechner</span>
          </h1>
          <p
            style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: 15,
              lineHeight: 1.65,
              color: COLORS.midGray,
              maxWidth: 580,
              margin: "0 auto",
            }}
          >
            Simulieren Sie, wie Veranderungen des Brent-Rohol-Preises das BIP-Wachstum
            von sechs grossen Volkswirtschaften beeinflussen, basierend auf einem
            makrookonomischen Transmissionsmodell.
          </p>
        </header>

        {/* Live Price */}
        <LivePriceButton onPriceReceived={setBaseOilPrice} />

        {/* Sliders */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
            marginBottom: 32,
            backgroundColor: "white",
            border: `1px solid ${COLORS.lightGray}`,
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 1px 4px rgba(20,20,19,0.04)",
          }}
        >
          <Slider
            label="Olpreisveranderung"
            value={oilPriceChange}
            min={-50}
            max={100}
            step={1}
            unit="%"
            color={COLORS.orange}
            onChange={setOilPriceChange}
            colorBySign
          />
          <Slider
            label="Basispreis (Brent)"
            value={baseOilPrice}
            min={40}
            max={150}
            step={1}
            unit="$"
            color={COLORS.orange}
            onChange={setBaseOilPrice}
          />
        </div>

        {/* Price Summary */}
        <PriceSummary
          basePrice={baseOilPrice}
          priceChange={oilPriceChange}
          totalGdpEffect={totalGdpEffect}
        />

        {/* Chart */}
        <Chart countries={COUNTRIES} results={results} />

        {/* Country Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 12,
            marginBottom: 32,
          }}
        >
          {COUNTRIES.map((country) => {
            const result = results.get(country.id);
            if (!result) return null;
            return (
              <CountryCard
                key={country.id}
                country={country}
                result={result}
                isStrongest={country.id === strongestId}
              />
            );
          })}
        </div>

        {/* Historical Backtest */}
        <HistoricalBacktest />

        {/* Model Panel */}
        <ModelPanel baseOilPrice={baseOilPrice} />

        {/* Footer */}
        <footer
          style={{
            textAlign: "center" as const,
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: 11,
            color: COLORS.midGray,
            paddingTop: 16,
            borderTop: `1px solid ${COLORS.lightGray}`,
          }}
        >
          Modellbasierte Schatzung. Keine Anlageberatung. Datenquellen: IWF, OECD, EIA (2024).
        </footer>
      </div>
    </div>
  );
}
