import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookOpen, ChevronRight, Lightbulb, Target } from 'lucide-react';
import { GameEngine } from '@/components/games/game-engine';
import { GameIcon } from '@/components/games/game-icon';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getEnglishGameGuide, type EnglishGameGuide } from '@/lib/games/english-game-guides';
import { englishGames, getEnglishGame } from '@/lib/games/english-games';
import { moreEnglishGamesWithQuestions } from '@/lib/games/english-questions';
import { gameRegistry } from '@/lib/games/registry';
import { englishShelfOrder, englishShelves, fitWord } from '@/lib/games/storybook';
import type { EnglishGame } from '@/lib/games/types';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

const pageSpecificMetadata: Partial<Record<string, { title: string; description: string }>> = {
  'has-or-have': {
    title: 'Has or Have? Free Grammar Game for Kids | Zalea Studio',
    description: 'Play 10 has-or-have questions with instant feedback. Practise using has with he, she and it, and have with I, you, we, they and plural subjects.',
  },
  'this-that-these-those': {
    title: 'This, That, These or Those? Game for Kids | Zalea Studio',
    description: 'Play a free this, that, these and those game. Use near or far and one or many clues, with immediate feedback after each answer.',
  },
};

const pageSpecificIntroRules: Partial<Record<string, string>> = {
  'has-or-have': 'Use “has” with he, she and it. Use “have” with I, you, we, they and plural subjects.',
  'this-that-these-those': '“This” and “that” are singular and go with “is”; “these” and “those” are plural and go with “are”.',
};

const pageSpecificPlayGuidance: Partial<Record<string, { heading: string; text: string }>> = {
  'a-or-an': {
    heading: 'Say the noun and listen for its first sound',
    text: 'Read the noun aloud before choosing. Ask the learner whether the first sound opens smoothly like apple or begins with a consonant sound like book. This listening step matters more than memorising the first written letter: an hour and a uniform begin with different sounds from what their first letters might suggest.',
  },
  'one-or-many': {
    heading: 'Count first, then choose',
    text: 'Choose a difficulty and start the game. Before looking at the answer buttons, ask the child to count or notice the number clue. After choosing one or many, read the completed phrase aloud. The ten-question session keeps a separate best score for each difficulty on this device.',
  },
  'he-she-it': {
    heading: 'Name the person or thing before replacing it',
    text: 'Point to the subject in the prompt and say its noun first: “the girl,” “the dog,” or “the chair.” Then replace that noun with he, she or it. Keeping the noun visible for the first few rounds helps the child understand that a pronoun refers back to somebody or something.',
  },
  'is-am-are': {
    heading: 'Build the subject-and-verb pair aloud',
    text: 'Cover the answer choices briefly and read only the subject. Have the learner complete a short pair—“I am,” “she is,” or “they are”—before returning to the whole sentence. Sorting small cards headed I, one person or thing, and you/we/they can make the three patterns easier to compare.',
  },
  'can-or-cant': {
    heading: 'Think about the action before the word',
    text: 'Choose a difficulty and start the game. Read the subject and action together, decide whether the action is possible in the sentence, then choose can or can’t. Ask the learner to say the complete answer aloud before continuing. The ten-question session explains each answer and stores scores only on this device.',
  },
  'who-is-it': {
    heading: 'Find who is speaking and who is being described',
    text: 'Use two quick questions: “Who is talking?” and “Who or what are they talking about?” Pointing to real people, a group, or an object helps distinguish I, you, he, she, it, we and they. Ask the learner to explain the reference, not only repeat the pronoun.',
  },
  'whose-is-it': {
    heading: 'Match the owner before choosing the possessive word',
    text: 'Place an everyday item beside its owner and say both parts: “Maya has the pencil; it is her pencil.” Then swap the owner or use two owners to hear how my, your, his, her, our and their change. The ownership clue should be identified before the answer buttons are considered.',
  },
  'where-is-it': {
    heading: 'Move one object and describe the change',
    text: 'Use a cup and a small toy to demonstrate in, on, under, behind, in front of and next to. Move only the toy, then ask the child to say a complete location phrase before answering. Contrasting behind with in front of in the same setup is especially useful.',
  },
  'this-that-these-those': {
    heading: 'Check two clues: number, then distance',
    text: 'First decide whether the prompt shows one item or more than one. Then decide whether it is near or farther away. A four-box grid—one near, one far, many near, many far—lets the learner place this, that, these and those by meaning instead of guessing from sound.',
  },
  'has-or-have': {
    heading: 'Replace the subject with a pronoun first',
    text: 'If the subject is a name or noun, replace it aloud: “Lina” becomes “she,” while “the children” becomes “they.” Then use the familiar pair she has or they have. This prevents the nearest noun in a longer sentence from distracting the learner from the true subject.',
  },
};

