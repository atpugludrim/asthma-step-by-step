// INFO: created by claude, 2026-12-07 ~18:05.
// Logic for the small tools. All wording lives in the HTML (so translation = translating HTML);
// this script only shows/hides prepared blocks and fills in numbers.
import { icsBand } from "./calc.js";

const page = document.body.dataset.page;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const show = (el, on) => el && (el.hidden = !on);

// ---------- What's in my inhaler? ----------
// each checkbox has data-kind: ics | saba | laba-fast | laba-slow | lama | ltra
if (page === "tool:med-check") {
  const update = () => {
    const on = $$("input[data-kind]:checked");
    const kinds = new Set(on.map(i => i.dataset.kind));
    $$("tr[data-row]").forEach(r => show(r, on.some(i => i.value === r.dataset.row)));
    show($("#mc-table"), on.length > 0);
    const has = k => kinds.has(k);
    show($("#mc-none"), on.length === 0);
    show($("#mc-preventer"), has("ics"));
    show($("#mc-fast"), has("saba") || has("laba-fast"));
    show($("#mc-air"), has("ics") && (has("laba-fast") || has("saba")));
    show($("#mc-nofast"), on.length > 0 && !has("saba") && !has("laba-fast"));
    show($("#mc-bd"), has("saba"));
    show($("#mc-labawarn"), (has("laba-fast") || has("laba-slow")) && !has("ics"));
  };
  document.addEventListener("change", update);
  update();
}

// ---------- When to see a doctor ----------
// checkboxes carry data-tier: 3 = emergency, 2 = soon, 1 = routine
if (page === "tool:see-doctor") {
  const update = () => {
    const top = Math.max(0, ...$$("input[data-tier]:checked").map(i => Number(i.dataset.tier)));
    for (const t of [0, 1, 2, 3]) show($(`#sd-${t}`), t === top);
  };
  document.addEventListener("change", update);
  update();
}

// ---------- Where am I? What next? ----------
// radios named q1..q6; each <li data-if="q2!=none q4=no"> shows when ALL conditions hold
if (page === "tool:my-plan") {
  const val = q => ($(`input[name="${q}"]:checked`) || {}).value;
  const holds = cond => cond.split(/\s+/).filter(Boolean).every(c => {
    const [, q, op, v] = c.match(/^(q\d)(!=|=)(.+)$/);
    const vs = v.split("|");                               // q2=a|b means a OR b
    return op === "=" ? vs.includes(val(q)) : !vs.includes(val(q));
  });
  const update = () => {
    // INFO: edit claude 2026-12-07 ~18:25: an emergency answer shows the plan at once (no need to answer the rest)
    const answered = val("q1") === "yes" || [1, 2, 3, 4, 5, 6].every(n => val("q" + n));
    show($("#plan"), answered);
    show($("#plan-wait"), !answered);
    if (!answered) return;
    $$("#plan [data-if]").forEach(li => show(li, holds(li.dataset.if)));
  };
  document.addEventListener("change", update);
  update();
}

// ---------- Which step am I on? ----------
if (page === "tool:which-step") {
  const val = n => ($(`input[name="${n}"]:checked`) || {}).value;
  const fill = (sel, text) => $$(sel).forEach(e => (e.textContent = text));
  const update = () => {
    const track = val("track");
    for (const t of ["a", "b", "c", "d"]) show($(`#ws-in-${t}`), track === t);
    $$(".ws-out").forEach(e => show(e, false));
    if (track === "a") {
      const puffs = Number(val("apuffs")), per = Number($("#astrength").value);
      if (Number.isNaN(puffs)) return;
      const daily = puffs * per;
      fill(".ws-daily", daily);
      show($(puffs === 0 ? "#ws-a12" : puffs <= 2 ? "#ws-a3" : "#ws-a4"), true);
    }
    if (track === "b") {
      const drug = $("#bdrug").value, ug = $("#bug").value, laba = val("blaba");
      if (!ug || !laba) return;
      const r = icsBand(drug, ug);
      if (!r.ok) { show($("#ws-bbad"), true); return; }
      $$(".band").forEach(e => show(e, e.dataset.band === r.band));
      show($("#ws-bband"), true);
      const id = r.band === "high" ? "#ws-b5" : laba === "yes" ? (r.band === "medium" ? "#ws-b4" : "#ws-b3") : (r.band === "medium" ? "#ws-bmid" : "#ws-b2");
      show($(id), true);
    }
    if (track === "c") show($("#ws-c"), true);
    if (track === "d") show($("#ws-d"), true);
  };
  document.addEventListener("change", update);
  document.addEventListener("input", update);
  update();
}
