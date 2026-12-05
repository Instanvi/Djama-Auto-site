import type { Car } from "@/data/cars";
import { rates, type Rates } from "@/data/rates";

export type EstimateLine = {
  id:
    | "vehicle"
    | "freight"
    | "duty"
    | "excise"
    | "exciseCentimes"
    | "vat"
    | "verification"
    | "port"
    | "transit";
  amount: number;
  /** Decimal rate (0.2 = 20%). Null when the line is a flat amount or the vehicle price. */
  rate: number | null;
  kind: "percent" | "flat" | "plain";
};

export type Estimate = {
  lines: EstimateLine[];
  totalFcfa: number;
  totalUsd: number;
  fcfaPerUsd: number;
  /** ISO date from the rate file, for example 2026-12-05. */
  asOf: string;
  exciseRate: number;
};

function money(value: number): number {
  return Math.round(value);
}

/**
 * Excise on a passenger car from the 2026 finance-law steps.
 * Age is calendar years between the model year and `asOf`.
 * At or under 2 500 cm³: 0% through 12 years, 12.5% to 20, then 25%.
 * Above 2 500 cm³: 12.5% through 15 years, then 25%.
 */
export function exciseRateFor(car: Car, asOfYear: number, schedule: Rates = rates): number {
  const age = asOfYear - car.year;
  if (car.engineCc <= schedule.exciseCcThreshold) {
    if (age <= 12) return 0;
    if (age <= 20) return 0.125;
    return 0.25;
  }
  if (age <= 15) return 0.125;
  return 0.25;
}

export function estimateCar(car: Car, schedule: Rates = rates): Estimate {
  const asOfYear = Number(schedule.asOf.slice(0, 4));
  const price = car.priceFcfa;
  const duty = money(price * schedule.customsDutyRate);
  const exciseRate = exciseRateFor(car, asOfYear, schedule);
  const excise = money((price + duty) * exciseRate);
  const exciseCentimes = money(excise * schedule.exciseCentimesRate);
  const vat = money((price + duty + excise) * schedule.vatRate);
  const verification = car.condition === "used" ? schedule.verificationFcfa : 0;

  const lines: EstimateLine[] = [
    { id: "vehicle", amount: price, rate: null, kind: "plain" },
    { id: "freight", amount: car.freightFcfa, rate: null, kind: "flat" },
    { id: "duty", amount: duty, rate: schedule.customsDutyRate, kind: "percent" },
    { id: "excise", amount: excise, rate: exciseRate, kind: "percent" },
    {
      id: "exciseCentimes",
      amount: exciseCentimes,
      rate: schedule.exciseCentimesRate,
      kind: "percent",
    },
    { id: "vat", amount: vat, rate: schedule.vatRate, kind: "percent" },
    { id: "verification", amount: verification, rate: null, kind: "flat" },
    { id: "port", amount: schedule.portFcfa, rate: null, kind: "flat" },
    { id: "transit", amount: schedule.transitFcfa, rate: null, kind: "flat" },
  ];

  const totalFcfa = lines.reduce((sum, line) => sum + line.amount, 0);

  return {
    lines,
    totalFcfa,
    totalUsd: totalFcfa / schedule.fcfaPerUsd,
    fcfaPerUsd: schedule.fcfaPerUsd,
    asOf: schedule.asOf,
    exciseRate,
  };
}
