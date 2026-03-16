export interface HistoricalShock {
  id: string;
  name: string;
  year: string;
  trigger: string;
  oilPriceBefore: number;
  oilPriceAfter: number;
  priceChange: number;
  actualGdpImpacts: {
    usa: number;
    de: number;
    fr: number;
    uk: number;
    cn: number | null;
    eu: number | null;
  };
  source: string;
}

export const HISTORICAL_SHOCKS: HistoricalShock[] = [
  {
    id: "1973",
    name: "OPEC-Embargo",
    year: "1973-74",
    trigger: "Jom-Kippur-Krieg, OAPEC-Embargo gegen westliche Staaten",
    oilPriceBefore: 3,
    oilPriceAfter: 12,
    priceChange: 300,
    actualGdpImpacts: {
      usa: -4.7,
      de: -1.4,
      fr: -1.0,
      uk: -3.9,
      cn: null,
      eu: -2.5,
    },
    source: "ScienceDirect, Weltbank, ONS, INSEE",
  },
  {
    id: "1979",
    name: "Iranische Revolution",
    year: "1979-80",
    trigger: "Sturz des Schahs, Iran-Irak-Krieg, OPEC-Produktionskurzung",
    oilPriceBefore: 14,
    oilPriceAfter: 40,
    priceChange: 186,
    actualGdpImpacts: {
      usa: -3.0,
      de: -0.4,
      fr: -1.0,
      uk: -2.0,
      cn: null,
      eu: -1.8,
    },
    source: "US DoE, Bundesbank, ONS, IMF WEO Historical",
  },
  {
    id: "1990",
    name: "Golfkrieg",
    year: "1990-91",
    trigger: "Iraks Invasion Kuwaits, UN-Embargo gegen Irak",
    oilPriceBefore: 18,
    oilPriceAfter: 36,
    priceChange: 100,
    actualGdpImpacts: {
      usa: -1.0,
      de: 0.5,
      fr: -0.8,
      uk: -1.4,
      cn: 3.8,
      eu: -0.5,
    },
    source: "Hamilton (2009), Brookings, Weltbank WDI",
  },
  {
    id: "2008",
    name: "Olpreis-Spike",
    year: "2007-08",
    trigger: "Spekulationsblase, starke globale Nachfrage, geringe Reservekapazitat",
    oilPriceBefore: 55,
    oilPriceAfter: 147,
    priceChange: 167,
    actualGdpImpacts: {
      usa: -2.6,
      de: -5.6,
      fr: -2.9,
      uk: -4.2,
      cn: 6.4,
      eu: -4.3,
    },
    source: "Hamilton (2009), Destatis, Eurostat, Weltbank. Hinweis: Finanzkrise uberlagert",
  },
  {
    id: "2014",
    name: "Preiseinbruch",
    year: "2014-16",
    trigger: "US-Shale-Boom, OPEC weigert sich zu kurzen, Uberangebot",
    oilPriceBefore: 110,
    oilPriceAfter: 30,
    priceChange: -73,
    actualGdpImpacts: {
      usa: 0.3,
      de: 0.4,
      fr: 0.2,
      uk: 0.5,
      cn: -0.3,
      eu: 0.4,
    },
    source: "IMF WEO 2016, OECD Economic Outlook",
  },
  {
    id: "2020",
    name: "COVID-Crash",
    year: "2020",
    trigger: "Pandemie-Lockdowns, Nachfragekollaps, Saudi-Russland Preiskrieg",
    oilPriceBefore: 65,
    oilPriceAfter: 20,
    priceChange: -69,
    actualGdpImpacts: {
      usa: -2.2,
      de: -4.5,
      fr: -7.5,
      uk: -9.3,
      cn: 2.2,
      eu: -5.7,
    },
    source: "IMF WEO 2021. Hinweis: COVID-Effekt dominierte massiv den Olpreiseffekt",
  },
];

export const SHOCK_COMMENTS: Record<string, string> = {
  "1973": "Modell unterschatzt den Effekt deutlich. In den 70ern war die Olintensitat der Wirtschaft 2-3x hoher als heute, und die Zweitrundeneffekte (Stagflation, Lohn-Preis-Spirale) verstarkten den Schock massiv.",
  "1979": "Ahnliches Muster: Das heutige Modell bildet die damalige Olabhangigkeit nicht ab. Zusatzlich verscharfte die restriktive Geldpolitik (Volcker-Schock in den USA) die Rezession.",
  "1990": "Modell trifft die USA recht gut. Deutschland ist ein Sonderfall: Der Wiedervereinigungsboom uberlagerte den Olschock komplett. Der Golfkrieg-Spike war zudem kurzlebig (6 Monate).",
  "2008": "Schwer zu isolieren: Die Finanzkrise uberlagerte den Olschock. Hamilton (2009) argumentiert, dass der Olpreisanstieg die US-Rezession mit ausgelost hat, aber die Bankenkrise den Effekt vervielfachte.",
  "2014": "Hier zeigt das Modell seine Starke: Fur Olimporteure war der Preisverfall ein Konjunkturstimulus. Das Modell trifft die Richtung und ungefahre Grossenordnung gut.",
  "2020": "Sonderfall: Der Olpreisverfall war FOLGE des Nachfrageeinbruchs, nicht Ursache. Lockdowns dominierten den GDP-Effekt komplett. Das Modell ist hier nicht anwendbar, weil die Kausalrichtung umgekehrt war.",
};
