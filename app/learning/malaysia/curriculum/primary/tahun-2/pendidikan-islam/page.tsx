import { TamanPage } from '@/components/learning/taman-rama-rama/garden-pages';
import { tamanPath } from '@/lib/learning/tahun-2';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Pendidikan Islam Tahun 2 (KSSR) | Taman Rama-rama | Zalea Studio', description: 'Taman Rama-rama: tujuh permainan Pendidikan Islam Tahun 2 KSSR (Semakan 2017) tentang adab, amanah, persediaan solat dan Jawi. Percuma dan tanpa akaun.', path: tamanPath });
export default function Page() { return <TamanPage />; }
