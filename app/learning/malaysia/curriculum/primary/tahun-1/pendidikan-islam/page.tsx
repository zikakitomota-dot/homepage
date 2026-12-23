import { TreePage } from '@/components/learning/rumah-pokok/tree-pages';
import { pokokPath } from '@/lib/learning/rumah-pokok';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Pendidikan Islam Tahun 1 (KP2027) | Rumah Pokok Kelip | Zalea Studio', description: 'Rumah Pokok Kelip: dunia Pendidikan Islam Tahun 1 (SK) dengan satu bilik bagi setiap bidang. Mula dengan adab makan dan membantu keluarga. Penjajaran KP2027 sementara.', path: pokokPath });
export default function Page() { return <TreePage />; }
