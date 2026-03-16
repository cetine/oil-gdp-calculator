export interface CountryData {
  id: string;
  name: string;
  flag: string;
  consumption: number;
  gdp: number;
  importDep: number;
  multiplier: number;
  color: string;
  baseGrowth: number;
}

export interface ImpactResult {
  oilCostShare: number;
  gdpImpact: number;
  adjustedGrowth: number;
  absoluteGdpLoss: number;
}

export function calculateImpact(
  country: CountryData,
  oilPriceChange: number,
  baseOilPrice: number
): ImpactResult {
  const annualCost = country.consumption * 1e6 * 365 * baseOilPrice;
  const gdpValue = country.gdp * 1e12;
  const oilCostShare = annualCost / gdpValue;
  const gdpImpact =
    -oilCostShare *
    country.importDep *
    (oilPriceChange / 100) *
    country.multiplier *
    100;
  return {
    oilCostShare: oilCostShare * 100,
    gdpImpact,
    adjustedGrowth: country.baseGrowth + gdpImpact,
    absoluteGdpLoss: (gdpImpact / 100) * country.gdp * 1000,
  };
}
