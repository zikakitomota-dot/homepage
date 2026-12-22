import { HotelPage } from '@/components/learning/wobbly-hotel/hotel-pages';
import { hotelPath } from '@/lib/learning/wobbly-hotel';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Bahasa Inggeris Tahun 1 (KP2027) | The Wobbly Hotel | Zalea Studio', description: 'The Wobbly Hotel: aktiviti Bahasa Inggeris Tahun 1 (SK) mengikut KP2027. Dengar, bantu tetamu hotel dan kumpul kunci. Percuma dan tanpa akaun.', path: hotelPath });
export default function Page() { return <HotelPage />; }