export function generateStaticParams() {
  return [...englishGames, ...moreEnglishGamesWithQuestions].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const game = getEnglishGame(slug) ?? getMoreEnglishGame(slug);
  if (!game) return {};
  const metadataOverride = pageSpecificMetadata[game.slug];
  const title = metadataOverride?.title ?? `${game.title} ${game.category} Game for Kids | Zalea Studio`;
  const description = metadataOverride?.description ?? game.seoDescription;
  return createEducationalMetadata({ title, description, path: `/games/english/${game.slug}` });
}

const getMoreEnglishGame = (slug: string) => moreEnglishGamesWithQuestions.find((game) => game.slug === slug);

/** The next book along the library shelves, back to the first after the last. */
function nextOnShelf(slug: string) {
  const next = englishShelfOrder[(englishShelfOrder.indexOf(slug) + 1) % englishShelfOrder.length];
  return { slug: next, title: gameTitle(next) };
}

const gameTitle = (slug: string) => gameRegistry.find((entry) => entry.gameId === slug)?.title ?? slug;

function gameJsonLd(game: EnglishGame) {
  const gameUrl = `${SITE_URL}/games/english/${game.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LearningResource', 'WebApplication'],
        name: game.title,
        description: game.seoDescription,
        url: gameUrl,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any modern web browser',
        learningResourceType: 'Educational game',
        audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
        isAccessibleForFree: true,
        teaches: game.learningObjective,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` },
          { '@type': 'ListItem', position: 3, name: 'English Games', item: `${SITE_URL}/games/english` },
          { '@type': 'ListItem', position: 4, name: game.title, item: gameUrl },
        ],
      },
    ],
  };
}

export default async function EnglishGamePage({ params }: Props) {
  const slug = (await params).slug;
  const moreGame = getMoreEnglishGame(slug);
  if (moreGame) return <MoreGamePage game={moreGame} />;
  const game = getEnglishGame(slug);
  if (!game) notFound();
  const guide = getEnglishGameGuide(game.slug);
  if (!guide) notFound();
  const nextGame = nextOnShelf(game.slug);
  const playGuidance = pageSpecificPlayGuidance[game.slug];
  const jsonLd = gameJsonLd(game);

  return <div className="min-h-screen bg-background"><SiteHeader /><main data-subject-tone="english">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <section className="border-b border-border/60 bg-blue-50/70"><div className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb"><Link href="/" className="hover:text-foreground">Home</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><Link href="/games" className="hover:text-foreground">Games</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><Link href="/games/english" className="hover:text-foreground">English Games</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><span aria-current="page">{game.title}</span></nav>
      <h1 className="mt-7 text-balance text-3xl font-bold tracking-tight sm:text-4xl">{game.title} – Free English Grammar Game</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{guide.pageIntro}</p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">The game draws 10 questions from this skill&apos;s question bank and explains each answer.</p>
      {pageSpecificIntroRules[game.slug] && <p className="mt-3 max-w-2xl font-medium leading-relaxed text-foreground">{pageSpecificIntroRules[game.slug]}</p>}
    </div></section>
    <section className="bg-blue-50/40 px-3 py-8 sm:px-6 sm:py-12"><GameEngine game={game} nextGame={nextGame} /></section>
    <EducationalGuide guide={guide} gameTitle={game.title} />
    <section className="border-y border-border/60 bg-secondary/25"><div className="mx-auto max-w-[1000px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><h2 className="text-3xl font-bold tracking-tight">A correct choice is a start, not the whole skill</h2><div className="mt-7 grid gap-5 md:grid-cols-2"><div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">What the game can show</h3><p className="mt-3 leading-relaxed text-muted-foreground">{guide.recognitionProduction.recognition}</p></div><div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">Try producing a new example</h3><p className="mt-3 leading-relaxed text-muted-foreground">{guide.recognitionProduction.production}</p></div></div><p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">This comparison is a practical observation for choosing the next activity. It is not a formal language assessment.</p></div></section>
    <section className="mx-auto max-w-[1000px] px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20"><div className="rounded-2xl border border-border/60 bg-secondary/40 p-6 sm:p-8"><h2 className="text-2xl font-bold">{playGuidance?.heading ?? 'How to play'}</h2><p className="mt-4 leading-relaxed text-muted-foreground">{playGuidance?.text ?? 'Choose Easy, Medium or Hard, press Start Game, then read each question and tap the answer that fits best. A session contains 10 questions, explains each answer and keeps a separate best score for each difficulty on this device.'}</p><div className="mt-6 flex flex-wrap gap-x-6 gap-y-3"><Link href="/games/english" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">All free English games<ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link><Link href="/worksheets?subject=english" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">Create a printable English worksheet<ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link><Link href="/grammar-games-for-kids" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">Grammar learning guide<ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link><Link href="/english-games-for-kids" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">English learning guide<ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link></div></div><div className="mt-10"><SameShelf slug={game.slug} /></div></section>
    <section className="border-t border-border/60 bg-background"><div className="mx-auto max-w-[1000px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><h2 className="text-3xl font-bold tracking-tight">{guide.progress.heading}</h2><div className="mt-7 grid gap-5 md:grid-cols-2"><div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-6"><h3 className="text-xl font-bold">When repeating may help</h3><p className="mt-3 leading-relaxed text-muted-foreground">{guide.progress.repeat}</p></div><div className="rounded-2xl border border-green-200 bg-green-50/40 p-6"><h3 className="text-xl font-bold">When moving on may be reasonable</h3><p className="mt-3 leading-relaxed text-muted-foreground">{guide.progress.moveOn}</p></div></div></div></section>
  </main><SiteFooter /></div>;
}

