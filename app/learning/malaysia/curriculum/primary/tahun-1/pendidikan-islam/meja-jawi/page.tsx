import { RoomPage } from '@/components/learning/rumah-pokok/tree-pages';
import { pokokPath } from '@/lib/learning/rumah-pokok';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Meja Jawi: Pendidikan Islam Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Islam Tahun 1 (SK): padankan huruf Rumi dan Jawi, kemudian bina perkataan mudah. Tanpa suara dan tanpa akaun. Percuma.', path: pokokPath + '/meja-jawi' });
export default function Page() { return <RoomPage id="jawi" />; }
