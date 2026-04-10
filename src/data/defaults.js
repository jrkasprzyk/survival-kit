/**
 * defaults.js
 *
 * Shared default data used across both the Meeting Survival Kit
 * and the Bingo Builder. These arrays provide the starting content
 * that users can customize via the mad-lib setup or bingo editor.
 */

// --- Spiral Tracker Phases ---
// The five emotional stages of surviving a meeting,
// displayed in the Spiral Tracker tab.
export const PHASES = [
  { name: "Denial", emoji: "😐", color: "#4ECDC4", desc: "\"This meeting will be different.\"" },
  { name: "Bargaining", emoji: "🙏", color: "#FFE66D", desc: "\"Maybe if I volunteer for something they'll let us leave early.\"" },
  { name: "The Spiral", emoji: "🌀", color: "#FF6B6B", desc: "\"We're now discussing the discussion we had about discussing this.\"" },
  { name: "Acceptance", emoji: "😶", color: "#95E1D3", desc: "\"Time is a construct. This meeting is eternal.\"" },
  { name: "Rebirth", emoji: "🦋", color: "#A8E6CF", desc: "\"It's over. I am free. Until next month.\"" },
];

// --- Bingo Items (Meeting) ---
// 25 snarky meeting cliches for the Kit's Bingo tab.
export const BINGO_ITEMS = [
  "Someone says 'circle back'",
  "Agenda item from 3 months ago returns",
  "Unclear action item assigned",
  "Someone's on mute",
  "Meeting could've been an email",
  "Awkward silence after 'any questions?'",
  "Side conversation derails topic",
  "Someone joins 10 min late",
  "Passive-aggressive 'per my last email'",
  "New committee proposed",
  "Same person dominates discussion",
  "Technical difficulties",
  "Someone eating on camera",
  "Vague deadline: 'soonish'",
  "Minutes from last meeting not done",
  "Rehashing a decided decision",
  "Uncomfortable eye contact via webcam",
  "Someone volunteers you for something",
  "The phrase 'going forward'",
  "Surprise agenda item",
  "Mysterious acronym nobody defines",
  "Reply-all catastrophe referenced",
  "Budget concerns hand-waved away",
  "Meeting runs over",
  "Victory: meeting ends EARLY",
];

// --- Bingo Items (Networking) ---
// 25 cheerful prompts for the standalone Bingo Builder.
export const NETWORKING_BINGO_ITEMS = [
  "Meet someone from a different team",
  "Find someone who shares your hobby",
  "Learn a coworker's hidden talent",
  "Give someone a genuine compliment",
  "Discover a fun fact about a teammate",
  "Find someone who joined this year",
  "Learn what someone's role actually involves",
  "Share a favorite book or podcast",
  "Find someone who's been here 3+ years",
  "Ask someone about their proudest project",
  "Swap a great lunch spot recommendation",
  "Find someone from a different city",
  "Learn a new acronym (and what it means!)",
  "Introduce yourself to someone new",
  "Find someone with the same birthday month",
  "Discover a team you didn't know existed",
  "Learn about an upcoming project",
  "Find someone who speaks another language",
  "Share your favorite meeting snack",
  "Ask someone what they love about their job",
  "Find someone with a cool pet",
  "Learn a teammate's go-to karaoke song",
  "Connect with someone in a different building",
  "Find someone who has a side project",
  "High-five someone you haven't met before",
];

// --- Survival Tips ---
// Tongue-in-cheek coping strategies shown in the Survival Techniques tab.
export const SURVIVAL_TIPS = [
  { tip: "Strategic Nodding", detail: "Nod every 30 seconds. Vary between 'thoughtful nod' and 'agreeable nod' for authenticity." },
  { tip: "The Fake Notes Technique", detail: "Open a doc and type furiously. Nobody needs to know it's your grocery list." },
  { tip: "Coffee Shield", detail: "Always have a mug. Sipping buys you 3-5 seconds before having to respond to anything." },
  { tip: "The Bandwidth Excuse", detail: "\"Sorry, my connection is spotty\" works exactly once per meeting. Use it wisely." },
  { tip: "Ally Identification", detail: "Find the other person who also looks like they're quietly losing it. You are now bonded for life." },
  { tip: "Deep Breathing", detail: "Inhale for 4 counts during agenda items. Exhale for 8 during 'action items.' You'll survive." },
];

// --- Affirmations ---
// Emergency morale boosters. The last entry uses a placeholder
// for the user's pet name (substituted at render time).
export const AFFIRMATIONS = [
  "You are more than this meeting.",
  "This too shall be adjourned.",
  "Your patience is a superpower.",
  "Somewhere, a dog is napping in a sunbeam. Hold onto that.",
  "You've survived 100% of these meetings so far. Undefeated.",
  "The meeting will end. The snacks in your kitchen will not.",
  "Future you is already past this. Present you just has to get there.",
  // The pet name placeholder is handled in AffirmationGenerator
  "{petName} believes in you. 🐱",
];

// --- Utility ---

/**
 * Fisher-Yates shuffle — returns a new array with elements in random order.
 * Used to randomize bingo card layouts.
 */
export function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
