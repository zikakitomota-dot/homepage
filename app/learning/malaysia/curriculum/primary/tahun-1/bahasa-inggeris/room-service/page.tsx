import { RoomServicePage } from '@/components/learning/wobbly-hotel/hotel-pages';
import { roomServicePath } from '@/lib/learning/wobbly-hotel';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Room Service: English Listening for Year 1 (Tahun 1) | Zalea Studio', description: 'Permainan mendengar Bahasa Inggeris Tahun 1 (SK): dengar permintaan tetamu hotel dan tekan gambar yang betul. Perkataan, nombor, arahan dan soalan mudah. Percuma.', path: roomServicePath });
export default function Page() { return <RoomServicePage />; }
