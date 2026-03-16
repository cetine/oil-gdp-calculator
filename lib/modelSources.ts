export interface ModelSource {
  text: string;
  source: string;
}

export const MODEL_SOURCES: Record<string, ModelSource> = {
  multiplierRange: {
    text: "Der IWF schatzt den Gesamt-Multiplikator fur Olpreisschocks auf 1.5 bis 2.5, abhangig von der Olintensitat der Volkswirtschaft und der Geschwindigkeit der geldpolitischen Reaktion.",
    source: "IMF Working Paper WP/17/15: 'Oil Prices and the Global Economy', Obstfeld/Arezki (2017)",
  },
  gdpElasticity: {
    text: "Eine Meta-Analyse von 90 Studien ergibt eine mittlere BIP-Elastizitat des Olpreises von -0.020% fur die USA (68%-Konfidenzintervall: -0.035 bis -0.006), vier Quartale nach dem Schock. Der Effekt ist kleiner als vor einem Jahrzehnt geschatzt.",
    source: "Huntington et al. (2018): 'Impacts of oil price shocks on the US economy: A meta-analysis', Energy Policy 120",
  },
  secondRound: {
    text: "Zweitrundeneffekte (Lohn-Preis-Spirale, Konsumruckgang) sind seit den 1980ern deutlich schwacher geworden. Der Wage-Pass-Through eines Olpreisschocks liegt in fortgeschrittenen Volkswirtschaften bei ca. 0.02% nach 3 Quartalen.",
    source: "IMF Working Paper WP/22/173: 'Second-Round Effects of Oil Price Shocks' (2022)",
  },
  hamiltonAsymmetry: {
    text: "Olpreisanstiege haben einen starkeren negativen Effekt auf das BIP als Preisruckgange einen positiven. Diese Asymmetrie ist in der Literatur robust belegt und erklart, warum unser lineares Modell bei Preisruckgangen tendenziell zu optimistisch ist.",
    source: "Hamilton (2003): 'What is an Oil Shock?', Journal of Econometrics 113; repliziert von Herrera/Rangaraju (2020)",
  },
};
