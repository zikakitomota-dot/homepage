import type { EnglishGameSummary } from './types';

const game = (
  id: string,
  slug: string,
  title: string,
  shortDescription: string,
  category: 'Grammar' | 'Vocabulary',
  level: 1 | 2,
  icon: string,
  learningObjective: string,
  interaction: EnglishGameSummary['interaction'] = 'multipleChoice',
): EnglishGameSummary => ({
  id, slug, title, shortDescription, category, level, icon, learningObjective, questionCount: 45, interaction,
  difficultyQuestionCounts: { easy: 15, normal: 15, challenge: 15 },
});

export const grammarLevelTwoGames = [
  game('grammar-was-were', 'was-or-were', 'Was or Were?', 'Practise the past form of “to be”.', 'Grammar', 2, '⏰', 'Choose was or were to complete simple past-tense sentences.'),
  game('grammar-do-does', 'do-or-does', 'Do or Does?', 'Choose the correct helping verb.', 'Grammar', 2, '❓', 'Use do and does correctly in simple present questions.'),
  game('grammar-dont-doesnt', 'dont-or-doesnt', "Don't or Doesn't?", 'Practise negative sentences in the simple present.', 'Grammar', 2, '🚫', "Use don't and doesn't with the correct subject and base verb."),
  game('grammar-add-s', 'add-s-or-not', 'Add S or Not?', 'Practise present-tense verbs with he, she, and it.', 'Grammar', 2, '➕', 'Recognise when a simple present verb needs an s or es ending.'),
  game('grammar-yesterday', 'yesterday-actions', 'Yesterday Actions', 'Practise common simple past-tense verbs.', 'Grammar', 2, '📅', 'Choose familiar regular and common irregular past-tense verbs.'),
  game('grammar-possessive-s', 'sams-bag', "Sam's Bag", "Learn how 's shows that something belongs to someone.", 'Grammar', 2, '🎒', "Use apostrophe-s to show ownership clearly."),
  game('grammar-question-words', 'question-words', 'Who, What, Where or When?', 'Choose the right question word.', 'Grammar', 2, '🔎', 'Select a question word based on the information being requested.'),
  game('grammar-conjunctions', 'and-but-because', 'And, But or Because?', 'Join ideas using simple conjunctions.', 'Grammar', 2, '🔗', 'Connect related, contrasting, and cause-and-effect ideas.'),
  game('grammar-time-words', 'in-on-at', 'In, On or At?', 'Practise simple time words.', 'Grammar', 2, '🕐', 'Use in, on, and at with common dates and times.'),
  game('grammar-sentence-builder', 'build-the-sentence', 'Build the Sentence', 'Tap words in the correct order to make a sentence.', 'Grammar', 2, '🧩', 'Arrange words into a complete sentence with correct word order.', 'wordOrder'),
] as const;

export const vocabularyLevelOneGames = [
  game('vocabulary-colours', 'colour-quest', 'Colour Quest', 'Learn common colour words.', 'Vocabulary', 1, '🎨', 'Recognise and name ten common colours using accessible visual clues.', 'visualMultipleChoice'),
  game('vocabulary-animals', 'animal-friends', 'Animal Friends', 'Learn the names of common animals.', 'Vocabulary', 1, '🐘', 'Identify familiar animal names from clear visual and written clues.', 'visualMultipleChoice'),
  game('vocabulary-food', 'food-fun', 'Food Fun', 'Learn common food and drink words.', 'Vocabulary', 1, '🍎', 'Recognise everyday food and drink vocabulary.', 'visualMultipleChoice'),
  game('vocabulary-body', 'my-body', 'My Body', 'Learn common body-part words.', 'Vocabulary', 1, '👋', 'Identify and name common external body parts.', 'visualMultipleChoice'),
  game('vocabulary-school', 'in-my-school-bag', 'In My School Bag', 'Learn words for things children use at school.', 'Vocabulary', 1, '✏️', 'Recognise common classroom and school-supply vocabulary.', 'visualMultipleChoice'),
  game('vocabulary-family', 'my-family', 'My Family', 'Learn respectful words for family members.', 'Vocabulary', 1, '👪', 'Understand common family vocabulary without assuming one family structure.', 'visualMultipleChoice'),
  game('vocabulary-clothes', 'what-are-we-wearing', 'What Are We Wearing?', 'Learn words for common clothes.', 'Vocabulary', 1, '👕', 'Identify common clothing words using British English.', 'visualMultipleChoice'),
  game('vocabulary-home', 'at-home', 'At Home', 'Learn words for rooms and things in a home.', 'Vocabulary', 1, '🏠', 'Recognise common home, room, and furniture vocabulary.', 'visualMultipleChoice'),
  game('vocabulary-actions', 'action-time', 'Action Time!', 'Learn common action verbs.', 'Vocabulary', 1, '🏃', 'Match familiar actions with simple English verbs.', 'visualMultipleChoice'),
  game('vocabulary-opposites', 'opposite-match', 'Opposite Match', 'Practise simple opposite words.', 'Vocabulary', 1, '↔️', 'Recognise and pair common opposite adjectives and concepts.', 'visualMultipleChoice'),
] as const;

export const moreEnglishGames: readonly EnglishGameSummary[] = [...grammarLevelTwoGames, ...vocabularyLevelOneGames];
