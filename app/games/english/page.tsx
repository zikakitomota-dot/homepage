import Link from 'next/link';
import { ArrowRight, BookOpen, Check, Languages, Sparkles } from 'lucide-react';
import { StoryBookshelf } from '@/components/games/story-bookshelf';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SubjectPage, SubjectSection } from '@/components/games/subject-page';
import { englishGames } from '@/lib/games/english-games';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({
  title: 'Free English Games for Kids | Grammar Games | Zalea Studio',
  description: 'Choose among 10 free English grammar games by language clue and practice stage, from articles and plurals to pronouns, verbs and position words.',
  path: '/games/english',
});

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      name: 'Free English Games for Kids',
      url: `${SITE_URL}/games/english`,
      description: 'Ten free, mobile-friendly English grammar games covering articles, number, pronouns, verbs, ownership and position.',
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

export default function EnglishGamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(pageJsonLd) }} />
    <SubjectPage subject="english" crumb="English Games" title="Free English Games for Kids"
      intro={<p>Practise articles, singular and plural nouns, pronouns, verb forms, ownership and position through ten short interactive activities. Every free game works on phones, tablets and computers, with no account or login required.</p>}
      badges={['10 free games · No login', 'Grammar Level 1']}
      cover={{ kicker: 'Storybook', world: 'My Story Book', icon: BookOpen, unit: 'stickers', slugs: englishGames.map(game => game.slug) }}
      gamesId="grammar-level-one" gamesHeading="Grammar — Level 1" gamesIntro={<p>10 free picture-book games. Drag the right word into each sentence and collect a sticker for every story. No login required.</p>}
      games={<StoryBookshelf games={englishGames} />}>
      <SubjectSection band id="english-academy" heading="Ready for the next level?">
        <div className="sp-grid-2">
          <div>
            <p>Zalea English Academy – Lifetime Access adds two learning areas while the Grammar Level 1 collection stays completely free.</p>
            <ul className="sp-checks">{['Grammar Level 2 — 10 games', 'Vocabulary Level 1 — 10 games', 'Three difficulty modes', 'Mobile, tablet and desktop friendly', 'One-time purchase', 'Lifetime Access'].map((feature) => <li key={feature}><Check aria-hidden="true" />{feature}</li>)}</ul>
            <Link href="/games/english/academy" className="sp-btn sp-btn-solid">Explore Zalea English Academy<ArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="sp-stack" aria-label="English learning areas">
            <div className="sp-card"><p className="sp-tag">FREE</p><h3>Grammar Level 1</h3></div>
            <div className="sp-card"><p className="sp-tag">ACADEMY</p><h3>Grammar Level 2</h3></div>
            <div className="sp-card"><p className="sp-tag">ACADEMY</p><h3>Vocabulary Level 1</h3></div>
          </div>
        </div>
      </SubjectSection>
      <SubjectSection id="english-path" heading="Choose a learning path">
        <p>Use these parent-friendly guides to find suitable practice without another login or complicated setup.</p>
        <div className="sp-skills" style={{ marginTop: 22 }}>
          <div className="sp-card"><span className="sp-skill-icon"><Languages aria-hidden="true" /></span><h3><Link href="/grammar-games-for-kids">English Grammar Games</Link></h3><p>Explore what each free Level 1 grammar game teaches.</p></div>
          <div className="sp-card"><span className="sp-skill-icon"><Sparkles aria-hidden="true" /></span><h3><Link href="/vocabulary-games-for-kids">Vocabulary Games for Kids</Link></h3><p>Learn about the Academy vocabulary topics available with Lifetime Access.</p></div>
          <div className="sp-card"><span className="sp-skill-icon"><BookOpen aria-hidden="true" /></span><h3><Link href="/worksheets?subject=english">Create an English worksheet</Link></h3><p>Make a printable worksheet to practise away from the screen.</p></div>
        </div>
      </SubjectSection>
    <GoodToKnow>
      <Fold title="Which game should a first-time learner start with?"><p>There is no required level sequence, but starting with a visible clue can make the next grammar decision easier. Move on when the learner can explain the clue, not only when a score is high.</p><ol className="list-decimal space-y-2 pl-5"><li><strong>Notice one or many.</strong> Begin with <Link href="/games/english/one-or-many">One or Many?</Link>, then combine number with distance in <Link href="/games/english/this-that-these-those">This, That, These or Those?</Link>.</li><li><strong>Identify who or what.</strong> Use <Link href="/games/english/he-she-it">He, She, It</Link> and <Link href="/games/english/who-is-it">Who Is It?</Link> before asking the subject to control a verb.</li><li><strong>Match subject and verb.</strong> Practise <Link href="/games/english/is-am-are">Is, Am, Are</Link> and <Link href="/games/english/has-or-have">Has or Have?</Link> by saying the subject pair aloud.</li><li><strong>Add meaning relationships.</strong> Use <Link href="/games/english/whose-is-it">Whose Is It?</Link> for ownership and <Link href="/games/english/where-is-it">Where Is It?</Link> for position.</li></ol></Fold>
      <Fold title="My child keeps mixing something up. Which game helps?"><p><strong>Number and distance.</strong> If a learner mixes up one and many, begin with <Link href="/games/english/one-or-many">One or Many?</Link>. When number is secure, <Link href="/games/english/this-that-these-those">This, That, These or Those?</Link> adds the near-or-far clue.</p><p><strong>The sentence subject.</strong> Use <Link href="/games/english/he-she-it">He, She, It</Link> to identify the subject first. Then practise how that subject changes the verb in <Link href="/games/english/is-am-are">Is, Am, Are</Link> or <Link href="/games/english/has-or-have">Has or Have?</Link>.</p><p>Position and ownership use different clues: <Link href="/games/english/where-is-it">Where Is It?</Link> asks where an object is, while <Link href="/games/english/whose-is-it">Whose Is It?</Link> asks who owns it. Practising the question meaning before the answer choices helps prevent random matching.</p></Fold>
      <Fold title="Does a high score mean they have learned it?"><p>Not on its own. The learner recognises a fitting answer from the choices. A high score may show familiarity with that question set, but it does not by itself show that the learner can produce the form in a new sentence.</p><p>To extend it, ask the learner to say the completed sentence, name the clue, then make one different example. For vocabulary, ask what a word means in context; for grammar, listen for the form inside a complete sentence.</p><p><strong>Repeat</strong> when answers are guessed, explanations rely on the screen, or the same clue is missed in a new example. <strong>Move on</strong> when the learner answers across different questions and can explain or use the pattern without copying. These are practical observations, not a formal language assessment.</p></Fold>
      <Fold title="How do the games work, and what is saved?"><p>Each game selects 10 questions from a larger original question bank, gives immediate child-friendly feedback, and works without an account. Children can practise independently or play with a parent or teacher. Progress stays on the device and never includes a child&apos;s name, age, school, or contact details.</p></Fold>
    </GoodToKnow>
    </SubjectPage>
  </main><SiteFooter /></div>;
}
