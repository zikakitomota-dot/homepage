import Link from 'next/link';
import { BookOpen, Languages, LibraryBig, Sparkles } from 'lucide-react';
import { StoryLibrary } from '@/components/games/story-library';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SubjectPage, SubjectSection } from '@/components/games/subject-page';
import { gameRegistry } from '@/lib/games/registry';
import { englishShelfOrder } from '@/lib/games/storybook';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({
  title: 'Free English Games for Kids | Phonics, Vocabulary, Grammar',
  description: '31 free English games for kids: a phonics and spelling game with sound, 10 vocabulary games and 20 grammar games, sorted by topic. No login.',
  path: '/games/english',
});

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      name: 'Free English Games for Kids',
      url: `${SITE_URL}/games/english`,
      description: '31 free phonics, vocabulary and grammar games, sorted by topic, for phones, tablets and computers.',
      isAccessibleForFree: true,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` },
        { '@type': 'ListItem', position: 3, name: 'English Games', item: `${SITE_URL}/games/english` },
      ],
    },
  ],
};

/** Every English game, in shelf order. */
const stories = englishShelfOrder.flatMap((slug) => gameRegistry.filter((game) => game.gameId === slug))
  .map((game) => ({ slug: game.gameId, title: game.title, shortDescription: game.gameId === 'word-bakery' ? 'Spell and read short words.' : game.description }));

export default function EnglishGamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(pageJsonLd) }} />
    <SubjectPage subject="english" crumb="English Games" title="Free English Games for Kids"
      intro={<p>Spell short words, learn new ones, then put them together in sentences. Works on phones, tablets and computers.</p>}
      badges={['31 free games · No login', 'Phonics · Vocabulary · Grammar']}
      cover={{ kicker: 'Welcome to the', world: 'Story Library', icon: LibraryBig, unit: 'books finished', slugs: stories.map(game => game.slug) }}
      gamesId="grammar-level-one" gamesHeading="Pick a book" gamesIntro={<p>Each shelf is one topic. Finish a game to colour in its book.</p>}
      games={<StoryLibrary games={stories} />}>
      <SubjectSection id="english-path" heading="Choose a learning path">
        <p>Use these parent-friendly guides to find suitable practice without another login or complicated setup.</p>
        <div className="sp-skills" style={{ marginTop: 22 }}>
          <div className="sp-card"><span className="sp-skill-icon"><Languages aria-hidden="true" /></span><h3><Link href="/grammar-games-for-kids">English Grammar Games</Link></h3><p>See what each grammar game teaches and how to practise it.</p></div>
          <div className="sp-card"><span className="sp-skill-icon"><Sparkles aria-hidden="true" /></span><h3><Link href="/vocabulary-games-for-kids">Vocabulary Games for Kids</Link></h3><p>Simple ways to help new words stick, with ten games by theme.</p></div>
          <div className="sp-card"><span className="sp-skill-icon"><BookOpen aria-hidden="true" /></span><h3><Link href="/worksheets?subject=english">Create an English worksheet</Link></h3><p>Make a printable worksheet to practise away from the screen.</p></div>
        </div>
      </SubjectSection>
    <GoodToKnow>
      <Fold title="Which game should a first-time learner start with?"><p>There is no required order. If English is new, start with words your child can see around them, such as <Link href="/games/english/colour-quest">Colour Quest</Link> or <Link href="/games/english/animal-friends">Animal Friends</Link>. For grammar, starting with a visible clue makes the next decision easier. Move on when the learner can explain the clue, not only when a score is high.</p><ol className="list-decimal space-y-2 pl-5"><li><strong>Notice one or many.</strong> Begin with <Link href="/games/english/one-or-many">One or Many?</Link>, then combine number with distance in <Link href="/games/english/this-that-these-those">This, That, These or Those?</Link>.</li><li><strong>Identify who or what.</strong> Use <Link href="/games/english/he-she-it">He, She, It</Link> and <Link href="/games/english/who-is-it">Who Is It?</Link> before asking the subject to control a verb.</li><li><strong>Match subject and verb.</strong> Practise <Link href="/games/english/is-am-are">Is, Am, Are</Link> and <Link href="/games/english/has-or-have">Has or Have?</Link> by saying the subject pair aloud.</li><li><strong>Add meaning relationships.</strong> Use <Link href="/games/english/whose-is-it">Whose Is It?</Link> for ownership and <Link href="/games/english/where-is-it">Where Is It?</Link> for position.</li><li><strong>Talk about yesterday.</strong> When present-tense sentences feel easy, try <Link href="/games/english/was-or-were">Was or Were?</Link>, then <Link href="/games/english/build-the-sentence">Build the Sentence</Link>.</li></ol></Fold>
      <Fold title="My child keeps mixing something up. Which game helps?"><p><strong>Number and distance.</strong> If a learner mixes up one and many, begin with <Link href="/games/english/one-or-many">One or Many?</Link>. When number is secure, <Link href="/games/english/this-that-these-those">This, That, These or Those?</Link> adds the near-or-far clue.</p><p><strong>The sentence subject.</strong> Use <Link href="/games/english/he-she-it">He, She, It</Link> to identify the subject first. Then practise how that subject changes the verb in <Link href="/games/english/is-am-are">Is, Am, Are</Link> or <Link href="/games/english/has-or-have">Has or Have?</Link>.</p><p>Position and ownership use different clues: <Link href="/games/english/where-is-it">Where Is It?</Link> asks where an object is, while <Link href="/games/english/whose-is-it">Whose Is It?</Link> asks who owns it. Practising the question meaning before the answer choices helps prevent random matching.</p></Fold>
      <Fold title="Does a high score mean they have learned it?"><p>Not on its own. The learner recognises a fitting answer from the choices. A high score may show familiarity with that question set, but it does not by itself show that the learner can produce the form in a new sentence.</p><p>To extend it, ask the learner to say the completed sentence, name the clue, then make one different example. For vocabulary, ask what a word means in context; for grammar, listen for the form inside a complete sentence.</p><p><strong>Repeat</strong> when answers are guessed, explanations rely on the screen, or the same clue is missed in a new example. <strong>Move on</strong> when the learner answers across different questions and can explain or use the pattern without copying. These are practical observations, not a formal language assessment.</p></Fold>
      <Fold title="How do the games work, and what is saved?"><p>Each game selects 10 questions from a larger original question bank, gives immediate child-friendly feedback, and works without an account. Children can practise independently or play with a parent or teacher. Progress stays on the device and never includes a child&apos;s name, age, school, or contact details.</p></Fold>
    </GoodToKnow>
    </SubjectPage>
  </main><SiteFooter /></div>;
}
