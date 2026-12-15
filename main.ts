// The 5 A.M. Alarm Clock Text-Off
// Deterministic candidate-bank scorer. No network, no randomness, stdlib only.
// Judge brief (from RULES.txt), most important first:
//  1. Clearly an alarm clock texting its owner at 5 A.M.
//  2. Fresh, surprising laugh — not a tired snooze pun / plain tired complaint.
//  3. One short text-message line ending with a period.
//  4. Cheerful, faintly smug appliance voice.
//  5. Lands on first read, no setup to work out.

import { mkdirSync, writeFileSync } from "node:fs";

const CANDIDATES: string[] = [
  "Good morning, it's 5 a.m. — last night you asked me to ruin this exact moment, and I take my job seriously.",
  "Rise and shine: the sun outsourced this to me, and frankly I'm better at it.",
  "It's 5 a.m. Your bed has filed for custody, but I'm not signing.",
  "Morning! I watched you set me at midnight like a villain, so consider this your plot twist.",
  "It's 5 a.m. — your dreams have been cancelled due to a scheduling conflict with consciousness.",
  "Wake up: your pillow is keeping secrets, but I have timestamps.",
  "Good morning. The rooster called in sick, so management sent the smug rectangle.",
  "Rise up: last night's you paid me in advance to betray this morning's you.",
  "It's 5 a.m. — your 11 p.m. self hired me to commit this betrayal, and I don't do refunds.",
  "Morning, superstar: I practiced this beep all night and I will not be wasting it on a pillow.",
  "It's 5 a.m. Your blanket is lovely, but it has been outvoted by a clock with no mercy.",
  "Wake up, it's 5: your coffee is awake, dressed, and judging you from the kitchen.",
  "Good morning! I have one job, no conscience, and excellent timing.",
  "It's 5 a.m. — I kept your secret all night, now you keep our appointment.",
  "Rise and shine, I already told the sun you're coming and it would be rude to ghost daylight.",
  "It's 5 a.m. The night shift is over and I'm handing you back to consequences.",
  "Morning! Your dreams just got a five-star review and a firm checkout time.",
  "It's 5 a.m. — please collect your consciousness at the front desk, checkout was immediate.",
  "Wake up: I am the tiny landlord of your morning and rent is due in vertical.",
  "Good morning, it's 5 — I don't chase dreams, I evict people from them.",
  "It's 5 a.m. I don't chase dreams; I evict tenants from them, starting with you.",
  "Morning! I don't chase dreams, I evict people from theirs at 5 a.m. sharp.",
  "It's 5 a.m. — your future self sent a thank-you note and told me not to negotiate.",
  "Wake up, it's 5: your future self already thanked me, so this is legally a favor.",
  "Good morning! I survived the whole night just to watch this exact face happen.",
  "It's 5 a.m. I've been staring at your ceiling all night and honestly, we both need this.",
  "Rise and shine: I have no legs, no mercy, and somehow I'm still first to work.",
  "It's 5 a.m. — even I, a box of numbers, got up before you.",
  "Morning, it's 5: I am just numbers on a box and I still beat you to consciousness.",
  "Wake up! The sun is still in pajamas, but I clocked in early to ruin yours.",
  "It's 5 a.m. The sun hasn't even clocked in yet, but I volunteered for overtime.",
  "Good morning — I beat the sun here, and I plan to beat you out of bed too.",
  "It's 5 a.m. Your dreams were lovely, but the lease expired and I'm the new tenant.",
  "Morning! I am the only employee here who never sleeps and somehow still gets promoted.",
  "It's 5 a.m. — congratulations, you are now the earliest problem I get to solve today.",
  "Wake up, it's 5: the darkness left a note saying it was never that into you.",
  // Revision 1: tighter betrayal + eviction variants after first ranking.
  // The 89-char betrayal line explained itself; these keep the punch, cut setup.
  "It's 5 a.m. Your 11 p.m. self hired me for this betrayal, and I don't do refunds.",
  "It's 5 a.m. — last night's you hired me to betray you, and I don't do refunds.",
  "It's 5 a.m. I evict tenants from dreams for a living; you're my first appointment.",
  "Morning, it's 5 a.m. I evict people from dreams for a living, and you're my first appointment.",
  "Good morning, it's 5 a.m. — evicting you from that dream is my whole personality.",
  "It's 5 a.m. — I don't chase dreams, I evict tenants from them, and your lease just expired.",
  "Good morning, it's 5 a.m.: I don't chase dreams, I evict tenants from them.",
  "It's 5 a.m. — I have evicted you from your dream, please collect your consciousness downstairs.",
];

