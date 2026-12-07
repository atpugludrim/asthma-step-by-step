// INFO: created by claude, 2026-12-07 ~14:00 (v1). v2 ~14:25: lines routed around boxes (map-route.js).
// INFO: edit claude 2026-12-07 ~17:05 (v3): language-aware; on narrow screens (phones) a "focus view" replaces
//       the full grid: one page in the middle, pages linking to it on the left, pages it leads to on the right.
import { T, loadBook } from "./strings.js";
import { GRID, boxOf, route } from "./map-route.js";

const BOOK = await loadBook();
const { W, H, COL, ROW, X0, Y0 } = GRID;
const NS = "http://www.w3.org/2000/svg";
const here = new URLSearchParams(location.search).get("from");   // e.g. "2-1" or "tool:pef-diary"
const mk = (tag, attrs, parent) => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (parent) parent.append(el);
  return el;
};
function wrap(s, n = 22, maxLines = 3) { // INFO: edit claude 2026-12-07 ~17:25: maxLines (phone view uses 4)
  const out = [""];
  for (const w of s.split(" ")) {
    if ((out.at(-1) + " " + w).trim().length > n) out.push(w); else out[out.length - 1] = (out.at(-1) + " " + w).trim();
  }
  return out.slice(0, maxLines);
}

// ---- nodes and edges (shared by both views) ----
const nodes = {};
const columns = [...BOOK.chapters.map(c => ({ head: `${c.n} ${c.title}`, items: c.pages.map(p => ({ ...p, key: p.id, kind: "page" })) })),
                 { head: T.toolbox, items: BOOK.tools.map(t => ({ ...t, key: "tool:" + t.id, kind: "tool" })) }];
columns.forEach((col, ci) => col.items.forEach((it, ri) => { nodes[it.key] = { ...it, c: ci, r: ri, ...boxOf({ c: ci, r: ri }) }; }));
const edges = [];
for (const n of Object.values(nodes)) {
  for (const r of n.related || []) edges.push({ a: n.key, b: r, tool: false });
  for (const t of n.tools || []) edges.push({ a: n.key, b: "tool:" + t, tool: true });
}
const label = n => (n.kind === "page" ? n.id.replace("-", ".") + " " : "") + n.title;

function drawBox(parent, n, x, y, w, h, extraClass, wrapAt, maxLines = 3) {
  const g = mk("g", { class: `node ${n.kind}${n.draft ? " draft" : ""}${extraClass}`, tabindex: 0 }, parent);
  mk("title", {}, g).textContent = label(n) + (n.teaser ? " — " + n.teaser : "") + (n.draft ? " " + T.comingSoon : "");
  mk("rect", { x, y, width: w, height: h, rx: 6 }, g);
  wrap(label(n), wrapAt, maxLines).forEach((line, i, arr) => {
    mk("text", { x: x + 7, y: y + h / 2 + (i - (arr.length - 1) / 2) * 13 + 4 }, g).textContent = line;
  });
  return g;
}

// ================= full grid (wide screens) =================
const svg = document.querySelector("#map");
const width = X0 * 2 + columns.length * COL - (COL - W);
svg.setAttribute("viewBox", `0 0 ${width} ${Y0 + Math.max(...columns.map(c => c.items.length)) * ROW}`);
svg.setAttribute("width", width);
const edgeLayer = mk("g", {}, svg);
edges.forEach((e, i) => {
  const A = nodes[e.a], B = nodes[e.b];
  if (!A || !B) return;
  const pts = route(A, B, i);                       // a different lane per edge keeps lines apart
  e.el = mk("path", { d: "M" + pts.map(p => p.join(",")).join(" L"), class: "edge" + (e.tool ? " tool" : "") }, edgeLayer);
  mk("circle", { cx: pts.at(-1)[0], cy: pts.at(-1)[1], r: 2.5, class: "edgeend" }, edgeLayer);
});
columns.forEach((col, ci) => {
  mk("text", { x: X0 + ci * COL, y: 22, class: "colhead" }, svg).textContent = col.head.length > 26 ? col.head.slice(0, 25) + "…" : col.head;
});
const highlight = (key, on) => edges.forEach(e => e.el && (e.a === key || e.b === key) && e.el.classList.toggle("hi", on));
for (const n of Object.values(nodes)) {
  const g = drawBox(svg, n, n.x, n.y, W, H, n.key === here ? " here" : "", 22);
  for (const [ev, on] of [["mouseenter", true], ["mouseleave", false], ["focus", true], ["blur", false]]) g.addEventListener(ev, () => highlight(n.key, on));
  if (!n.draft) {
    g.style.cursor = "pointer";
    g.addEventListener("click", () => (location.href = n.file));
    g.addEventListener("keydown", ev => ev.key === "Enter" && (location.href = n.file));
  }
}
if (here && nodes[here]) highlight(here, true);

