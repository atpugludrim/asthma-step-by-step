// INFO: created by claude, 2026-12-07.
// Pure arithmetic for the asthma tools. No DOM, no storage, no network.
// Thresholds are GINA 2026 (adults/adolescents), cited by line in refs/GINA-Summary-Guide-2026.plain.txt.

const PEF_MAX = 1000; // L/min; above any adult peak-flow meter's scale

// Accepts a number or form text. Returns {ok, value} or {ok:false, reason}.
export function checkPef(x) {
  if (x === "" || x === null || x === undefined) return { ok: false, reason: "empty" };
  const v = Number(x);
  if (!Number.isFinite(v)) return { ok: false, reason: "not a number" };
  if (v <= 0) return { ok: false, reason: "must be above 0" };
  if (v > PEF_MAX) return { ok: false, reason: `above ${PEF_MAX} L/min` };
  return { ok: true, value: v };
}

// GINA L811: (difference between AM and PM) / ((AM + PM) / 2). Absolute difference.
export function dailyVariability(am, pm) {
  return Math.abs(am - pm) / ((am + pm) / 2);
}

// GINA L812: mean of the daily values. Adults: mean > 10% (L744).
// Empty days are skipped; days with a bad value are reported in invalidDays.
export function meanVariability(days) {
  const perDay = [];
  const invalidDays = [];
  days.forEach((d, i) => {
    if (d.am === "" || d.pm === "" || d.am == null || d.pm == null) return; // incomplete
    const a = checkPef(d.am), p = checkPef(d.pm);
    if (!a.ok || !p.ok) { invalidDays.push(i); return; }
    perDay.push({ index: i, value: dailyVariability(a.value, p.value) });
  });
  if (perDay.length === 0) return { daysUsed: 0, mean: null, aboveAdultThreshold: null, perDay, invalidDays };
  const mean = perDay.reduce((s, d) => s + d.value, 0) / perDay.length;
  // round to 12 decimals before comparing, so 0.1 computed as 0.1000000000001 is not "above"
  const above = Math.round(mean * 1e12) / 1e12 > 0.10;
  return { daysUsed: perDay.length, mean, aboveAdultThreshold: above, perDay, invalidDays };
}

// GINA L729: adults, PEF increase >= 20% after bronchodilator.
export function bronchodilatorResponse(pre, post) {
  const a = checkPef(pre), b = checkPef(post);
  if (!a.ok || !b.ok) return { ok: false, reason: !a.ok ? `before: ${a.reason}` : `after: ${b.reason}` };
  const change = b.value - a.value;
  const fraction = change / a.value;
  const meets = Math.round(fraction * 1e12) / 1e12 >= 0.20;
  return { ok: true, change, fraction, meetsAdultThreshold: meets };
}

// GINA L3850 (PEF < 60% of personal best) and L4051 (< 50%): action-plan cut-offs.
export function personalBestZones(best) {
  const b = checkPef(best);
  if (!b.ok) return { ok: false, reason: b.reason };
  return { ok: true, p60: Math.round(b.value * 0.6), p50: Math.round(b.value * 0.5) };
}

// GINA L1151: >= 3 x 200-dose SABA canisters per year = over-use.
export function relieverCanisters(n) {
  const v = Number(n);
  if (!Number.isInteger(v) || v < 0) return { ok: false, reason: "whole number, 0 or more" };
  return { ok: true, overuse: v >= 3 };
}

// INFO: start edit, claude, 2026-12-07 ~18:00
// GINA 2026 Table 6 (adults/adolescents): total daily METERED dose, µg. [lowMin, lowMax, mediumMax]; above mediumMax = high.
// These are bands, not dose equivalence between molecules.
const ICS_BANDS = {
  "budesonide": [200, 400, 800],
  "beclometasone": [200, 500, 1000],
  "beclometasone-extrafine": [100, 200, 400],
  "ciclesonide": [80, 160, 320],
  "fluticasone-propionate": [100, 250, 500],
};
export function icsBand(drug, dailyUg) {
  const v = Number(dailyUg);
  if (!Number.isFinite(v) || v <= 0) return { ok: false, reason: "dose must be above 0" };
  if (drug === "fluticasone-furoate") {            // GINA lists only 100 µg (low) and 200 µg (high)
    if (v === 100) return { ok: true, band: "low" };
    if (v === 200) return { ok: true, band: "high" };
    return { ok: false, reason: "fluticasone furoate: GINA lists 100 or 200 µg only" };
  }
  const b = ICS_BANDS[drug];
  if (!b) return { ok: false, reason: "unknown steroid" };
  const band = v < b[0] ? "below" : v <= b[1] ? "low" : v <= b[2] ? "medium" : "high";
  return { ok: true, band };
}
// INFO: end edit, claude, 2026-12-07 ~18:00
