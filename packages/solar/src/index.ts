/**
 * Deterministic solar sizing engine (docs/08-solar-center.md).
 * Infy calls this as a tool; an LLM never does this arithmetic.
 * All factors come from admin-managed parameters; DEFAULT_PARAMS are placeholders
 * until the technical team confirms them.
 */

export type BatteryChemistry = 'lithium' | 'gel';

export interface ApplianceLoad {
  /** Rated power of one unit in watts. */
  watts: number;
  quantity: number;
  dayHours: number;
  nightHours: number;
  /** Startup surge multiplier (motors/compressors), e.g. 3 for a fridge. Defaults to 1. */
  surgeFactor?: number;
}

export interface AmpsLoad {
  dayAmps: number;
  dayHours: number;
  nightAmps: number;
  nightHours: number;
}

export interface SolarParams {
  /** Grid/appliance voltage used to convert amps to watts. */
  acVoltage: number;
  /** Peak sun hours for the governorate. */
  peakSunHours: number;
  /** Fraction of panel nameplate power available in practice (heat, dust, wiring). */
  panelDerate: number;
  /** Hours of good sun available to recharge the battery. */
  chargeHours: number;
  /** Battery charge efficiency. */
  chargeEfficiency: number;
  /** Inverter efficiency when running from the battery. */
  inverterEfficiency: number;
  /** Inverter continuous-power headroom over the peak load. */
  inverterMargin: number;
  depthOfDischarge: Record<BatteryChemistry, number>;
}

export const DEFAULT_PARAMS: SolarParams = {
  acVoltage: 220,
  peakSunHours: 5,
  panelDerate: 0.85,
  chargeHours: 5,
  chargeEfficiency: 0.9,
  inverterEfficiency: 0.95,
  inverterMargin: 1.25,
  depthOfDischarge: { lithium: 0.9, gel: 0.5 },
};

export interface SizingInput {
  appliances?: readonly ApplianceLoad[];
  amps?: AmpsLoad;
  panelWatts: number;
  chemistry?: BatteryChemistry;
  params?: Partial<SolarParams>;
}

export interface SizingResult {
  dayPeakW: number;
  surgePeakW: number;
  dayEnergyWh: number;
  nightEnergyWh: number;
  /** Minimum continuous inverter rating. */
  inverterW: number;
  /** Minimum usable-adjusted battery nameplate capacity. */
  batteryWh: number;
  /** Minimum panel array nameplate power. */
  arrayW: number;
  panelCount: number;
  arrayKwp: number;
  params: SolarParams;
}

export class SolarInputError extends Error {}

function assertNonNegative(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0) throw new SolarInputError(`${label} must be >= 0`);
}

const round = (n: number, digits = 0) => {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
};

export function sizeSystem(input: SizingInput): SizingResult {
  const params: SolarParams = {
    ...DEFAULT_PARAMS,
    ...input.params,
    depthOfDischarge: { ...DEFAULT_PARAMS.depthOfDischarge, ...input.params?.depthOfDischarge },
  };
  const chemistry = input.chemistry ?? 'lithium';
  if (!input.appliances?.length && !input.amps) {
    throw new SolarInputError('Provide appliances or amps');
  }
  if (!(input.panelWatts > 0)) throw new SolarInputError('panelWatts must be > 0');

  let dayPeakW = 0;
  let surgePeakW = 0;
  let dayEnergyWh = 0;
  let nightEnergyWh = 0;

  for (const a of input.appliances ?? []) {
    for (const [v, l] of [
      [a.watts, 'watts'],
      [a.quantity, 'quantity'],
      [a.dayHours, 'dayHours'],
      [a.nightHours, 'nightHours'],
    ] as const)
      assertNonNegative(v, l);
    if (a.dayHours > 24 || a.nightHours > 24) throw new SolarInputError('hours must be <= 24');
    const w = a.watts * a.quantity;
    if (a.dayHours > 0) {
      dayPeakW += w;
      // Only the largest single surge matters at one moment; approximate by adding the extra of each start.
      surgePeakW = Math.max(surgePeakW, a.watts * ((a.surgeFactor ?? 1) - 1));
    }
    dayEnergyWh += w * a.dayHours;
    nightEnergyWh += w * a.nightHours;
  }

  if (input.amps) {
    const { dayAmps, dayHours, nightAmps, nightHours } = input.amps;
    for (const [v, l] of [
      [dayAmps, 'dayAmps'],
      [dayHours, 'dayHours'],
      [nightAmps, 'nightAmps'],
      [nightHours, 'nightHours'],
    ] as const)
      assertNonNegative(v, l);
    dayPeakW += dayAmps * params.acVoltage;
    dayEnergyWh += dayAmps * params.acVoltage * dayHours;
    nightEnergyWh += nightAmps * params.acVoltage * nightHours;
  }

  const nightPeakW = 0; // night peak never exceeds the inputs above; inverter is sized on day peak
  const inverterW = Math.max(dayPeakW, nightPeakW) * params.inverterMargin;

  const dod = params.depthOfDischarge[chemistry];
  const batteryWh = nightEnergyWh / (dod * params.inverterEfficiency);

  // The array must run the daytime load and recharge the battery within the charge window,
  // and must also produce the day's total energy at the governorate's sun hours.
  const powerBasedW =
    dayPeakW / params.panelDerate +
    nightEnergyWh / (params.chargeHours * params.chargeEfficiency * params.panelDerate);
  const energyBasedW =
    (dayEnergyWh + nightEnergyWh / params.chargeEfficiency) /
    (params.peakSunHours * params.panelDerate);
  const arrayW = Math.max(powerBasedW, energyBasedW);
  const panelCount = Math.ceil(arrayW / input.panelWatts);

  return {
    dayPeakW: round(dayPeakW),
    surgePeakW: round(dayPeakW + surgePeakW),
    dayEnergyWh: round(dayEnergyWh),
    nightEnergyWh: round(nightEnergyWh),
    inverterW: round(inverterW),
    batteryWh: round(batteryWh),
    arrayW: round(arrayW),
    panelCount,
    arrayKwp: round((panelCount * input.panelWatts) / 1000, 2),
    params,
  };
}

export interface CatalogItem {
  sku: string;
  /** Inverter continuous watts, battery Wh, or panel W. */
  rating: number;
}

/** Smallest catalog item that meets the requirement, or null when none does. */
export function pickSmallestAtLeast<T extends CatalogItem>(
  items: readonly T[],
  required: number,
): T | null {
  return [...items].sort((a, b) => a.rating - b.rating).find((i) => i.rating >= required) ?? null;
}

/** Fewest batteries of one model whose combined capacity meets the requirement. */
export function pickBatteries<T extends CatalogItem>(
  items: readonly T[],
  requiredWh: number,
  maxUnits = 8,
): { item: T; units: number } | null {
  let best: { item: T; units: number; total: number } | null = null;
  for (const item of items) {
    if (!(item.rating > 0)) continue;
    const units = Math.max(1, Math.ceil(requiredWh / item.rating));
    if (units > maxUnits) continue;
    const total = units * item.rating;
    if (!best || units < best.units || (units === best.units && total < best.total)) {
      best = { item, units, total };
    }
  }
  return best && { item: best.item, units: best.units };
}
