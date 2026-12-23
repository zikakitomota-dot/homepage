import { BangunZooPage } from '@/components/learning/zoo/zoo-pages';
import { bangunZooPath } from '@/lib/learning/zoo-gerak-geri';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Bangun, Zoo! Gerakan Haiwan Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Jasmani Tahun 1 (SK): teka haiwan daripada gaya Jojo, kemudian tiru gerakannya dalam kiraan empat. Tanpa alatan, boleh berdiri atau duduk. Percuma.', path: bangunZooPath });
export default function Page() { return <BangunZooPage />; }
