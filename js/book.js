// INFO: created by claude, 2026-12-07 (v1). v2 ~13:30: teasers, Map link, theme button.
// INFO: edit claude 2026-12-07 ~16:55 (v3): language-aware. Words come from strings.js, the book from
//       toc-en.js / toc-hi.js, and the top bar gets an EN | हिंदी switch (remembers the choice).
// Builds navigation from the book. Every page works without this script (it has a plain
// "Back to contents" link); this only adds orientation.
import { LANG, T, loadBook } from "./strings.js";

const BOOK = await loadBook();
const pages = BOOK.chapters.flatMap(c => c.pages.map(p => ({ ...p, chapter: c })));
const readyPages = pages.filter(p => !p.draft);
const toolById = Object.fromEntries(BOOK.tools.map(t => [t.id, t]));
const pageById = Object.fromEntries(pages.map(p => [p.id, p]));
const here = document.body.dataset.page;      // e.g. "2-2" or "tool:pef-diary"
const $ = sel => document.querySelector(sel);
const num = id => id.replace("-", ".");

function link(href, text, cls = "") {
  const a = document.createElement("a");
  a.href = href; a.textContent = text; if (cls) a.className = cls;
  return a;
}
const span = (cls, text) => Object.assign(document.createElement("span"), { className: cls, textContent: text });

// ---- "Where next?" choices with a kind label and teaser; drafts shown as "coming soon" ----
function nextButtons(items) {               // items: [{href, label, teaser, kind, draft}]
  const nav = $("#next");
  if (!nav) return;
  nav.innerHTML = `<h2>${T.whereNext}</h2>`;
  for (const it of items) {
    const el = document.createElement(it.draft ? "div" : "a");
    el.className = "choice" + (it.draft ? " soon" : "");
    if (!it.draft) el.href = it.href;
    el.innerHTML = `${it.kind ? `<span class="kind">${it.kind}</span>` : ""}<span class="t">${it.label}</span>` +
      (it.teaser ? `<span class="teaser">${it.teaser}</span>` : "");
    nav.append(el);
  }
}
const pageChoice = (p, kind) => ({ href: p.file, kind, label: `${num(p.id)} ${p.title}${p.draft ? " " + T.comingSoon : ""}`, teaser: p.teaser, draft: p.draft });
const toolChoice = t => ({ href: t.file, kind: T.tool, label: `${t.title} ${T.inToolbox}`, teaser: t.teaser });

if (here && pageById[here]) {
  // ---- a chapter page ----
  const p = pageById[here], ch = p.chapter;
  const k = ch.pages.findIndex(x => x.id === here) + 1;
  $("#crumbs").innerHTML = "";
  $("#crumbs").append(link("index.html", T.contents), " › ", `${ch.n} ${ch.title}`, " › ", num(here), span("pos", T.pageXofY(k, ch.pages.length)));
  const i = readyPages.findIndex(x => x.id === here);
  const nxt = readyPages[i + 1];
  const items = [];
  if (nxt) items.push(pageChoice(nxt, T.continue));
  for (const r of p.related || []) if (!nxt || r !== nxt.id) items.push(pageChoice(pageById[r], T.related));
  for (const t of p.tools || []) if (!toolById[t].draft) items.push(toolChoice(toolById[t]));
  items.push({ href: "index.html", label: T.backContents });
  nextButtons(items);
}

if (here && here.startsWith("tool:")) {
  // ---- a tool page ----
  const t = toolById[here.slice(5)];
  $("#crumbs").innerHTML = "";
  $("#crumbs").append(link("index.html", T.contents), " › ", link("toolbox.html", T.toolbox), " › ", t.title);
  const why = pageById[t.why];
  nextButtons([
    ...(why ? [{ href: why.file, label: `${T.whyMatters}: ${why.title} →` }] : []),
    { href: "toolbox.html", label: T.backToolbox },
    { href: "index.html", label: T.backContents },
  ]);
}

