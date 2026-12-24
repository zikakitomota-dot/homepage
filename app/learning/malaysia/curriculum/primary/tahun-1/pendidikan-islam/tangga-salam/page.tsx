import { RoomPage } from '@/components/learning/rumah-pokok/tree-pages';
import { pokokPath } from '@/lib/learning/rumah-pokok';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Tangga Salam: Pendidikan Islam Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Islam Tahun 1 (SK): adab memberi dan menjawab salam di rumah, di sekolah dan semasa berziarah. Tanpa suara dan tanpa akaun. Percuma.', path: pokokPath + '/tangga-salam' });
export default function Page() { return <RoomPage id="hadis" />; }
