// Storybook helpers for the English games: turn a question into a sentence with a gap, and give
// each game its sticker colour. Kept free of React so the tests can check every question.

/** The text around each gap: parts.length is always gaps + 1. */
export type StoryLine = { parts: string[]; gaps: number };

/**
 * Splits "Tom has a red cap. ___ likes it." around its blank. Two-blank questions are kept as two gaps
 * only when every answer card fills both ("He; it"); otherwise the prompt is shown whole with an answer line.
 */
export function storyLine(prompt: string, choices: readonly string[] = []): StoryLine {
  const parts = prompt.split(/_{2,}/);
  const gaps = parts.length - 1;
  if (gaps === 0 || (gaps > 1 && !choices.every((choice) => choice.split(';').length === gaps))) return { parts: [prompt], gaps: 0 };
  return { parts, gaps };
}

/** The word for each gap: "He; it" fills two gaps with "He" and "it". */
export const gapWords = (answer: string, gaps: number) => (gaps > 1 ? answer.split(';').map((word) => word.trim()) : [answer]);

/** A word placed at the start of a sentence gets a capital letter ("he" → "He"); elsewhere it stays as written. */
export function fitWord(word: string, before: string) {
  const startsSentence = before.trim() === '' || /[.!?]["”’]?\s*$/.test(before);
  return startsSentence ? word.charAt(0).toUpperCase() + word.slice(1) : word;
}

/** Long answers (whole sentences) are laid out one per row instead of as word cards. */
export const hasLongChoices = (choices: readonly string[]) => choices.some((choice) => choice.length > 18);

const stickerColours = ['#c2412d', '#2f80ed', '#27ae60', '#9b51e0', '#e07a1f', '#0f8a9c', '#d6457a', '#5b6bd6', '#8a6a1f', '#3c8d5a'];

// The free games each get their own colour; any other game gets a steady colour from its slug.
const freeGameColours: Record<string, string> = {
  'a-or-an': '#c2412d', 'one-or-many': '#2f80ed', 'he-she-it': '#27ae60', 'is-am-are': '#9b51e0', 'can-or-cant': '#e07a1f',
  'who-is-it': '#0f8a9c', 'whose-is-it': '#d6457a', 'where-is-it': '#5b6bd6', 'this-that-these-those': '#8a6a1f', 'has-or-have': '#3c8d5a',
  'word-bakery': '#a85a14',
};

/** A steady colour per game, so a game's sticker looks the same on the results page and the shelf. */
export function stickerColour(slug: string) {
  if (freeGameColours[slug]) return freeGameColours[slug];
  let hash = 0;
  for (const ch of slug) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return stickerColours[hash % stickerColours.length];
}
