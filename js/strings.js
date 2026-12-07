// INFO: created by claude, 2026-12-07 ~16:50.
// Interface wording for each language. Page content lives in the HTML files (site/en, site/hi);
// these are only the words that scripts generate. Hindi needs review by a native speaker.

export const LANG = document.documentElement.lang === "hi" ? "hi" : "en";

const S = {
  en: {
    contents: "Contents", toolbox: "Toolbox", map: "Map", whereNext: "Where next?",
    continue: "Continue", related: "Related", tool: "Tool", inToolbox: "(in the Toolbox)",
    comingSoon: "(coming soon)", backContents: "Back to contents", backToolbox: "Back to the Toolbox",
    whyMatters: "Why this matters", pageXofY: (k, n) => `page ${k} of ${n}`, min: m => `${m} min`,
    pages: n => `${n} pages`, ready: n => `${n} ready`, light: "☀ Light", dark: "☾ Dark",
    // tools
    typeBoth: "Type both numbers to see the change.",
    typeDiary: "Type morning <em>and</em> evening numbers for at least one day to see your result.",
    check: "check", checkThe: r => `Check the ${r}.`,
    avgVar: (p, n, of) => `Average daily variability: <span class="big">${p}</span> from ${n} complete day${n > 1 ? "s" : ""}${n < of ? ` (GINA suggests 1–2 weeks; you have ${n})` : ""}.`,
    above: "<strong>Above</strong> GINA's adult threshold of 10%. This supports variable airflow; bring this sheet to your doctor.",
    notAbove: "<strong>Not above</strong> GINA's adult threshold of 10%. This does not rule asthma out (see page 1.2); bring this sheet to your doctor.",
    invalidRows: 'Rows marked "check" have a number that isn\'t a valid reading (must be 1–1000 L/min) and were left out.',
    showArith: "Show the arithmetic", day: "Day", mean: "mean", variability: "variability", average: "Average",
    change: "Change", meets: "<strong>Meets</strong> GINA's adult peak-flow threshold (20% or more). This supports variable airflow; bring this sheet to your doctor, who may confirm it with spirometry.",
    below: "<strong>Below</strong> GINA's adult peak-flow threshold of 20%. This does not rule asthma out; bring this sheet to your doctor.",
    reasons: { "empty": "empty box", "not a number": "number", "must be above 0": "number (must be above 0)", "above 1000 L/min": "number (above 1000 L/min)" },
    before: "before", after: "after",
    // map
    mapList: "→", soon: "(soon)",
    focusHint: "Tap a page to see what it links to.", comesFrom: "Linked from", leadsTo: "Leads to", openPage: "Open this page →",
  },
  hi: {
    contents: "विषय-सूची", toolbox: "टूलबॉक्स", map: "नक़्शा", whereNext: "आगे कहाँ?",
    continue: "आगे पढ़ें", related: "संबंधित", tool: "टूल", inToolbox: "(टूलबॉक्स में)",
    comingSoon: "(जल्द आ रहा है)", backContents: "विषय-सूची पर वापस", backToolbox: "टूलबॉक्स पर वापस",
    whyMatters: "यह क्यों ज़रूरी है", pageXofY: (k, n) => `पृष्ठ ${k} / ${n}`, min: m => `${m} मिनट`,
    pages: n => `${n} पृष्ठ`, ready: n => `${n} तैयार`, light: "☀ लाइट", dark: "☾ डार्क",
    typeBoth: "बदलाव देखने के लिए दोनों संख्याएँ लिखें।",
    typeDiary: "नतीजा देखने के लिए कम से कम एक दिन की सुबह <em>और</em> शाम की संख्या लिखें।",
    check: "जाँचें", checkThe: r => `${r} जाँचें।`,
    avgVar: (p, n, of) => `औसत दैनिक उतार-चढ़ाव (variability): <span class="big">${p}</span>, ${n} पूरे दिनों से${n < of ? ` (GINA 1–2 हफ़्ते सुझाता है; आपके पास ${n} दिन हैं)` : ""}।`,
    above: "वयस्कों के लिए GINA की 10% की सीमा से <strong>ऊपर</strong>। यह बदलते वायुप्रवाह (variable airflow) का समर्थन करता है; यह शीट अपने डॉक्टर के पास ले जाएँ।",
    notAbove: "वयस्कों के लिए GINA की 10% की सीमा से <strong>ऊपर नहीं</strong>। इससे अस्थमा ख़ारिज नहीं होता (पृष्ठ 1.2 देखें); यह शीट अपने डॉक्टर के पास ले जाएँ।",
    invalidRows: '"जाँचें" वाली पंक्तियों में ऐसी संख्या है जो सही रीडिंग नहीं हो सकती (1–1000 L/min होनी चाहिए), इसलिए उन्हें छोड़ दिया गया।',
    showArith: "हिसाब दिखाएँ", day: "दिन", mean: "औसत (mean)", variability: "उतार-चढ़ाव", average: "औसत",
    change: "बदलाव", meets: "वयस्कों के लिए GINA की पीक-फ़्लो सीमा (20% या अधिक) <strong>पूरी होती है</strong>। यह बदलते वायुप्रवाह का समर्थन करता है; यह शीट अपने डॉक्टर के पास ले जाएँ, जो स्पाइरोमेट्री से इसकी पुष्टि कर सकते हैं।",
    below: "वयस्कों के लिए GINA की 20% की पीक-फ़्लो सीमा से <strong>कम</strong>। इससे अस्थमा ख़ारिज नहीं होता; यह शीट अपने डॉक्टर के पास ले जाएँ।",
    reasons: { "empty": "ख़ाली बॉक्स", "not a number": "संख्या", "must be above 0": "संख्या (0 से अधिक होनी चाहिए)", "above 1000 L/min": "संख्या (1000 L/min से अधिक)" },
    before: "पहले", after: "बाद",
    mapList: "→", soon: "(जल्द)",
    focusHint: "कोई पृष्ठ छुएँ और देखें कि वह किनसे जुड़ा है।", comesFrom: "यहाँ से जुड़ा", leadsTo: "यहाँ ले जाता है", openPage: "यह पृष्ठ खोलें →",
  },
};
export const T = S[LANG];

// load the book (table of contents) for this page's language
export async function loadBook() {
  return (await import(LANG === "hi" ? "./toc-hi.js" : "./toc-en.js")).BOOK;
}
