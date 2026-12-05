/**
 * Illustrative Douala schedule for the demo. This is not a customs liquidation.
 *
 * Customs duty is set at 20% of the vehicle price. Published guides still
 * disagree between the former 30% CEMAC tourist-car rate and the 2026 CEEAC
 * band. Change `customsDutyRate` here if the brief should show the other figure.
 *
 * Excise steps follow the 2026 finance-law ages (under / over 2 500 cm³).
 * VAT is shown as 19.25% (17.5% plus the usual additional centimes).
 * The verification tax is the flat 29 813 FCFA figure published for used cars.
 * Port and Djama transit amounts are demo flats — edit them freely.
 */
export const rates = {
  /** Printed on the sheet and used to compute the vehicle's age. */
  asOf: "2026-12-05",
  /** Indicative demo rate. The sheet prints "1 USD = {fcfaPerUsd} FCFA". */
  fcfaPerUsd: 610,
  customsDutyRate: 0.2,
  vatRate: 0.1925,
  /** Additional communal centimes, as a share of the excise principal. */
  exciseCentimesRate: 0.05,
  verificationFcfa: 29_813,
  portFcfa: 185_000,
  transitFcfa: 250_000,
  /** Passenger cars at or under this displacement follow the longer zero-excise window. */
  exciseCcThreshold: 2500,
} as const;

export type Rates = typeof rates;
