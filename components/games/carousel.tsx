'use client';

// Art & Music as a carousel. It starts plain and silent; each finished game paints one animal and adds that
// animal's instrument to the tune.
import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Bell, Drum, FlipHorizontal2, Music, PaintBucket, type LucideIcon } from 'lucide-react';
import { Pip } from '@/components/games/kit/art';
import { Chip, Say, Stars, TopBar } from '@/components/games/kit/kit';
import { AnimalPicture, CarouselRide, animalSpots, carouselOrder, type CarouselGame } from '@/components/games/carousel-art';
import { useCarouselSounds } from '@/components/games/carousel-sounds';
import { useEarnedStars } from '@/hooks/use-earned-stars';
import './carousel.css';

export type ArtMusicGame = { slug: string; title: string; route: string };

/** One animal per game, and what it adds to the music. */
export const carouselAnimals: Record<CarouselGame, { name: string; adds: string; Icon: LucideIcon }> = {
  'paint-pot': { name: 'Snail', adds: 'a humming tune', Icon: PaintBucket },
  'mirror-picture': { name: 'Butterfly', adds: 'a harp', Icon: FlipHorizontal2 },
  'copy-the-beat': { name: 'Turtle', adds: 'a drum', Icon: Drum },
  'bell-ladder': { name: 'Bird', adds: 'bells', Icon: Bell },
};
const isGame = (slug: string): slug is CarouselGame => (carouselOrder as readonly string[]).includes(slug);

/** The plain animal waiting for its paint, used on each game's first screen. */
export function CarouselSign({ slug, title, titleId, detail, headingRef }: { slug: CarouselGame; title: string; titleId: string; detail: string; headingRef?: React.Ref<HTMLHeadingElement> }) {
  return <div className="cr-sign"><AnimalPicture game={slug} painted={false} /><h2 id={titleId} ref={headingRef} tabIndex={-1}>{title}</h2><p>{detail}</p></div>;
}

/** The painted animal on a game's results screen. */
export function CarouselPainted({ slug, isNew }: { slug: CarouselGame; isNew: boolean }) {
  const { name, adds } = carouselAnimals[slug];
  return <><div className="cr-prize"><AnimalPicture game={slug} painted /></div>
    <p className="cr-note">{isNew ? `You painted the ${name.toLowerCase()}! It gives the carousel ${adds}.` : `Your ${name.toLowerCase()} is on the carousel with ${adds}.`}</p></>;
}

// Our own short tune: 16 steps, and 0 is a rest.
const tune = [392, 0, 523, 0, 659, 587, 523, 0, 440, 0, 523, 0, 587, 523, 392, 0];
const STEP = 0.3;

export function CarouselHub({ games }: { games: readonly ArtMusicGame[] }) {
  const earned = useEarnedStars('art-music'), sounds = useCarouselSounds();
  const [riding, setRiding] = useState(false);
  const [say, setSay] = useState('');
  const ride = useRef(0);
  const painted = (game: CarouselGame) => (earned[game] ?? 0) > 0;
  const done = games.filter((game) => isGame(game.slug) && painted(game.slug));

  const start = () => {
    sounds.stop();
    if (riding) { setRiding(false); setSay('The carousel stops.'); return; }
    tune.forEach((hz, i) => {
      const at = 0.05 + i * STEP;
      if (painted('paint-pot') && hz) sounds.hum(hz, at);
      if (painted('mirror-picture')) sounds.harp((i % 8 < 4 ? [262, 330, 392] : [220, 262, 349])[i % 3], at);
      if (painted('copy-the-beat')) { if (i % 4 === 0) sounds.drum(at); if (i % 4 === 2) sounds.sticks(at); }
      if (painted('bell-ladder') && i % 4 === 3) sounds.bell(i % 8 === 3 ? 784 : 1047, at);
    });
    const adds = done.map((game) => carouselAnimals[game.slug as CarouselGame].adds);
    setRiding(true); ride.current += 1;
    setSay(adds.length ? `You can hear ${adds.length > 1 ? `${adds.slice(0, -1).join(', ')} and ${adds.at(-1)}` : adds[0]}!` : 'So quiet! Paint an animal to give it music.');
    const mine = ride.current;
    sounds.later(() => { if (ride.current === mine) setRiding(false); }, tune.length * STEP * 1000 + 300);
  };

  return <div className={`gk gk-carousel gk-frame${riding ? ' cr-riding' : ''}`} data-theme-keep="">
    <TopBar title="The Painted Carousel"><Chip>{done.length} of {games.length} painted</Chip></TopBar>
    <div className="cr-scene">
      <svg viewBox="0 0 720 420" aria-hidden="true" focusable="false"><path d="M0 0h720v420H0z" fill="#bfe6e2" />
        <g fill="#fff"><circle cx="70" cy="62" r="20" /><circle cx="96" cy="54" r="26" /><circle cx="124" cy="64" r="18" /><circle cx="610" cy="46" r="18" /><circle cx="636" cy="38" r="24" /><circle cx="662" cy="48" r="17" /></g>
        <path d="M0 330q90-60 200-20t220-10 300 10v110H0z" fill="#58ab7b" /><path d="M0 372q180-26 360-8t360-6v62H0z" fill="#3f8f63" /><CarouselRide painted={painted} move="cr-animal" /></svg>
      {games.map((game) => { const spot = isGame(game.slug) ? animalSpots[game.slug] : null; return spot && <Link key={game.slug} href={game.route} className="cr-hit" tabIndex={-1} aria-hidden="true" style={{ left: `${(spot.x - 72) / 7.2}%`, top: `${(spot.y - 58) / 4.2}%` }} data-ga-event="game_launch" data-ga-label={game.slug} />; })}
    </div>
    <div className="cr-body">
      <Say guide={<Pip />} live><p>{say || 'I’m Pip! Finish a game to paint an animal.'}</p></Say>
      <button type="button" className="gk-btn cr-ride" aria-pressed={riding} onClick={start}><Music aria-hidden="true" />{riding ? 'Stop the ride' : 'Take a ride'}</button>
      <ul className="cr-games">{games.map((game) => {
        const slug = game.slug; if (!isGame(slug)) return null;
        const stars = earned[slug] ?? 0;
        return <li key={slug}><Link href={game.route} data-ga-event="game_launch" data-ga-label={slug}>
          <AnimalPicture game={slug} painted={stars > 0} />
          <span><strong>{game.title}</strong><span className="cr-play">{stars > 0 ? 'Play again' : 'Play'}<ArrowRight aria-hidden="true" /></span></span>
          <span className="cr-meta">{stars > 0 ? <Stars count={stars} /> : <span className="cr-new">New</span>}</span>
        </Link></li>;
      })}</ul>
    </div>
  </div>;
}
