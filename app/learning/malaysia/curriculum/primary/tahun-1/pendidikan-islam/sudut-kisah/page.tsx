import { RoomPage } from '@/components/learning/rumah-pokok/tree-pages';
import { pokokPath } from '@/lib/learning/rumah-pokok';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Sudut Kisah: Pendidikan Islam Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Islam Tahun 1 (SK): baca kisah ringkas kelahiran dan keluarga Nabi Muhammad SAW. Tanpa suara dan tanpa akaun. Percuma.', path: pokokPath + '/sudut-kisah' });
export default function Page() { return <RoomPage id="sirah" />; }