/** Up to four other games from the same shelf, or from the next one when this is the only book there. */
function SameShelf({ slug }: { slug: string }) {
  const index = englishShelves.findIndex((shelf) => shelf.slugs.includes(slug));
  const own = englishShelves[index].slugs.filter((other) => other !== slug);
  const shelf = own.length ? englishShelves[index] : englishShelves[(index + 1) % englishShelves.length];
  const slugs = own.length ? own : shelf.slugs;
  return <aside className="rounded-2xl border border-border/60 bg-white p-6 sm:p-8" aria-labelledby="same-shelf">
    <h2 id="same-shelf" className="text-2xl font-bold">More {shelf.area.toLowerCase()} games: {shelf.topic}</h2>
    <ul className="mt-5 grid gap-3 sm:grid-cols-2">{slugs.map((other) => <li key={other}><Link href={`/games/english/${other}`} className="flex min-h-12 items-center gap-3 rounded-xl border border-border/60 px-4 py-3 font-semibold text-primary hover:underline"><GameIcon id={other} className="h-5 w-5 shrink-0" />{gameTitle(other)}</Link></li>)}</ul>
  </aside>;
}

/** What to practise away from the screen: the word list, or a few finished sentences to read aloud. */
function practiceExamples(game: EnglishGame) {
  if (game.category === 'Vocabulary') return Array.from(new Set(game.questions.map((question) => question.correctAnswer)));
  const sentences = game.questions.flatMap(({ prompt, correctAnswer }) => {
    const parts = prompt.split(/_{2,}/);
    const line = parts.length === 2 ? parts[0] + fitWord(correctAnswer, parts[0]) + parts[1] : parts.length === 1 && correctAnswer.includes(' ') ? correctAnswer : '';
    return line ? [/[.!?]$/.test(line) ? line : `${line}.`] : [];
  });
  // Harder questions often repeat an easy sentence after a lead-in; keep only the plain one.
  const all = Array.from(new Set(sentences));
  const unique = all.filter((line) => !all.some((other) => other !== line && line.toLowerCase().endsWith(other.toLowerCase())));
  return Array.from({ length: Math.min(6, unique.length) }, (_, index) => unique[Math.floor(index * unique.length / 6)]);
}

function MoreGamePage({ game }: { game: EnglishGame }) {
  const kind = game.category.toLowerCase();
  const words = game.category === 'Vocabulary';
  return <div className="min-h-screen bg-background"><SiteHeader /><main data-subject-tone="english">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(gameJsonLd(game)) }} />
    <section className="border-b border-border/60 bg-blue-50/70"><div className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb"><Link href="/" className="hover:text-foreground">Home</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><Link href="/games" className="hover:text-foreground">Games</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><Link href="/games/english" className="hover:text-foreground">English Games</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><span aria-current="page">{game.title}</span></nav>
      <h1 className="mt-7 text-balance text-3xl font-bold tracking-tight sm:text-4xl">{game.title} – Free English {game.category} Game</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{game.shortDescription} Play 10 questions at the level you choose.</p>
    </div></section>
    <section className="bg-blue-50/40 px-3 py-8 sm:px-6 sm:py-12"><GameEngine game={game} nextGame={nextOnShelf(game.slug)} /></section>
    <section className="mx-auto max-w-[1000px] px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-5 md:grid-cols-3"><Info icon={<BookOpen className="h-6 w-6" />} title="What does this game teach?"><p>{game.whatItTeaches}</p></Info><Info icon={<Target className="h-6 w-6" />} title="Learning objective"><p>{game.learningObjective}</p></Info><Info icon={<Lightbulb className="h-6 w-6" />} title="Parent & teacher tip"><p>{game.parentTip}</p></Info></div>
      <div className="mt-10 rounded-2xl border border-border/60 bg-secondary/40 p-6 sm:p-8"><h2 className="text-2xl font-bold">{words ? 'Words in this game' : 'Examples to read aloud'}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{words ? 'Point to or act out each word together, then ask your child to use one in a short sentence.' : 'Read each one together, then ask your child to change one word and say a new one.'}</p><ul className={words ? 'mt-5 flex flex-wrap gap-2' : 'mt-5 grid gap-3 sm:grid-cols-2'}>{practiceExamples(game).map((example) => <li key={example} className="rounded-lg bg-white px-4 py-3 font-medium">{example}</li>)}</ul></div>
      <div className="mt-10"><SameShelf slug={game.slug} /></div>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3"><Link href="/games/english" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">All free English games<ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link><Link href={`/${kind}-games-for-kids`} className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">{game.category} learning guide<ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link></div>
    </section>
  </main><SiteFooter /></div>;
}

