// INFO: created by claude, 2026-12-07 (v1).
// INFO: edit claude 2026-12-07 ~13:30 (v2): added `teaser` (one line shown in "Where next?" and on the map)
//       and `related` (links between pages; also the edges of the concept map, map.html). Page 1-4 now written.
// INFO: edit claude 2026-12-07 ~15:20 (v3): 16 pages moved from draft to written (2-5, 3-*, 4-*, 5-*, 6-2, 6-3).
// INFO: edit claude 2026-12-07 ~18:15 (v4): the 7 remaining tools written (no drafts left).
// The single source of truth for the book's order. A page with draft:true has no file yet.

export const BOOK = {
  title: "Asthma, step by step",
  chapters: [
    { n: 1, title: "What is asthma?", pages: [
      { id: "1-1", file: "1-1-airways.html", title: "What happens in your airways", min: 2,
        teaser: "Three ways the breathing tubes can narrow, and why a reliever alone isn't enough." /* INFO: edit claude 2026-12-07 ~14:35 */,
        related: ["1-2", "1-4", "3-2"] },
      { id: "1-2", file: "1-2-comes-and-goes.html", title: "Why it comes and goes", min: 2,
        teaser: "Why you can feel, and test, normal on a good day and still have asthma.",
        related: ["2-2", "1-3", "6-1"] },
      { id: "1-3", file: "1-3-triggers.html", title: "Triggers", min: 2,
        teaser: "Colds, allergens, smoke, exercise, some medicines, and attacks with no trigger at all.",
        related: ["1-2", "1-5", "5-4"] },
      { id: "1-4", file: "1-4-types.html", title: "Different types of asthma", min: 2,
        teaser: "\"Asthma\" is an umbrella term. The type you have can change which treatment works.",
        related: ["2-3", "1-1"] },
      // INFO: edit claude 2026-12-07 ~19:50: new page 1-5
      { id: "1-5", file: "1-5-smoke-air.html", title: "Smoke, firecrackers and polluted air", min: 3, related: ["1-6", "1-3", "7-4"],
        teaser: "Diwali, incense and bad-air days: the research, WHO's PM2.5 levels, and what to do at each." },
      // INFO: edit claude 2026-12-07 ~21:45: new page 1-6
      { id: "1-6", file: "1-6-air-numbers.html", title: "Air pollution: the numbers", min: 4, related: ["1-5", "1-3"],
        teaser: "Six pollutants with WHO limits, how fast attacks follow (same day to 2 days), and what \"relative risk\" means." }, /* INFO: edit claude 2026-12-07 ~20:45 */
    ]},
    { n: 2, title: "Is it asthma? Getting diagnosed", pages: [
      { id: "2-1", file: "2-1-symptoms.html", title: "Symptoms that suggest asthma", min: 3,
        teaser: "The four typical symptoms, and the pattern of good and bad days that points to asthma.",
        related: ["1-2", "1-4", "2-3"] },
      { id: "2-2", file: "2-2-changing-airflow.html", title: "The key sign: airflow that changes", min: 3, tools: ["pef-diary", "bd-response"],
        teaser: "Asthma is confirmed by change, not by one reading. Here are two simple ways to show it.",
        related: ["2-4", "1-2"] },
      { id: "2-3", file: "2-3-clinic-tests.html", title: "Tests at a clinic", min: 3,
        teaser: "Spirometry, FeNO, blood and challenge tests, and why a normal result on treatment isn't the end.",
        related: ["2-2", "1-4", "2-5"] },
      { id: "2-4", file: "2-4-home-measuring.html", title: "What you can measure at home", min: 3, tools: ["pef-diary", "bd-response"],
        teaser: "How to take a peak-flow reading properly, and which inhalers work for a before/after check.",
        related: ["2-2", "3-3", "2-5"] },
      { id: "2-5", title: "Preparing for your doctor's visit", file: "2-5-doctor-visit.html", min: 2, related: ["2-4", "3-3", "6-3"], tools: ["pef-diary", "bd-response"], teaser: "What to bring, and what to ask for." },
    ]},
    { n: 3, title: "Medicines", pages: [
      { id: "3-1", title: "Relievers and preventers", file: "3-1-relievers-preventers.html", min: 2, related: ["3-2", "3-3", "1-1"], teaser: "The two jobs asthma medicines do." },
      { id: "3-2", title: "Why reliever-only treatment is risky", file: "3-2-reliever-only.html", min: 3, related: ["3-1", "4-3", "4-1"], teaser: "Why guidelines moved away from the blue inhaler on its own." },
      { id: "3-3", title: "What is my medicine?", file: "3-3-bronchodilator.html", min: 2, related: ["3-1", "2-4"], tools: ["bd-response"], teaser: "Is it a preventer, a reliever or both, and which part of the airway problem does it treat?" } /* INFO: edit claude 2026-12-07 ~16:25: renamed */,
      { id: "3-4", title: "Using your inhaler properly", file: "3-4-inhaler-technique.html", min: 2, related: ["3-1", "2-5", "6-3"], teaser: "Poor technique is the commonest reason treatment seems not to work." },
    ]},
    { n: 4, title: "The treatment ladder", pages: [
      { id: "4-1", title: "The steps", file: "4-1-steps.html", min: 3, related: ["4-2", "4-3", "4-4"], teaser: "The five treatment steps, in plain words." },
      { id: "4-2", title: "Which step am I on?", file: "4-2-which-step.html", min: 3, related: ["4-1", "3-3", "4-3"], teaser: "Read your prescription as a step on the ladder." },
      { id: "4-3", title: "The \"as-needed\" preventer", file: "4-3-as-needed.html", min: 3, related: ["4-5", "3-2", "4-4"], teaser: "A preventer you take only when you have symptoms." },
      { id: "4-4", title: "Stepping down safely", file: "4-4-stepping-down.html", min: 3, related: ["4-1", "6-3", "1-2"], teaser: "One step at a time, every 2–3 months, never to zero." },
      { id: "4-5", title: "When to take a puff", file: "4-5-when-to-puff.html", min: 2, related: ["4-3", "6-1", "6-2"], teaser: "Symptoms are the signal, and when to do more than a puff." },
    ]},
    { n: 5, title: "What you can do yourself", pages: [
      { id: "5-1", title: "Exercise and cardio", file: "5-1-exercise.html", min: 3, related: ["5-2", "5-3", "4-5"], teaser: "Safe and clearly good for fitness, and how to prevent exercise-induced symptoms." }, /* INFO: edit claude 2026-12-07 ~15:20 */
      { id: "5-2", title: "Breathing-muscle training (IMT)", file: "5-2-imt.html", min: 2, related: ["5-3", "5-1"], teaser: "It strengthens breathing muscles; whether it helps asthma is uncertain." },
      { id: "5-3", title: "Breathing retraining", file: "5-3-breathing-retraining.html", min: 2, related: ["5-2", "5-1"], teaser: "Breathing exercise programmes: modest gains in quality of life for adults, as an add-on." }, /* INFO: edit claude 2026-12-07 ~15:20 */
      { id: "5-4", title: "Smoking, weight and vaccines", file: "5-4-smoking-weight-vaccines.html", min: 2, related: ["5-1", "1-3"], teaser: "The non-drug steps guidelines recommend." },
    ]},
    { n: 6, title: "When to get help", pages: [
      { id: "6-1", file: "6-1-emergency.html", title: "Emergency: act now", min: 1,
        teaser: "The signs that mean call for help now.",
        related: ["6-2", "4-5"] },
      { id: "6-2", title: "See a doctor soon", file: "6-2-see-doctor-soon.html", min: 2, related: ["6-1", "4-5", "6-3"], teaser: "Warning signs that aren't an emergency but shouldn't wait." },
      { id: "6-3", title: "Regular reviews", file: "6-3-reviews.html", min: 2, related: ["6-2", "4-4", "3-4"], teaser: "How often to be reviewed, and what a review should cover." },
    ]},
    // INFO: start edit, claude, 2026-12-07 ~18:55 — chapter 7: myths
    { n: 7, title: "Myths and false cures", pages: [
      { id: "7-1", title: "Traditional and religious remedies", file: "7-1-traditional.html", min: 3, related: ["7-2", "3-2"], teaser: "Fish therapy, \"cure\" powders with hidden steroids, food rules: what the evidence says, and the risks." },
      { id: "7-2", title: "Myths about inhalers and steroids", file: "7-2-inhaler-myths.html", min: 3, related: ["3-1", "3-2", "7-3"], teaser: "Addictive? Last resort? Body-builder steroids? Why these beliefs are wrong, and what they cost." },
      { id: "7-3", title: "Modern \"miracle cures\"", file: "7-3-pseudoscience.html", min: 3, related: ["5-3", "7-1"], teaser: "Homeopathy, salt caves, \"cure in 21 days\": the evidence, and the warning signs of a false cure." },
      // INFO: edit claude 2026-12-07 ~19:50: new page 7-4
      { id: "7-4", title: "Home remedies: camphor, turmeric, pranayama, dhoop", file: "7-4-home-remedies.html", min: 3, related: ["1-5", "5-3", "7-1"], teaser: "Harmless, unproven, or harmful? Four common home remedies checked." }, /* INFO: edit claude 2026-12-07 ~20:45 */
    ]},
    // INFO: end edit, claude, 2026-12-07 ~18:55
  ],
  tools: [
    { id: "pef-diary", file: "tool-pef-diary.html", title: "Peak-flow diary (2 weeks)", group: "Track at home", why: "2-4",
      teaser: "A printable 14-day sheet that works out your average variability." },
    { id: "bd-response", file: "tool-bd-response.html", title: "Peak flow before and after a reliever", group: "Track at home", why: "2-2",
      teaser: "A printable sheet that works out how much a reliever improved your peak flow." },
    { id: "med-check", file: "tool-med-check.html", title: "What's in my inhaler?", group: "Check and plan", why: "3-3", teaser: "Tick the ingredients on the label; see what each does." },
    { id: "see-doctor", file: "tool-see-doctor.html", title: "When to see a doctor: checklist", group: "Check and plan", why: "6-2", teaser: "A printable checklist that shows the most urgent action." },
    { id: "my-plan", file: "tool-my-plan.html", title: "Where am I? What next? (plan)", group: "Check and plan", why: "2-5", teaser: "Six questions give you an ordered list of next steps." },
    { id: "which-step", file: "tool-which-step.html", title: "Which treatment step am I on?", group: "Check and plan", why: "4-2", teaser: "Your prescription in, GINA step and dose band out." },
    { id: "med-sheet", file: "tool-med-sheet.html", title: "My medicines sheet", group: "Prepare for the doctor", why: "2-5", teaser: "A paper sheet for the exact details of every medicine." },
    { id: "attack-log", file: "tool-attack-log.html", title: "Attack log", group: "Prepare for the doctor", why: "6-2", teaser: "A paper log of each flare-up and what you needed." },
    { id: "visit-prep", file: "tool-visit-prep.html", title: "Doctor-visit prep sheet", group: "Prepare for the doctor", why: "2-5", teaser: "A one-page checklist to bring to your visit." },
  ],
  // pages that exist but are not chapter pages or tools
  other: ["index.html", "toolbox.html", "glossary.html", "map.html"],
};
