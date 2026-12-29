import { BotPage } from '@/components/learning/bot-memerang/bot-pages';
import { botPath } from '@/lib/learning/tahun-2';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Pendidikan Moral Tahun 2 (KSSR) | Bot Memerang | Zalea Studio', description: 'Bot Memerang: sepuluh permainan Pendidikan Moral Tahun 2 KSSR (Semakan 2017) tentang nilai murni dalam keluarga. Percuma dan tanpa akaun.', path: botPath });
export default function Page() { return <BotPage />; }
