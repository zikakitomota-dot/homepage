import { BreakfastRoomPage } from '@/components/learning/wobbly-hotel/hotel-pages';
import { breakfastRoomPath } from '@/lib/learning/wobbly-hotel';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Breakfast Room: English Reading for Year 1 (Tahun 1) | Zalea Studio', description: 'Permainan membaca Bahasa Inggeris Tahun 1 (SK): bina perkataan daripada roti bakar huruf, baca pesanan tetamu dan cari harga pada menu. Percuma.', path: breakfastRoomPath });
export default function Page() { return <BreakfastRoomPage />; }
