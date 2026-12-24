import { RoomPage } from '@/components/learning/rumah-pokok/tree-pages';
import { pokokPath } from '@/lib/learning/rumah-pokok';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Jendela Langit: Pendidikan Islam Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Islam Tahun 1 (SK): kenal nama 6 Rukun Iman dan 5 Rukun Islam, dan cuba situasi harian. Tanpa suara dan tanpa akaun. Percuma.', path: pokokPath + '/jendela-langit' });
export default function Page() { return <RoomPage id="akidah" />; }