// ---- contents list (index.html) ----
const toc = $("#toc");
if (toc) {
  toc.innerHTML = "";
  for (const ch of BOOK.chapters) {
    const ready = ch.pages.filter(p => !p.draft).length;
    const d = document.createElement("details");
    d.innerHTML = `<summary><span class="chn">${ch.n}</span> ${ch.title}<span class="pos">${T.pages(ch.pages.length)}${ready < ch.pages.length ? ` · ${T.ready(ready)}` : ""}</span></summary>`;
    const ol = document.createElement("ol");
    for (const p of ch.pages) {
      const li = document.createElement("li");
      li.append(p.draft ? span("draft", `${num(p.id)} ${p.title} ${T.comingSoon}`) : link(p.file, `${num(p.id)} ${p.title}`));
      if (!p.draft) li.append(span("pos", T.min(p.min)));
      ol.append(li);
    }
    d.append(ol);
    toc.append(d);
  }
}

// ---- toolbox list (toolbox.html) ----
const shelf = $("#shelf");
if (shelf) {
  shelf.innerHTML = "";
  for (const g of [...new Set(BOOK.tools.map(t => t.group))]) {
    const h = document.createElement("h2"); h.textContent = g; shelf.append(h);
    const ul = document.createElement("ul");
    for (const t of BOOK.tools.filter(x => x.group === g)) {
      const li = document.createElement("li");
      li.append(t.draft ? span("draft", `${t.title} ${T.comingSoon}`) : link(t.file, t.title));
      ul.append(li);
    }
    shelf.append(ul);
  }
}

// ---- top bar: Map · EN | हिंदी · theme button ----
const bar = $(".topbar .lang");
if (bar) {
  bar.innerHTML = "";
  const file = location.pathname.split("/").pop() || "index.html";
  const langLink = (code, label) => {
    if (code === LANG) return Object.assign(document.createElement("strong"), { textContent: label });
    const a = link(`../${code}/${file}${location.search}`, label);
    a.lang = code;
    a.addEventListener("click", () => { try { localStorage.setItem("lang", code); } catch (e) { /* ignore */ } });
    return a;
  };
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "themebtn";
  const label = () => (btn.textContent = document.documentElement.dataset.theme === "dark" ? T.light : T.dark);
  btn.addEventListener("click", () => { window.setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); label(); });
  label();
  bar.append(link("map.html" + (here ? `?from=${encodeURIComponent(here)}` : ""), T.map), " · ",
             langLink("en", "EN"), " | ", langLink("hi", "हिंदी"), " ", btn);
}

// INFO: start edit, claude, 2026-12-07 ~19:20 — "हिंदी में पढ़ें?" banner on English pages, for readers whose
// device is in India (time zone) or prefers Hindi, and who haven't picked a language yet.
if (LANG === "en") {
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) { /* ignore */ }
  let tz = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { /* ignore */ }
  const langs = (navigator.languages || [navigator.language || ""]).join(",").toLowerCase();
  const inIndia = tz === "Asia/Kolkata" || tz === "Asia/Calcutta" || /(^|,)hi\b/.test(langs);
  if (!saved && inIndia) {
    const file = location.pathname.split("/").pop() || "index.html";
    const b = document.createElement("div");
    b.className = "hibanner"; b.lang = "hi";
    b.innerHTML = `<div class="bar-inner"><a href="../hi/${file}${location.search}">यह पृष्ठ हिंदी में पढ़ें →</a><button type="button" lang="en">Keep English ✕</button></div>`;
    b.querySelector("a").addEventListener("click", () => { try { localStorage.setItem("lang", "hi"); } catch (e) { /* ignore */ } });
    b.querySelector("button").addEventListener("click", () => { try { localStorage.setItem("lang", "en"); } catch (e) { /* ignore */ } b.remove(); });
    document.body.prepend(b);
  }
}
// INFO: end edit, claude, 2026-12-07 ~19:20

// ---- printing: open every collapsed box so nothing is lost on paper ----
window.addEventListener("beforeprint", () => document.querySelectorAll("details").forEach(d => (d.open = true)));
