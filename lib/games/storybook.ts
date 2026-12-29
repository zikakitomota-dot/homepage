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

/** The library shelves: every free English game sits on exactly one, under the topic it practises. */
export const englishShelves: readonly { id: string; area: 'Phonics' | 'Vocabulary' | 'Grammar'; topic: string; slugs: readonly string[] }[] = [
  { id: 'phonics', area: 'Phonics', topic: 'Sounds and spelling', slugs: ['word-bakery', 'letter-ladder'] },
  { id: 'actions', area: 'Vocabulary', topic: 'Actions and opposites', slugs: ['action-time', 'opposite-match'] },
  { id: 'things', area: 'Vocabulary', topic: 'Things around us', slugs: ['colour-quest', 'animal-friends', 'food-fun', 'at-home'] },
  { id: 'me', area: 'Vocabulary', topic: 'Me and my day', slugs: ['my-body', 'my-family', 'what-are-we-wearing', 'in-my-school-bag'] },
  { id: 'nouns', area: 'Grammar', topic: 'Naming words', slugs: ['a-or-an', 'one-or-many'] },
  { id: 'place', area: 'Grammar', topic: 'Place and time words', slugs: ['where-is-it', 'in-on-at'] },
  { id: 'people', area: 'Grammar', topic: 'People and owners', slugs: ['he-she-it', 'who-is-it', 'whose-is-it', 'sams-bag'] },
  { id: 'verbs', area: 'Grammar', topic: 'Everyday verbs', slugs: ['is-am-are', 'has-or-have', 'can-or-cant', 'add-s-or-not'] },
  { id: 'past', area: 'Grammar', topic: 'Questions, “not” and the past', slugs: ['do-or-does', 'dont-or-doesnt', 'was-or-were', 'yesterday-actions'] },
  { id: 'pointing', area: 'Grammar', topic: 'Pointing words', slugs: ['this-that-these-those'] },
  { id: 'sentences', area: 'Grammar', topic: 'Building sentences', slugs: ['question-words', 'and-but-because', 'build-the-sentence'] },
];

/** Games in shelf order: what "Next story" follows. */
export const englishShelfOrder = englishShelves.flatMap((shelf) => shelf.slugs);

const stickerColours = ['#c2412d', '#2f80ed', '#27ae60', '#9b51e0', '#e07a1f', '#0f8a9c', '#d6457a', '#5b6bd6', '#8a6a1f', '#3c8d5a'];

// Every game has a set colour, different from its neighbours on the shelf; an unknown slug gets a steady one.
const freeGameColours: Record<string, string> = {
  'a-or-an': '#c2412d', 'one-or-many': '#2f80ed', 'he-she-it': '#27ae60', 'is-am-are': '#9b51e0', 'can-or-cant': '#e07a1f',
  'who-is-it': '#0f8a9c', 'whose-is-it': '#d6457a', 'where-is-it': '#5b6bd6', 'this-that-these-those': '#8a6a1f', 'has-or-have': '#3c8d5a',
  'word-bakery': '#a85a14', 'letter-ladder': '#0f8a9c',
  'action-time': '#2f80ed', 'opposite-match': '#9b51e0', 'colour-quest': '#d6457a', 'animal-friends': '#3c8d5a', 'food-fun': '#e07a1f', 'at-home': '#5b6bd6',
  'my-body': '#c2412d', 'my-family': '#0f8a9c', 'what-are-we-wearing': '#9b51e0', 'in-my-school-bag': '#8a6a1f', 'in-on-at': '#e07a1f', 'sams-bag': '#8a6a1f',
  'add-s-or-not': '#0f8a9c', 'do-or-does': '#2f80ed', 'dont-or-doesnt': '#c2412d', 'was-or-were': '#3c8d5a', 'yesterday-actions': '#d6457a',
  'question-words': '#5b6bd6', 'and-but-because': '#27ae60', 'build-the-sentence': '#e07a1f',
};

/** A steady colour per game, so a game's sticker looks the same on the results page and the shelf. */
export function stickerColour(slug: string) {
  if (freeGameColours[slug]) return freeGameColours[slug];
  let hash = 0;
  for (const ch of slug) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return stickerColours[hash % stickerColours.length];
}
