// INFO: created by claude, 2026-12-07. DOM wiring only; all arithmetic is in calc.js.
// INFO: edit claude 2026-12-07 ~17:00 (v2): words from strings.js (EN/HI).
import { bronchodilatorResponse } from "./calc.js";
import { T } from "./strings.js";

const pre = document.querySelector("#pre"), post = document.querySelector("#post");
const out = document.querySelector("#result");

function update() {
  if (pre.value.trim() === "" || post.value.trim() === "") { out.innerHTML = `<p>${T.typeBoth}</p>`; return; }
  const r = bronchodilatorResponse(pre.value.trim(), post.value.trim());
  if (!r.ok) {
    const [which, why] = r.reason.split(": ");             // e.g. "before: empty"
    out.innerHTML = `<p class="err">${T.checkThe(`${T[which] || which}: ${T.reasons[why] || why}`)}</p>`;
    return;
  }
  const p = (r.fraction * 100).toFixed(1) + "%";
  out.innerHTML = `
    <p>${T.change}: <span class="big">${r.change > 0 ? "+" : ""}${r.change} L/min (${p})</span></p>
    <p>${r.meetsAdultThreshold ? T.meets : T.below}</p>
    <p class="formula">(${Number(post.value)} − ${Number(pre.value)}) ÷ ${Number(pre.value)} × 100 = ${p}</p>`;
}
pre.addEventListener("input", update);
post.addEventListener("input", update);
