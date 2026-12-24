import { RoomPage } from '@/components/learning/rumah-pokok/tree-pages';
import { pokokPath } from '@/lib/learning/rumah-pokok';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Beranda Huruf: Pendidikan Islam Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Islam Tahun 1 (SK): cari dan kenal huruf hijaiah tunggal melalui bentuk dan titiknya. Tanpa suara dan tanpa akaun. Percuma.', path: pokokPath + '/beranda-huruf' });
export default function Page() { return <RoomPage id="quran" />; }
