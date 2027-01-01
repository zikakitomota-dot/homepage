import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Compass, Trophy } from 'lucide-react';
import { SubjectScene } from '@/components/games/subject-scenes';
import { APP_CURRICULUM } from '@/lib/games-app/app-links';
import '@/components/games/subject-page.css';
import './games-play.css';

// Home screen of the installed Zalea Games app (the manifest's start_url).
// The website's own /games page stays the public, searchable hub.
export const metadata: Metadata = {
  title: { absolute: 'Zalea Games' },
  description: 'Pick a subject and play: English, Maths, Science, Geography, Logic, Life Skills and Art & Music games, plus the Malaysia curriculum.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/games' },
};

const subjects = [
  { subject: 'english', href: '/games/english', title: 'English', text: 'Spelling, words and grammar' },
  { subject: 'maths', href: '/games/math', title: 'Maths', text: 'Numbers, sums and shapes' },
  { subject: 'science', href: '/games/science', title: 'Science', text: 'Animals, senses and weather' },
  { subject: 'geography', href: '/games/geography', title: 'Geography', text: 'Continents, flags and oceans' },
  { subject: 'logic', href: '/games/logic', title: 'Logic', text: 'Patterns and brain puzzles' },
  { subject: 'life-skills', href: '/games/life-skills', title: 'Life Skills', text: 'Time, money and routines' },
  { subject: 'art-music', href: '/games/art-music', title: 'Art & Music', text: 'Colours, pictures and beats' },
] as const;

export default function GamesAppHome() {
  return (
    <main className="zgp">
      <header className="zgp-hello">
        <div className="zgp-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/games/app/icon-192.png" alt="" width={72} height={72} className="zgp-logo" />
          <div>
            <h1>What shall we play?</h1>
            <p>Pick a subject to start.</p>
          </div>
        </div>
      </header>

      <div className="zgp-wrap">
        <section aria-label="Subjects" className="zgp-grid">
          {subjects.map(({ subject, href, title, text }) => (
            <Link key={href} href={href} className="sp zgp-tile" data-subject={subject}>
              <SubjectScene world={subject} small />
              <span className="zgp-tile-words">
                <span className="zgp-tile-title">{title}</span>
                <span className="zgp-tile-text">{text}</span>
              </span>
            </Link>
          ))}
        </section>

        <Link href={APP_CURRICULUM} className="zgp-kurikulum" lang="ms">
          <span className="zgp-kurikulum-icon"><BookOpen className="h-8 w-8" aria-hidden="true" /></span>
          <span>
            <span className="zgp-kurikulum-kicker">Kurikulum Malaysia · Tahun 1 dan 2</span>
            <span className="zgp-kurikulum-title">Belajar ikut sukatan sekolah</span>
            <span className="zgp-kurikulum-text">Tujuh subjek untuk setiap tahun</span>
          </span>
        </Link>

        <section aria-label="More" className="zgp-more">
          <Link href="/games/missions" className="zgp-small">
            <Compass className="h-6 w-6" aria-hidden="true" />
            Learning Missions
          </Link>
          <Link href="/games/my-learning-journey" className="zgp-small">
            <Trophy className="h-6 w-6" aria-hidden="true" />
            My Learning Journey
          </Link>
        </section>
      </div>
    </main>
  );
}
