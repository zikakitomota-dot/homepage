import Link from 'next/link';
import { getRoadmapBySubject } from '@/lib/games/registry';

/** Every game as plain links, by subject. Descriptions live on each subject page. */
export function GameRoadmap() {
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {getRoadmapBySubject().map(({ subjectId, subjectName, games }) => <div key={subjectId}>
      <h4 className="text-lg font-bold text-foreground">{subjectName}</h4>
      <ul>{games.map((game) => <li key={game.gameId}>
        {game.status === 'available' && game.route
          ? <Link href={game.route} className="inline-flex min-h-11 items-center underline underline-offset-4">{game.title}</Link>
          : <span className="inline-flex min-h-11 items-center">{game.title} (coming soon)</span>}
      </li>)}</ul>
    </div>)}
  </div>;
}
