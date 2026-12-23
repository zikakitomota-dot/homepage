import { MusicRoomPage } from '@/components/learning/wobbly-hotel/hotel-pages';
import { musicRoomPath } from '@/lib/learning/wobbly-hotel';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Music Room: English Chants and Stories for Year 1 (Tahun 1) | Zalea Studio', description: 'Rap dengan gerakan dan cerita bergambar Bahasa Inggeris Tahun 1 (SK): tepuk, hentak, namakan benda dan susun cerita. Percuma.', path: musicRoomPath });
export default function Page() { return <MusicRoomPage />; }
