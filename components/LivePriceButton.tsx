"use client";

import React, { useState } from "react";
import { COLORS } from "@/lib/colors";

interface LivePriceButtonProps {
  onPriceReceived: (price: number) => void;
}

interface FetchInfo {
  price: number;
  source: string;
  date: string;
}

export default function LivePriceButton({ onPriceReceived }: LivePriceButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFetch, setLastFetch] = useState<FetchInfo | null>(null);

  const fetchPrice = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/oil-price");
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else if (data.price && data.price > 10 && data.price < 300) {
        onPriceReceived(Math.round(data.price));
        setLastFetch({
          price: data.price,
          source: data.source,
          date: data.date,
        });
      } else {
        setError("Ungultiger Preis empfangen");
      }
    } catch {
      setError("Verbindungsfehler. Bitte erneut versuchen.");
    }
    setLoading(false);
  };

  const SunIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );

  const CheckIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={COLORS.positive} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  return (
    <div
      style={{
        backgroundColor: "white",
        border: `1px solid ${COLORS.lightGray}`,
        borderRadius: 12,
        padding: "24px 32px",
        textAlign: "center" as const,
        maxWidth: 480,
        margin: "0 auto 32px",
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
        }}
      >
        BORSENANBINDUNG
      </div>

      <button
        onClick={fetchPrice}
        disabled={loading}
        style={{
          fontFamily: "var(--font-poppins), Arial, sans-serif",
          fontSize: 13,
          fontWeight: 600,
          padding: "12px 28px",
          borderRadius: 8,
          border: "none",
          cursor: loading ? "wait" : "pointer",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: loading ? COLORS.lightGray : COLORS.dark,
          color: loading ? COLORS.midGray : COLORS.light,
          transition: "background-color 0.2s, color 0.2s",
          width: "100%",
          maxWidth: 340,
        }}
      >
        {loading ? (
          <>
            <span
              style={{
                display: "inline-block",
                width: 14,
                height: 14,
                border: `2px solid ${COLORS.midGray}`,
                borderTopColor: "transparent",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
                marginRight: 8,
              }}
            />
            Lade...
          </>
        ) : (
          <>
            <SunIcon />
            Live-Preis abrufen (Brent Crude)
          </>
        )}
      </button>

      {lastFetch && (
        <div
          style={{
            marginTop: 12,
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: 13,
            color: COLORS.positive,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CheckIcon />
          ${lastFetch.price.toFixed(2)} via {lastFetch.source} ({lastFetch.date})
        </div>
      )}

      {error && (
        <div
          style={{
            marginTop: 12,
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: 13,
            color: COLORS.negative,
          }}
        >
          {error}
        </div>
      )}

      <div
        style={{
          marginTop: 12,
          fontFamily: "var(--font-lora), Georgia, serif",
          fontSize: 11,
          color: COLORS.midGray,
        }}
      >
        Aktuellen Brent Crude Spot-Preis per API laden und als Basispreis setzen
      </div>
    </div>
  );
}
