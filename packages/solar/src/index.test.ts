import { describe, expect, it } from 'vitest';
import { pickBatteries, pickSmallestAtLeast, sizeSystem } from './index.js';

describe('sizeSystem', () => {
  it('reproduces the worked example in docs/08 (19 A day, 2 A night for 9 h)', () => {
    const r = sizeSystem({
      amps: { dayAmps: 19, dayHours: 6, nightAmps: 2, nightHours: 9 },
      panelWatts: 580,
    });
    expect(r.dayPeakW).toBe(4180);
    expect(r.nightEnergyWh).toBe(3960);
    expect(r.panelCount).toBe(12);
    expect(r.arrayKwp).toBeCloseTo(6.96);
    const inverter = pickSmallestAtLeast(
      [
        { sku: 'inv-4', rating: 4000 },
        { sku: 'inv-6', rating: 6000 },
        { sku: 'inv-11', rating: 11000 },
      ],
      r.inverterW,
    );
    expect(inverter?.sku).toBe('inv-6');
    const batt = pickBatteries(
      [
        { sku: 'b-5', rating: 5120 },
        { sku: 'b-2', rating: 2560 },
      ],
      r.batteryWh,
    );
    expect(batt).toEqual({ item: { sku: 'b-5', rating: 5120 }, units: 1 });
  });

  it('sizes from appliances', () => {
    const r = sizeSystem({
      appliances: [
        { watts: 150, quantity: 1, dayHours: 12, nightHours: 12, surgeFactor: 3 },
        { watts: 10, quantity: 6, dayHours: 0, nightHours: 6 },
      ],
      panelWatts: 650,
    });
    expect(r.dayPeakW).toBe(150);
    expect(r.surgePeakW).toBe(450);
    expect(r.nightEnergyWh).toBe(150 * 12 + 60 * 6);
    expect(r.panelCount).toBeGreaterThan(0);
  });

  it('needs more battery for gel than lithium', () => {
    const base = {
      amps: { dayAmps: 0, dayHours: 0, nightAmps: 2, nightHours: 9 },
      panelWatts: 700,
    };
    expect(sizeSystem({ ...base, chemistry: 'gel' }).batteryWh).toBeGreaterThan(
      sizeSystem({ ...base, chemistry: 'lithium' }).batteryWh,
    );
  });

  it('rejects bad input', () => {
    expect(() => sizeSystem({ panelWatts: 500 })).toThrow();
    expect(() =>
      sizeSystem({
        amps: { dayAmps: -1, dayHours: 1, nightAmps: 0, nightHours: 0 },
        panelWatts: 500,
      }),
    ).toThrow();
  });
});
