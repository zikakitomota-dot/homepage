import { KurikulumHome } from '@/components/games/kurikulum/kurikulum-home';

// Inside the Zalea Games app the curriculum opens on a game-style front door
// instead of the website's collection page. Same title and canonical link.
export { metadata } from '@/app/learning/malaysia/curriculum/primary/page';

export default function Page() {
  return <KurikulumHome />;
}
