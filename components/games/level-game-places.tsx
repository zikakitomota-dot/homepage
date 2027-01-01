// The subject worlds for games with Easy, Medium and Hard outside the Logic puzzle box.
import Link from 'next/link';
import { BookOpen, FerrisWheel, Globe2, House, Tent } from 'lucide-react';
import { Bolt, Cat, Frog, Owl, Penguin, Pip } from '@/components/games/kit/art';
import type { GamePlace } from '@/components/games/logic-puzzle-parts';

export const storyPlace: GamePlace = { world: 'story', shelf: 'english', subject: 'english', guide: <Owl />, back: <Link href="/games/english" className="gk-chip"><BookOpen aria-hidden="true" />Book</Link> };
export const workshopPlace: GamePlace = { world: 'workshop', shelf: 'maths', subject: 'mathematics', guide: <Bolt />, back: <Link href="/games/math" className="gk-chip">← Workshop</Link> };
export const campPlace: GamePlace = { world: 'notebook', shelf: 'science', subject: 'science', guide: <Frog />, back: <Link href="/games/science" className="gk-chip"><Tent aria-hidden="true" />Camp</Link> };
export const townPlace: GamePlace = { world: 'town', shelf: 'life-skills', subject: 'life-skills', guide: <Cat />, back: <Link href="/games/life-skills" className="gk-chip"><House aria-hidden="true" />Town</Link> };
export const carouselPlace: GamePlace = { world: 'carousel', shelf: 'art-music', subject: 'art-music', guide: <Pip />, back: <Link href="/games/art-music" className="gk-chip"><FerrisWheel aria-hidden="true" />Carousel</Link> };
export const mapPlace: GamePlace = { world: 'passport', shelf: 'geography', subject: 'geography', guide: <Penguin />, back: <Link href="/games/geography" className="gk-chip"><Globe2 aria-hidden="true" />Map</Link> };
