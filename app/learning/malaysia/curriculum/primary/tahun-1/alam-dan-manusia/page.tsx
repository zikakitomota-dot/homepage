import { KampungPage } from '@/components/learning/alam/alam-pages';
import { alamPath } from '@/lib/learning/alam-manusia';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Alam dan Manusia Tahun 1 (KP2027) | Kampung Adiwira | Zalea Studio', description: 'Kampung Adiwira: aktiviti Alam dan Manusia Tahun 1 (SK) mengikut enam tema KP2027. Kumpul lencana dan jadi adiwira cilik. Percuma dan tanpa akaun.', path: alamPath });
export default function Page() { return <KampungPage />; }
