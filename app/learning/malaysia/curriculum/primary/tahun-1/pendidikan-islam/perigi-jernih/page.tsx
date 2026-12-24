import { RoomPage } from '@/components/learning/rumah-pokok/tree-pages';
import { pokokPath } from '@/lib/learning/rumah-pokok';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Perigi Jernih: Pendidikan Islam Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Islam Tahun 1 (SK): susun cara berwuduk dan jimatkan air. Tanpa suara dan tanpa akaun. Percuma.', path: pokokPath + '/perigi-jernih' });
export default function Page() { return <RoomPage id="fiqah" />; }
