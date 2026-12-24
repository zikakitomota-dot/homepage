// The second set of English games (past tense, questions, sentences and all the vocabulary), with their questions.
import { grammarGames } from './grammar';
import { auditEnglishGames } from './helpers';
import { vocabularyGames } from './vocabulary';

export const moreEnglishGamesWithQuestions = [...grammarGames, ...vocabularyGames];
auditEnglishGames(moreEnglishGamesWithQuestions);
