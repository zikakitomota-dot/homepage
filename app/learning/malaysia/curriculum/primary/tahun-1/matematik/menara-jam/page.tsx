import { MenaraJamPage } from '@/components/learning/matematik/matematik-pages';
import { menaraJamPath } from '@/lib/learning/matematik';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Menara Jam: Masa dan Kalendar, Tahun 1 | Zalea Studio', description: 'Permainan Matematik Tahun 1: baca masa dalam jam, susun aktiviti dari pagi hingga malam dan baca kalendar. Percuma, tanpa akaun.', path: menaraJamPath });
export default function Page() { return <MenaraJamPage />; }
