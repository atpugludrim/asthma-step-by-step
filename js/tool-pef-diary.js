// INFO: created by claude, 2026-12-07. DOM wiring only; all arithmetic is in calc.js.
// INFO: edit claude 2026-12-07 ~17:00 (v2): words from strings.js (EN/HI); arithmetic shown with the mean as a named step.
import { meanVariability } from "./calc.js";
import { T } from "./strings.js";

const DAYS = 14;
const tbody = document.querySelector("#diary tbody");
const out = document.querySelector("#result");
const pct = x => (x * 100).toFixed(1) + "%";

// build 14 empty rows
for (let i = 0; i < DAYS; i++) {
  const tr = document.createElement("tr");
  tr.innerHTML = `<td>${i + 1}</td><td><input aria-label="${T.day} ${i + 1}"></td>
    <td><input inputmode="numeric" class="am" aria-label="${T.day} ${i + 1} AM"></td>
    <td><input inputmode="numeric" class="pm" aria-label="${T.day} ${i + 1} PM"></td>
    <td><input type="checkbox" aria-label="${T.day} ${i + 1} ✓"></td>
    <td><input inputmode="numeric" aria-label="${T.day} ${i + 1} puffs"></td>
    <td><input aria-label="${T.day} ${i + 1} notes"></td>
    <td class="calc"></td>`;
  tbody.append(tr);
}

function update() {
  const rows = [...tbody.rows];
  const days = rows.map(r => ({ am: r.querySelector(".am").value.trim(), pm: r.querySelector(".pm").value.trim() }));
  const r = meanVariability(days);
  rows.forEach(row => (row.cells[7].textContent = ""));
  r.perDay.forEach(d => (rows[d.index].cells[7].textContent = pct(d.value)));
  r.invalidDays.forEach(i => (rows[i].cells[7].innerHTML = `<span class="err">${T.check}</span>`));

  if (r.daysUsed === 0) { out.innerHTML = `<p>${T.typeDiary}</p>`; return; }
  // worked arithmetic for the first complete day, so the user can check by hand
  const f = r.perDay[0], d = days[f.index];
  const am = Number(d.am), pm = Number(d.pm), m = (am + pm) / 2;
  out.innerHTML = `
    <p>${T.avgVar(pct(r.mean), r.daysUsed, DAYS)}</p>
    <p>${r.aboveAdultThreshold ? T.above : T.notAbove}</p>
    ${r.invalidDays.length ? `<p class="err">${T.invalidRows}</p>` : ""}
    <details><summary>${T.showArith}</summary>
      <p class="formula">${T.day} ${f.index + 1}: ${T.mean} = (${am} + ${pm}) ÷ 2 = ${m}<br>
         ${T.variability} = |${am} − ${pm}| ÷ ${m} = ${Math.abs(am - pm)} ÷ ${m} = ${pct(f.value)}</p>
      <p class="formula">${T.average} = (${r.perDay.map(x => pct(x.value)).join(" + ")}) ÷ ${r.daysUsed} = ${pct(r.mean)}</p>
    </details>`;
}
tbody.addEventListener("input", update);