function Info({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return <Card className="border-border/60 shadow-sm"><CardHeader><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">{icon}</span><CardTitle className="pt-2 text-xl">{title}</CardTitle></CardHeader><CardContent className="leading-relaxed text-muted-foreground">{children}</CardContent></Card>;
}

function EducationalGuide({ guide, gameTitle }: { guide: EnglishGameGuide; gameTitle: string }) {
  return <section className="mx-auto max-w-[1000px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20" aria-labelledby="grammar-guide">
    <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-wider text-primary">Grammar guide for {gameTitle}</p><h2 id="grammar-guide" className="mt-2 text-3xl font-bold tracking-tight">{guide.heading}</h2><p className="mt-4 text-lg leading-relaxed text-muted-foreground">{guide.introduction}</p>{guide.explanation.map((paragraph) => <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">{paragraph}</p>)}</div>

    <div className={`mt-9 grid gap-5 ${guide.table ? 'lg:grid-cols-2' : ''}`}>
      <Card className="border-border/60 shadow-sm"><CardHeader><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><BookOpen className="h-6 w-6" /></span><CardTitle className="pt-2 text-xl">Examples to read aloud</CardTitle></CardHeader><CardContent><ul className="grid gap-3 sm:grid-cols-2">{guide.examples.map((example) => <li key={example} className="rounded-lg bg-secondary/50 px-4 py-3 font-medium">{example}</li>)}</ul></CardContent></Card>
      {guide.table && <Card className="border-border/60 shadow-sm"><CardHeader><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Lightbulb className="h-6 w-6" /></span><CardTitle className="pt-2 text-xl">The pattern at a glance</CardTitle></CardHeader><CardContent><div className="overflow-x-auto"><table className="w-full table-fixed border-collapse text-left"><caption className="sr-only">{guide.table.caption}</caption><thead><tr>{guide.table.headers.map((header) => <th key={header || 'blank'} className="break-words border-b border-border px-2 py-2 text-sm">{header}</th>)}</tr></thead><tbody>{guide.table.rows.map((row) => <tr key={row.join('-')}>{row.map((cell, index) => <td key={`${cell}-${index}`} className="break-words border-b border-border/60 px-2 py-3 text-sm last:font-semibold">{cell}</td>)}</tr>)}</tbody></table></div></CardContent></Card>}
    </div>

    <div className="mt-5 grid gap-5 lg:grid-cols-2">
      <Card className="border-amber-200 bg-amber-50/50"><CardHeader><CardTitle className="text-xl">Common mistakes to notice</CardTitle></CardHeader><CardContent><ul className="space-y-5">{guide.mistakes.map((mistake) => <li key={mistake.wrong}><p className="font-medium text-muted-foreground"><span className="line-through">{mistake.wrong}</span> <span aria-hidden="true">→</span> <strong className="text-foreground">{mistake.correct}</strong></p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{mistake.note}</p></li>)}</ul></CardContent></Card>
      <Card className="border-blue-200 bg-blue-50/50"><CardHeader><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Target className="h-6 w-6" /></span><CardTitle className="pt-2 text-xl">{guide.practice.title}</CardTitle></CardHeader><CardContent><p className="leading-relaxed text-muted-foreground">{guide.practice.text}</p></CardContent></Card>
    </div>

    {guide.relatedGames && <div className="mt-8 rounded-2xl border border-border/60 bg-white p-6 sm:p-8"><h3 className="text-xl font-bold">Related practice</h3><div className="mt-4 grid gap-4 sm:grid-cols-2">{guide.relatedGames.map((related) => <div key={related.href}><Link href={related.href} className="font-semibold text-primary hover:underline">{related.title}</Link><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{related.note}</p></div>)}</div></div>}
  </section>;
}