// ================= focus view (phones) =================
const focusSvg = document.querySelector("#focus");
const focusInfo = document.querySelector("#focusinfo");
const picker = document.querySelector("#focuspick");
function renderFocus(key) {
  const c = nodes[key];
  const ins = edges.filter(e => e.b === key).map(e => nodes[e.a]).filter(Boolean);
  const outs = edges.filter(e => e.a === key).map(e => nodes[e.b]).filter(Boolean);
  const FW = 104, FH = 60, GAP = 10, rows = Math.max(ins.length, outs.length, 1);
  const Hh = 30 + rows * (FH + GAP);
  focusSvg.innerHTML = "";
  focusSvg.setAttribute("viewBox", `0 0 360 ${Hh}`);
  mk("text", { x: 4, y: 14, class: "colhead" }, focusSvg).textContent = T.comesFrom;
  mk("text", { x: 356, y: 14, class: "colhead", "text-anchor": "end" }, focusSvg).textContent = T.leadsTo;
  const cy = 30 + (rows * (FH + GAP) - GAP) / 2 - FH / 2;
  const boxAt = i => 30 + i * (FH + GAP);
  ins.forEach((n, i) => mk("path", { d: `M${FW},${boxAt(i) + FH / 2} C${FW + 40},${boxAt(i) + FH / 2} ${128 - 40},${cy + FH / 2} 128,${cy + FH / 2}`, class: "edge hi" }, focusSvg));
  outs.forEach((n, i) => mk("path", { d: `M232,${cy + FH / 2} C${232 + 40},${cy + FH / 2} ${256 - 40},${boxAt(i) + FH / 2} 256,${boxAt(i) + FH / 2}`, class: "edge hi" + (n.kind === "tool" ? " tool" : "") }, focusSvg));
  const side = (n, x, i) => {
    const g = drawBox(focusSvg, n, x, boxAt(i), FW, FH, "", 15, 4);
    g.style.cursor = "pointer";
    g.addEventListener("click", () => { picker.value = n.key; renderFocus(n.key); });
  };
  ins.forEach((n, i) => side(n, 0, i));
  outs.forEach((n, i) => side(n, 256, i));
  drawBox(focusSvg, c, 128, cy, FW, FH, " here", 15, 4);
  focusInfo.innerHTML = c.draft ? `<span class="draft">${label(c)} ${T.comingSoon}</span>`
    : `<a class="choice" href="${c.file}"><span class="t">${T.openPage}</span><span class="teaser">${c.teaser || ""}</span></a>`;
}
if (focusSvg && picker) {
  for (const n of Object.values(nodes)) {
    const o = document.createElement("option");
    o.value = n.key; o.textContent = label(n) + (n.draft ? " " + T.soon : "");
    picker.append(o);
  }
  const start = here && nodes[here] ? here : "1-1";
  picker.value = start;
  picker.addEventListener("change", () => renderFocus(picker.value));
  renderFocus(start);
}

// ---- the same information as a plain list ----
const list = document.querySelector("#maplist");
for (const n of Object.values(nodes)) {
  const outs = edges.filter(e => e.a === n.key).map(e => nodes[e.b]).filter(Boolean);
  if (!outs.length) continue;
  const li = document.createElement("li");
  li.textContent = `${n.title} ${T.mapList} ${outs.map(o => o.title + (o.draft ? " " + T.soon : "")).join("; ")}`;
  list.append(li);
}
