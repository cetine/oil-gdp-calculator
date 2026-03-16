import { COLORS } from "./colors";
import type { CountryData } from "./calculate";

export const COUNTRIES: CountryData[] = [
  { id: "usa", name: "USA",         flag: "\u{1F1FA}\u{1F1F8}", consumption: 20.0, gdp: 28.0, importDep: 0.20, multiplier: 1.8, color: COLORS.blue,   baseGrowth: 2.1 },
  { id: "de",  name: "Deutschland", flag: "\u{1F1E9}\u{1F1EA}", consumption: 2.0,  gdp: 4.5,  importDep: 0.95, multiplier: 2.2, color: COLORS.orange, baseGrowth: 0.7 },
  { id: "eu",  name: "EU",          flag: "\u{1F1EA}\u{1F1FA}", consumption: 10.0, gdp: 18.0, importDep: 0.85, multiplier: 2.0, color: "#8a7e6b",     baseGrowth: 1.1 },
  { id: "fr",  name: "Frankreich",  flag: "\u{1F1EB}\u{1F1F7}", consumption: 1.5,  gdp: 3.1,  importDep: 0.98, multiplier: 1.9, color: "#9a8573",     baseGrowth: 0.9 },
  { id: "uk",  name: "UK",          flag: "\u{1F1EC}\u{1F1E7}", consumption: 1.4,  gdp: 3.3,  importDep: 0.40, multiplier: 1.7, color: COLORS.green,  baseGrowth: 1.3 },
  { id: "cn",  name: "China",       flag: "\u{1F1E8}\u{1F1F3}", consumption: 16.0, gdp: 18.0, importDep: 0.72, multiplier: 2.4, color: "#7a93a8",     baseGrowth: 4.8 },
];
