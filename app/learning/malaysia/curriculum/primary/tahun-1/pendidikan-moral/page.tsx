import { GebuPage } from '@/components/learning/pekan-gebu/gebu-pages';
import { gebuPath } from '@/lib/learning/pekan-gebu';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Pendidikan Moral Tahun 1 (KP2027) | Pekan Gebu | Zalea Studio', description: 'Pekan Gebu: aktiviti Pendidikan Moral Tahun 1 (SK) mengikut KP2027. Tolong Moli buat baik di sekolah dan kumpul butang. Percuma dan tanpa akaun.', path: gebuPath });
export default function Page() { return <GebuPage />; }