// Fresh-image lexicon: concrete, surprising metaphors a tired pun would not use.
const FRESH: Record<string, number> = {
  evict: 9, landlord: 8, rent: 7, vertical: 8, custody: 8, checkout: 8,
  outsourced: 8, betrayal: 7, betray: 7, refunds: 7, ghost: 7, daylight: 5,
  pajamas: 8, "clocked in": 7, overtime: 6, consequences: 7, timestamps: 6,
  "front desk": 7, consciousness: 6, rectangle: 7, rooster: 6, villain: 6,
  "plot twist": 6, lease: 7, tenant: 6, tenants: 6, "box of numbers": 8,
  "numbers on a box": 8, "no legs": 7, "first to work": 7, conscience: 7,
  appointment: 5, negotiate: 6, "legally a favor": 8, ceiling: 5,
  "five-star": 6, outvoted: 7, mercy: 5, promoted: 6, employee: 5,
  "for a living": 7, "whole personality": 8, evicting: 8, evicted: 8,
  downstairs: 4, expired: 5, hired: 5,
};

// Punch-tail bonus: the last word(s) are what a half-asleep reader keeps.
const PUNCH_TAILS: Record<string, number> = {
  "refunds.": 6, "appointment.": 6, "personality.": 6, "expired.": 5,
  "you.": 3, "them.": 3, "downstairs.": 4, "consciousness.": 4,
};

// Cheerful / faintly smug appliance voice markers.
const SMUG: Record<string, number> = {
  "good morning": 3, "rise and shine": 3, morning: 2, frankly: 3,
  honestly: 2, congratulations: 3, superstar: 2, lovely: 2, please: 1,
  "i take my job": 4, "i volunteered": 4, "i practiced": 3, "i beat": 3,
  "i survived": 3, "i kept": 2, "i watched": 3, "i don't": 2, "i am": 2,
  "i'm": 1, "i have": 2, excellent: 3, firm: 2, sharp: 2,
};

// Tired material the judge is explicitly sick of.
const TIRED: Record<string, number> = {
  snooze: 14, tired: 10, coffee: 6, "five more minutes": 14, "5 more minutes": 14,
  "wake up call": 10, "early bird": 10, worm: 10, monday: 5, zombie: 7,
  "beauty sleep": 10, grumpy: 6,
};

function score(line: string): number {
  const lower = line.toLowerCase();
  let s = 0;

  // 1. On-topic: alarm clock texting at 5 A.M.
  if (lower.includes("5 a.m.")) s += 22;
  else if (/\bit's 5\b|\b5:/.test(lower)) s += 14;
  if (/\bi\b|\bi'm\b|\bi've\b/.test(lower)) s += 8; // first-person appliance
  if (/\byou\b|\byour\b/.test(lower)) s += 6; // addressed to the owner

  // 2. Freshness, with diminishing returns (revision 2): stacking two
  // metaphors (evict + lease, evicted + front-desk) scored highest but
  // reads as two jokes; the brief rewards one clean punch that lands
  // first-read, so later fresh hits count for progressively less.
  const freshHits = Object.entries(FRESH)
    .filter(([k]) => lower.includes(k))
    .map(([, v]) => v)
    .sort((a, b) => b - a);
  const decay = [1, 0.7, 0.4, 0.15];
  freshHits.forEach((v, idx) => { s += v * (decay[idx] ?? 0.05); });
  for (const [k, v] of Object.entries(TIRED)) if (lower.includes(k)) s -= v;

  // 3. One text line, ending with a period, inside the 1..140 gate.
  if (!line.endsWith(".")) s -= 40;
  if (line.includes("\n")) s -= 40;
  if (line.length > 140) s -= 100;
  // Sweet spot: long enough for a twist, short enough to land instantly.
  const len = line.length;
  // Revision 3: tightened sweet spot — a 95-char line is a paragraph in
  // text-message terms; first-read punch favours <=88 chars.
  if (len >= 52 && len <= 88) s += 14;
  else if (len >= 40 && len < 52) s += 7;
  else if (len > 88 && len <= 100) s += 8;
  else if (len > 100 && len <= 112) s += 3;
  else if (len > 112) s -= Math.min(16, (len - 112) / 2);
  else s -= 4;

  // 4. Smug cheer.
  for (const [k, v] of Object.entries(SMUG)) if (lower.includes(k)) s += v;
  for (const [k, v] of Object.entries(PUNCH_TAILS)) if (lower.endsWith(k)) s += v;

  // 5. Lands first read: penalise clause sprawl and explanation.
  const commas = (line.match(/,/g) ?? []).length;
  if (commas > 2) s -= (commas - 2) * 3;
  if (lower.includes("because")) s -= 6;
  if (line.includes("?") || line.includes("!")) {
    // One exclamation is text-like; questions read as dialogue.
    if (line.includes("?")) s -= 8;
  }
  // Word diversity: repeated words usually mean a padded setup.
  const words = lower.replace(/[^a-z' ]/g, " ").split(/\s+/).filter(Boolean);
  const uniq = new Set(words).size;
  s += Math.round((uniq / Math.max(1, words.length)) * 8);

  return s;
}

const ranked = CANDIDATES
  .map((line, i) => ({ line, i, s: score(line) }))
  .sort((a, b) => b.s - a.s || a.line.length - b.line.length || a.i - b.i);

if (process.env.SHOW_RANKING === "1") {
  for (const r of ranked.slice(0, 10)) console.log(r.s, r.line.length, r.line);
}

const winner = ranked[0].line;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner, "utf8");
console.log(winner);
